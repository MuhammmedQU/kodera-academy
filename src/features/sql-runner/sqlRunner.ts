import type { ProjectSqlCheck } from '@shared/content/projects/types';
import type { SqlDatasetId } from './sqlDatasets';
import {
  DEFAULT_SQL_TIMEOUT_MS,
  type SqlExecutionLimits,
  type SqlExecutionOutcome,
  type SqlExerciseValidationOutcome,
  type SqlProjectValidationOutcome,
  type SqlSchemaTable,
} from './sqlEngine';
import type { SqlWorkerOutboundMessage, SqlWorkerRequest } from './sql.worker';

const BOOTSTRAP_TIMEOUT_MS = 45_000;

export interface SqlWorkerLike {
  postMessage: (msg: SqlWorkerRequest) => void;
  terminate: () => void;
  addEventListener: (
    type: 'message' | 'error',
    listener: (ev: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => void,
  ) => void;
  removeEventListener: (
    type: 'message' | 'error',
    listener: (ev: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => void,
  ) => void;
}

export type SqlWorkerFactory = () => SqlWorkerLike;

function createBrowserSqlWorker(): SqlWorkerLike {
  return new Worker(new URL('./sql.worker.ts', import.meta.url), {
    type: 'module',
  }) as unknown as SqlWorkerLike;
}

/**
 * Isolated browser SQLite (sql.js 1.17.0) Web Worker manager.
 *
 * SECURITY & RELIABILITY GUARANTEES:
 * - Zero connection to Kodera's production Supabase PostgreSQL database.
 * - Executes strictly against in-memory fictional educational SQLite datasets inside a dedicated Web Worker.
 * - Enforces a hard 3,000 ms execution timeout via `worker.terminate()` to stop runaway recursive CTEs
 *   or massive cross joins without freezing the browser UI, then spawns a clean worker on the next run.
 */
export class SqlWorkerRunner {
  private worker: SqlWorkerLike | null = null;
  private isReady = false;
  private isWarmingUp = false;
  private factory: SqlWorkerFactory;
  private activeCancel: ((reason?: string) => void) | null = null;

  constructor(factory: SqlWorkerFactory = createBrowserSqlWorker) {
    this.factory = factory;
  }

  private ensureWorker(): SqlWorkerLike {
    if (!this.worker) {
      this.worker = this.factory();
      this.isReady = false;
      this.isWarmingUp = false;
    }
    return this.worker;
  }

  public preload(): void {
    if (this.isReady || this.isWarmingUp || this.activeCancel) return;
    if (typeof Worker === 'undefined' && this.factory === createBrowserSqlWorker) return;

    const worker = this.ensureWorker();
    this.isWarmingUp = true;
    const warmupId = `sql_warmup_${Date.now()}`;

    const cleanup = () => {
      worker.removeEventListener('message', onMsg);
      worker.removeEventListener('error', onErr);
      this.isWarmingUp = false;
    };

    const onMsg = (event: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => {
      if (!('data' in event) || !event.data) return;
      const msg = event.data;
      if (msg.type === 'ready') {
        this.isReady = true;
      }
      if (
        (msg.type === 'warmup_done' && msg.id === warmupId) ||
        (msg.type === 'init_error' && (!msg.id || msg.id === warmupId))
      ) {
        cleanup();
        if (msg.type === 'init_error' && this.worker === worker && !this.activeCancel) {
          this.worker.terminate();
          this.worker = null;
          this.isReady = false;
        }
      }
    };

    const onErr = () => {
      cleanup();
      if (this.worker === worker && !this.activeCancel) {
        this.worker.terminate();
        this.worker = null;
        this.isReady = false;
      }
    };

    worker.addEventListener('message', onMsg);
    worker.addEventListener('error', onErr);
    worker.postMessage({ type: 'warmup', id: warmupId });
  }

  public terminate(reason = 'SQL sorğusu istifadəçi tərəfindən dayandırıldı.'): void {
    const cancel = this.activeCancel;
    this.activeCancel = null;
    this.isWarmingUp = false;
    if (cancel) {
      cancel(reason);
    }
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
      this.isReady = false;
    }
  }

  private resetDeadWorker(worker: SqlWorkerLike): void {
    if (this.worker === worker) {
      this.worker.terminate();
      this.worker = null;
      this.isReady = false;
      this.isWarmingUp = false;
    }
  }

  public initDataset(
    datasetId: SqlDatasetId,
    options?: { reset?: boolean; onStatus?: (stage: string) => void },
  ): Promise<{ schema: SqlSchemaTable[]; error?: string; runtimeError?: boolean }> {
    if (typeof Worker === 'undefined' && this.factory === createBrowserSqlWorker) {
      return Promise.resolve({
        schema: [],
        error: 'Bu brauzer Web Worker dəstəkləmir; SQL Playground işlədilə bilmədi.',
        runtimeError: true,
      });
    }

    const worker = this.ensureWorker();
    const reqId = `sql_ds_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    return new Promise((resolve) => {
      let settled = false;
      let timer: ReturnType<typeof setTimeout> | null = null;

      const finish = (res: { schema: SqlSchemaTable[]; error?: string; runtimeError?: boolean }) => {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        worker.removeEventListener('message', onMessage);
        worker.removeEventListener('error', onError);
        resolve(res);
      };

      const onMessage = (event: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => {
        if (!('data' in event) || !event.data) return;
        const msg = event.data;
        if (msg.type === 'loading') {
          options?.onStatus?.(msg.stage);
          return;
        }
        if (msg.type === 'ready') {
          this.isReady = true;
          this.isWarmingUp = false;
          return;
        }
        if (msg.type === 'init_error' && (!msg.id || msg.id === reqId || msg.id.startsWith('sql_warmup_'))) {
          this.resetDeadWorker(worker);
          finish({ schema: [], error: msg.message, runtimeError: true });
          return;
        }
        if (msg.type === 'dataset_ready' && msg.id === reqId) {
          finish({ schema: msg.schema });
        }
      };

      const onError = (ev: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => {
        const message =
          'message' in ev && ev.message
            ? ev.message
            : 'SQLite Web Worker yüklənməsi zamanı xəta baş verdi.';
        this.resetDeadWorker(worker);
        finish({ schema: [], error: message, runtimeError: true });
      };

      worker.addEventListener('message', onMessage);
      worker.addEventListener('error', onError);

      timer = setTimeout(() => {
        this.resetDeadWorker(worker);
        finish({
          schema: [],
          error: 'SQLite WebAssembly mühiti vaxtında yüklənmədi. Yenidən cəhd edin.',
          runtimeError: true,
        });
      }, BOOTSTRAP_TIMEOUT_MS);

      worker.postMessage({
        type: options?.reset ? 'reset_dataset' : 'init_dataset',
        id: reqId,
        datasetId,
      });
    });
  }

  public runQuery(
    datasetId: SqlDatasetId,
    sql: string,
    options?: {
      timeoutMs?: number;
      limits?: SqlExecutionLimits;
      onStatus?: (stage: string) => void;
    },
  ): Promise<SqlExecutionOutcome> {
    if (typeof Worker === 'undefined' && this.factory === createBrowserSqlWorker) {
      return Promise.resolve({
        status: 'error',
        datasetId,
        results: [],
        schema: [],
        error: 'Bu brauzer Web Worker dəstəkləmir; SQL Playground işlədilə bilmədi.',
        executionTimeMs: 0,
        runtimeError: true,
      });
    }

    if (this.activeCancel) {
      this.terminate('Əvvəlki SQL sorğusu yeni sorğu ilə əvəz olundu.');
    }

    const worker = this.ensureWorker();
    const reqId = `sql_run_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const clampedTimeout = Math.min(Math.max(options?.timeoutMs ?? DEFAULT_SQL_TIMEOUT_MS, 250), DEFAULT_SQL_TIMEOUT_MS);

    return new Promise<SqlExecutionOutcome>((resolve) => {
      let settled = false;
      let timer: ReturnType<typeof setTimeout> | null = null;
      let execPhaseStarted = this.isReady;

      const finish = (outcome: SqlExecutionOutcome) => {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        worker.removeEventListener('message', onMessage);
        worker.removeEventListener('error', onError);
        if (this.activeCancel === cancelCurrent) {
          this.activeCancel = null;
        }
        resolve(outcome);
      };

      const cancelCurrent = (reason?: string) => {
        finish({
          status: 'timeout',
          datasetId,
          results: [],
          schema: [],
          error: reason || 'SQL sorğusu istifadəçi tərəfindən dayandırıldı.',
          executionTimeMs: 0,
          cancelled: true,
        });
      };

      this.activeCancel = cancelCurrent;

      const armTimer = (ms: number, isBootstrap: boolean) => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          if (settled) return;
          this.resetDeadWorker(worker);
          finish({
            status: isBootstrap ? 'error' : 'timeout',
            datasetId,
            results: [],
            schema: [],
            error: isBootstrap
              ? 'SQLite WebAssembly mühiti vaxtında yüklənmədi. "Yenidən cəhd et" düyməsini sıxın.'
              : `SQL icra vaxtı limiti (${(clampedTimeout / 1000).toFixed(1)} san) aşıldı. Sorğuda sonsuz rekursiv döngü və ya çox böyük JOIN ola bilər.`,
            executionTimeMs: ms,
            runtimeError: isBootstrap,
          });
        }, ms);
      };

      const onMessage = (event: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => {
        if (!('data' in event) || !event.data) return;
        const msg = event.data;

        if (msg.type === 'loading') {
          options?.onStatus?.(msg.stage);
          return;
        }

        if (msg.type === 'ready') {
          this.isReady = true;
          this.isWarmingUp = false;
          if (!execPhaseStarted) {
            execPhaseStarted = true;
            options?.onStatus?.('SQL sorğusu icra olunur...');
            armTimer(clampedTimeout, false);
          }
          return;
        }

        if (msg.type === 'init_error' && (!msg.id || msg.id === reqId || msg.id.startsWith('sql_warmup_'))) {
          this.resetDeadWorker(worker);
          finish({
            status: 'error',
            datasetId,
            results: [],
            schema: [],
            error: msg.message,
            executionTimeMs: 0,
            runtimeError: true,
          });
          return;
        }

        if (msg.type === 'run_result' && msg.id === reqId) {
          finish(msg.outcome);
        }
      };

      const onError = (ev: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => {
        const message =
          'message' in ev && ev.message
            ? ev.message
            : 'SQLite Web Worker mühitində xəta baş verdi.';
        this.resetDeadWorker(worker);
        finish({
          status: 'error',
          datasetId,
          results: [],
          schema: [],
          error: message,
          executionTimeMs: 0,
          runtimeError: !this.isReady,
        });
      };

      worker.addEventListener('message', onMessage);
      worker.addEventListener('error', onError);

      armTimer(this.isReady ? clampedTimeout : BOOTSTRAP_TIMEOUT_MS, !this.isReady);

      worker.postMessage({
        type: 'run',
        id: reqId,
        datasetId,
        sql,
        limits: options?.limits,
      });
    });
  }

  public validateExercise(
    exerciseId: string,
    datasetId: SqlDatasetId,
    sql: string,
    options?: {
      timeoutMs?: number;
      limits?: SqlExecutionLimits;
      onStatus?: (stage: string) => void;
    },
  ): Promise<SqlExerciseValidationOutcome> {
    if (typeof Worker === 'undefined' && this.factory === createBrowserSqlWorker) {
      return Promise.resolve({
        status: 'error',
        exerciseId,
        datasetId,
        results: [],
        validation: null,
        error: 'Bu brauzer Web Worker dəstəkləmir; SQL yoxlaması işlədilə bilmədi.',
        executionTimeMs: 0,
        runtimeError: true,
      });
    }

    if (this.activeCancel) {
      this.terminate('Əvvəlki SQL yoxlaması yeni sorğu ilə əvəz olundu.');
    }

    const worker = this.ensureWorker();
    const reqId = `sql_val_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const clampedTimeout = Math.min(Math.max(options?.timeoutMs ?? DEFAULT_SQL_TIMEOUT_MS, 250), DEFAULT_SQL_TIMEOUT_MS);

    return new Promise<SqlExerciseValidationOutcome>((resolve) => {
      let settled = false;
      let timer: ReturnType<typeof setTimeout> | null = null;
      let execPhaseStarted = this.isReady;

      const finish = (outcome: SqlExerciseValidationOutcome) => {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        worker.removeEventListener('message', onMessage);
        worker.removeEventListener('error', onError);
        if (this.activeCancel === cancelCurrent) {
          this.activeCancel = null;
        }
        resolve(outcome);
      };

      const cancelCurrent = (reason?: string) => {
        finish({
          status: 'timeout',
          exerciseId,
          datasetId,
          results: [],
          validation: null,
          error: reason || 'SQL yoxlaması istifadəçi tərəfindən dayandırıldı.',
          executionTimeMs: 0,
          cancelled: true,
        });
      };

      this.activeCancel = cancelCurrent;

      const armTimer = (ms: number, isBootstrap: boolean) => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          if (settled) return;
          this.resetDeadWorker(worker);
          finish({
            status: isBootstrap ? 'error' : 'timeout',
            exerciseId,
            datasetId,
            results: [],
            validation: null,
            error: isBootstrap
              ? 'SQLite WebAssembly mühiti vaxtında yüklənmədi. Yenidən cəhd edin.'
              : `SQL icra vaxtı limiti (${(clampedTimeout / 1000).toFixed(1)} san) aşıldı. Sorğuda sonsuz rekursiv döngü ola bilər.`,
            executionTimeMs: ms,
            runtimeError: isBootstrap,
          });
        }, ms);
      };

      const onMessage = (event: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => {
        if (!('data' in event) || !event.data) return;
        const msg = event.data;

        if (msg.type === 'loading') {
          options?.onStatus?.(msg.stage);
          return;
        }

        if (msg.type === 'ready') {
          this.isReady = true;
          this.isWarmingUp = false;
          if (!execPhaseStarted) {
            execPhaseStarted = true;
            options?.onStatus?.('SQL həlli yoxlanılır...');
            armTimer(clampedTimeout, false);
          }
          return;
        }

        if (msg.type === 'init_error' && (!msg.id || msg.id === reqId || msg.id.startsWith('sql_warmup_'))) {
          this.resetDeadWorker(worker);
          finish({
            status: 'error',
            exerciseId,
            datasetId,
            results: [],
            validation: null,
            error: msg.message,
            executionTimeMs: 0,
            runtimeError: true,
          });
          return;
        }

        if (msg.type === 'validation_result' && msg.id === reqId) {
          finish(msg.outcome);
        }
      };

      const onError = (ev: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => {
        const message =
          'message' in ev && ev.message
            ? ev.message
            : 'SQLite Web Worker mühitində xəta baş verdi.';
        this.resetDeadWorker(worker);
        finish({
          status: 'error',
          exerciseId,
          datasetId,
          results: [],
          validation: null,
          error: message,
          executionTimeMs: 0,
          runtimeError: !this.isReady,
        });
      };

      worker.addEventListener('message', onMessage);
      worker.addEventListener('error', onError);

      armTimer(this.isReady ? clampedTimeout : BOOTSTRAP_TIMEOUT_MS, !this.isReady);

      worker.postMessage({
        type: 'validate_exercise',
        id: reqId,
        exerciseId,
        sql,
        limits: options?.limits,
      });
    });
  }

  public validateSqlProject(
    sql: string,
    checks: ProjectSqlCheck[],
    options?: {
      timeoutMs?: number;
      limits?: SqlExecutionLimits;
      onStatus?: (stage: string) => void;
    },
  ): Promise<SqlProjectValidationOutcome> {
    if (typeof Worker === 'undefined' && this.factory === createBrowserSqlWorker) {
      return Promise.resolve({
        status: 'error',
        results: [],
        checkResults: [],
        error: 'Bu brauzer Web Worker dəstəkləmir; SQL layihə yoxlaması işlədilə bilmədi.',
        executionTimeMs: 0,
        runtimeError: true,
      });
    }

    if (this.activeCancel) {
      this.terminate('Əvvəlki SQL layihə yoxlaması yeni sorğu ilə əvəz olundu.');
    }

    const worker = this.ensureWorker();
    const reqId = `sql_proj_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const clampedTimeout = Math.min(
      Math.max(options?.timeoutMs ?? DEFAULT_SQL_TIMEOUT_MS, 250),
      DEFAULT_SQL_TIMEOUT_MS,
    );

    return new Promise<SqlProjectValidationOutcome>((resolve) => {
      let settled = false;
      let timer: ReturnType<typeof setTimeout> | null = null;
      let execPhaseStarted = this.isReady;

      const finish = (outcome: SqlProjectValidationOutcome) => {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        worker.removeEventListener('message', onMessage);
        worker.removeEventListener('error', onError);
        if (this.activeCancel === cancelCurrent) {
          this.activeCancel = null;
        }
        resolve(outcome);
      };

      const cancelCurrent = (reason?: string) => {
        finish({
          status: 'timeout',
          results: [],
          checkResults: [],
          error: reason || 'SQL layihə yoxlaması istifadəçi tərəfindən dayandırıldı.',
          executionTimeMs: 0,
          cancelled: true,
        });
      };

      this.activeCancel = cancelCurrent;

      const armTimer = (ms: number, isBootstrap: boolean) => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          if (settled) return;
          this.resetDeadWorker(worker);
          finish({
            status: isBootstrap ? 'error' : 'timeout',
            results: [],
            checkResults: [],
            error: isBootstrap
              ? 'SQLite WebAssembly mühiti vaxtında yüklənmədi. Yenidən cəhd edin.'
              : `SQL icra vaxtı limiti (${(clampedTimeout / 1000).toFixed(1)} san) aşıldı.`,
            executionTimeMs: ms,
            runtimeError: isBootstrap,
          });
        }, ms);
      };

      const onMessage = (event: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => {
        if (!('data' in event) || !event.data) return;
        const msg = event.data;

        if (msg.type === 'loading') {
          options?.onStatus?.(msg.stage);
          return;
        }
        if (msg.type === 'ready') {
          this.isReady = true;
          this.isWarmingUp = false;
          if (!execPhaseStarted) {
            execPhaseStarted = true;
            options?.onStatus?.('SQL layihə yoxlanılır...');
            armTimer(clampedTimeout, false);
          }
          return;
        }
        if (msg.type === 'init_error' && (!msg.id || msg.id === reqId || msg.id.startsWith('sql_warmup_'))) {
          this.resetDeadWorker(worker);
          finish({
            status: 'error',
            results: [],
            checkResults: [],
            error: msg.message,
            executionTimeMs: 0,
            runtimeError: true,
          });
          return;
        }
        if (msg.type === 'project_validation_result' && msg.id === reqId) {
          finish(msg.outcome);
        }
      };

      const onError = (ev: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => {
        const message =
          'message' in ev && ev.message
            ? ev.message
            : 'SQLite Web Worker mühitində xəta baş verdi.';
        this.resetDeadWorker(worker);
        finish({
          status: 'error',
          results: [],
          checkResults: [],
          error: message,
          executionTimeMs: 0,
          runtimeError: !this.isReady,
        });
      };

      worker.addEventListener('message', onMessage);
      worker.addEventListener('error', onError);

      armTimer(this.isReady ? clampedTimeout : BOOTSTRAP_TIMEOUT_MS, !this.isReady);

      worker.postMessage({
        type: 'validate_sql_project',
        id: reqId,
        sql,
        checks,
        limits: options?.limits,
      });
    });
  }
}

