/// <reference lib="webworker" />

import initSqlJs, { type SqlJsDatabase, type SqlJsStatic } from 'sql.js';
import type { ProjectSqlCheck } from '@shared/content/projects/types';
import { getSqlDatasetById, type SqlDatasetId } from './sqlDatasets';
import {
  createSeededDatabase,
  executeSqlStatements,
  inspectDatabaseSchema,
  SQLJS_RUNTIME_VERSION,
  validateSqlExercise,
  validateSqlProject,
  type SqlExecutionLimits,
  type SqlExecutionOutcome,
  type SqlExerciseValidationOutcome,
  type SqlProjectValidationOutcome,
  type SqlSchemaTable,
} from './sqlEngine';
import { getSqlExerciseById } from './sqlExercises';

export type SqlWorkerRequest =
  | { type: 'warmup'; id: string }
  | { type: 'init_dataset'; id: string; datasetId: SqlDatasetId }
  | { type: 'reset_dataset'; id: string; datasetId: SqlDatasetId }
  | {
      type: 'run';
      id: string;
      datasetId: SqlDatasetId;
      sql: string;
      limits?: SqlExecutionLimits;
    }
  | {
      type: 'validate_exercise';
      id: string;
      exerciseId: string;
      sql: string;
      limits?: SqlExecutionLimits;
    }
  | {
      type: 'validate_sql_project';
      id: string;
      sql: string;
      checks: ProjectSqlCheck[];
      limits?: SqlExecutionLimits;
    };

export type SqlWorkerOutboundMessage =
  | { type: 'loading'; stage: string }
  | { type: 'ready' }
  | { type: 'warmup_done'; id: string }
  | { type: 'init_error'; id?: string; message: string }
  | { type: 'dataset_ready'; id: string; datasetId: SqlDatasetId; schema: SqlSchemaTable[] }
  | { type: 'run_result'; id: string; outcome: SqlExecutionOutcome }
  | { type: 'validation_result'; id: string; outcome: SqlExerciseValidationOutcome }
  | { type: 'project_validation_result'; id: string; outcome: SqlProjectValidationOutcome };

let sqlStaticPromise: Promise<SqlJsStatic> | null = null;
const activeDatabases = new Map<SqlDatasetId, SqlJsDatabase>();
let opQueue: Promise<void> = Promise.resolve();

function resolveInitSqlJs(): typeof initSqlJs {
  if (typeof initSqlJs === 'function') return initSqlJs;
  const wrapped = initSqlJs as unknown as { default?: typeof initSqlJs };
  if (typeof wrapped?.default === 'function') return wrapped.default;
  throw new Error('sql.js yükləyici funksiyası tapılmadı.');
}

async function ensureSqlRuntime(): Promise<SqlJsStatic> {
  if (!sqlStaticPromise) {
    sqlStaticPromise = (async () => {
      self.postMessage({
        type: 'loading',
        stage: 'SQLite WebAssembly mühiti yüklənir...',
      } satisfies SqlWorkerOutboundMessage);

      const wasmBaseUrl = `${self.location.origin}/sql/v${SQLJS_RUNTIME_VERSION}/`;
      const wasmUrl = `${wasmBaseUrl}sql-wasm-browser.wasm`;

      // Fetch WASM binary explicitly so network/HTTP status errors produce clear diagnostics
      const resp = await fetch(wasmUrl, { credentials: 'same-origin' });
      if (!resp.ok) {
        throw new Error(
          `SQLite WASM faylı yüklənmədi (HTTP ${resp.status}). Səhifəni yeniləyib təkrar cəhd edin.`,
        );
      }
      const wasmBinary = await resp.arrayBuffer();

      const factory = resolveInitSqlJs();
      const SQL = await factory({
        wasmBinary,
        locateFile: (file: string) =>
          `${wasmBaseUrl}${file.endsWith('.wasm') ? 'sql-wasm-browser.wasm' : file}`,
      });

      self.postMessage({ type: 'ready' } satisfies SqlWorkerOutboundMessage);
      return SQL;
    })().catch((err) => {
      sqlStaticPromise = null;
      throw err;
    });
  }
  return sqlStaticPromise;
}

function getOrCreateDatasetDb(SQL: SqlJsStatic, datasetId: SqlDatasetId): SqlJsDatabase {
  const existing = activeDatabases.get(datasetId);
  if (existing) return existing;
  const dataset = getSqlDatasetById(datasetId);
  const db = createSeededDatabase(SQL, dataset);
  activeDatabases.set(datasetId, db);
  return db;
}