const sharedSqlRunner = new SqlWorkerRunner();

export function preloadSqlRuntime(): void {
  sharedSqlRunner.preload();
}

export function initSqlDataset(
  datasetId: SqlDatasetId,
  options?: { reset?: boolean; onStatus?: (stage: string) => void },
) {
  return sharedSqlRunner.initDataset(datasetId, options);
}

export function runSqlPlaygroundQuery(
  datasetId: SqlDatasetId,
  sql: string,
  options?: {
    timeoutMs?: number;
    limits?: SqlExecutionLimits;
    onStatus?: (stage: string) => void;
  },
) {
  return sharedSqlRunner.runQuery(datasetId, sql, options);
}

export function validateSqlPlaygroundExercise(
  exerciseId: string,
  datasetId: SqlDatasetId,
  sql: string,
  options?: {
    timeoutMs?: number;
    limits?: SqlExecutionLimits;
    onStatus?: (stage: string) => void;
  },
) {
  return sharedSqlRunner.validateExercise(exerciseId, datasetId, sql, options);
}

export function validateSqlProjectChecks(
  sql: string,
  checks: ProjectSqlCheck[],
  options?: {
    timeoutMs?: number;
    limits?: SqlExecutionLimits;
    onStatus?: (stage: string) => void;
  },
) {
  return sharedSqlRunner.validateSqlProject(sql, checks, options);
}

export function resetSharedSqlRunner(): void {
  sharedSqlRunner.terminate();
}