function resetDatasetDb(SQL: SqlJsStatic, datasetId: SqlDatasetId): SqlJsDatabase {
  const existing = activeDatabases.get(datasetId);
  if (existing) {
    try {
      existing.close();
    } catch {
      // ignore close errors on reset
    }
    activeDatabases.delete(datasetId);
  }
  const dataset = getSqlDatasetById(datasetId);
  const db = createSeededDatabase(SQL, dataset);
  activeDatabases.set(datasetId, db);
  return db;
}

async function handleRequest(req: SqlWorkerRequest): Promise<void> {
  let SQL: SqlJsStatic;
  try {
    SQL = await ensureSqlRuntime();
  } catch (err) {
    self.postMessage({
      type: 'init_error',
      id: req.id,
      message:
        err instanceof Error
          ? err.message
          : 'SQLite WebAssembly mühiti işə salına bilmədi. Yenidən cəhd edin.',
    } satisfies SqlWorkerOutboundMessage);
    return;
  }

  if (req.type === 'warmup') {
    self.postMessage({ type: 'warmup_done', id: req.id } satisfies SqlWorkerOutboundMessage);
    return;
  }

  if (req.type === 'init_dataset') {
    const db = getOrCreateDatasetDb(SQL, req.datasetId);
    const schema = inspectDatabaseSchema(db);
    self.postMessage({
      type: 'dataset_ready',
      id: req.id,
      datasetId: req.datasetId,
      schema,
    } satisfies SqlWorkerOutboundMessage);
    return;
  }

  if (req.type === 'reset_dataset') {
    const db = resetDatasetDb(SQL, req.datasetId);
    const schema = inspectDatabaseSchema(db);
    self.postMessage({
      type: 'dataset_ready',
      id: req.id,
      datasetId: req.datasetId,
      schema,
    } satisfies SqlWorkerOutboundMessage);
    return;
  }

  if (req.type === 'run') {
    const startedAt = Date.now();
    const db = getOrCreateDatasetDb(SQL, req.datasetId);
    try {
      const results = executeSqlStatements(db, req.sql, req.limits);
      const schema = inspectDatabaseSchema(db);
      self.postMessage({
        type: 'run_result',
        id: req.id,
        outcome: {
          status: 'ok',
          datasetId: req.datasetId,
          results,
          schema,
          error: null,
          executionTimeMs: Date.now() - startedAt,
        },
      } satisfies SqlWorkerOutboundMessage);
    } catch (err) {
      let schema: SqlSchemaTable[] = [];
      try {
        schema = inspectDatabaseSchema(db);
      } catch {
        schema = [];
      }
      self.postMessage({
        type: 'run_result',
        id: req.id,
        outcome: {
          status: 'error',
          datasetId: req.datasetId,
          results: [],
          schema,
          error: err instanceof Error ? err.message : 'SQL sorğusu icra olunmadı.',
          executionTimeMs: Date.now() - startedAt,
        },
      } satisfies SqlWorkerOutboundMessage);
    }
    return;
  }

  if (req.type === 'validate_exercise') {
    const exercise = getSqlExerciseById(req.exerciseId);
    if (!exercise) {
      self.postMessage({
        type: 'validation_result',
        id: req.id,
        outcome: {
          status: 'error',
          exerciseId: req.exerciseId,
          datasetId: 'academy_demo',
          results: [],
          validation: null,
          error: 'Seçilmiş SQL məşqi tapılmadı.',
          executionTimeMs: 0,
        },
      } satisfies SqlWorkerOutboundMessage);
      return;
    }

    const dataset = getSqlDatasetById(exercise.datasetId);
    const outcome = validateSqlExercise(SQL, dataset, exercise, req.sql, req.limits);
    self.postMessage({
      type: 'validation_result',
      id: req.id,
      outcome,
    } satisfies SqlWorkerOutboundMessage);
    return;
  }

  if (req.type === 'validate_sql_project') {
    const outcome = validateSqlProject(SQL, req.sql, req.checks, req.limits);
    self.postMessage({
      type: 'project_validation_result',
      id: req.id,
      outcome,
    } satisfies SqlWorkerOutboundMessage);
  }
}

self.onmessage = (event: MessageEvent<SqlWorkerRequest>) => {
  const req = event.data;
  if (!req) return;
  opQueue = opQueue
    .then(() => handleRequest(req))
    .catch((err) => {
      self.postMessage({
        type: 'init_error',
        id: req.id,
        message:
          err instanceof Error
            ? err.message
            : 'SQLite Web Worker daxilində gözlənilməz xəta baş verdi.',
      } satisfies SqlWorkerOutboundMessage);
    });
};
