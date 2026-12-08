import type { SqlJsDatabase, SqlJsStatic, SqlValue } from 'sql.js';
import type { ProjectSqlCheck } from '../../shared/content/projects/types.js';
import type { SqlDatasetDefinition, SqlDatasetId } from './sqlDatasets.js';
import type { SqlPracticeExercise, SqlPrimitiveCell } from './sqlExercises.js';

export const SQLJS_RUNTIME_VERSION = '1.17.0';
export const DEFAULT_SQL_TIMEOUT_MS = 3_000;
export const MAX_SQL_QUERY_CHARS = 20_000;
export const MAX_SQL_STATEMENTS = 10;
export const MAX_SQL_ROWS_PER_STATEMENT = 500;
export const MAX_SQL_OUTPUT_CHARS = 150_000;
export const MAX_SQL_CELL_CHARS = 2_000;

export type SqlDisplayCell = string | number | null;

export interface SqlStatementResult {
  statementIndex: number;
  statementPreview: string;
  columns: string[];
  rows: SqlDisplayCell[][];
  rowCount: number;
  rowsAffected: number;
  rowLimitReached: boolean;
  outputTruncated: boolean;
}

export interface SqlSchemaColumn {
  name: string;
  type: string;
  notNull: boolean;
  primaryKey: boolean;
  defaultValue: string | null;
  foreignKeyTarget: string | null;
}

export interface SqlSchemaTable {
  name: string;
  rowCount: number;
  columns: SqlSchemaColumn[];
}

export interface SqlExecutionOutcome {
  status: 'ok' | 'error' | 'timeout';
  datasetId: SqlDatasetId;
  results: SqlStatementResult[];
  schema: SqlSchemaTable[];
  error: string | null;
  executionTimeMs: number;
  runtimeError?: boolean;
  cancelled?: boolean;
}

export interface SqlValidationFeedback {
  passed: boolean;
  summary: string;
  details: string[];
  expectedColumns: string[];
  expectedRows: SqlPrimitiveCell[][];
  actualColumns: string[];
  actualRows: SqlDisplayCell[][];
  rowsAffected: number;
}

export interface SqlExerciseValidationOutcome {
  status: 'passed' | 'failed' | 'error' | 'timeout';
  exerciseId: string;
  datasetId: SqlDatasetId;
  results: SqlStatementResult[];
  validation: SqlValidationFeedback | null;
  error: string | null;
  executionTimeMs: number;
  runtimeError?: boolean;
  cancelled?: boolean;
}

export interface SqlExecutionLimits {
  maxQueryChars?: number;
  maxStatements?: number;
  maxRows?: number;
  maxOutputChars?: number;
  maxCellChars?: number;
}

/**
 * Strips SQL line (-- ...) and block (/* ... *\/) comments while preserving string literals.
 */
export function stripSqlComments(sql: string): string {
  let out = '';
  let i = 0;
  const len = sql.length;

  while (i < len) {
    const ch = sql[i]!;
    const next = sql[i + 1];

    // Single-quoted string
    if (ch === "'") {
      out += ch;
      i += 1;
      while (i < len) {
        const c = sql[i]!;
        out += c;
        i += 1;
        if (c === "'") {
          if (sql[i] === "'") {
            out += "'";
            i += 1;
          } else {
            break;
          }
        }
      }
      continue;
    }

    // Double-quoted identifier
    if (ch === '"') {
      out += ch;
      i += 1;
      while (i < len) {
        const c = sql[i]!;
        out += c;
        i += 1;
        if (c === '"') {
          if (sql[i] === '"') {
            out += '"';
            i += 1;
          } else {
            break;
          }
        }
      }
      continue;
    }

    // Line comment
    if (ch === '-' && next === '-') {
      i += 2;
      while (i < len && sql[i] !== '\n') i += 1;
      out += ' ';
      continue;
    }

    // Block comment
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < len && !(sql[i] === '*' && sql[i + 1] === '/')) i += 1;
      i = Math.min(len, i + 2);
      out += ' ';
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

/**
 * Splits a SQL script into executable statements, ignoring semicolons inside quotes or comments.
 */
export function splitSqlStatements(sql: string): string[] {
  const statements: string[] = [];
  let current = '';
  let i = 0;
  const len = sql.length;

  const pushIfExecutable = (rawStmt: string) => {
    const cleaned = stripSqlComments(rawStmt).trim();
    if (cleaned.length > 0) {
      statements.push(rawStmt.trim());
    }
  };

  while (i < len) {
    const ch = sql[i]!;
    const next = sql[i + 1];

    if (ch === "'") {
      current += ch;
      i += 1;
      while (i < len) {
        const c = sql[i]!;
        current += c;
        i += 1;
        if (c === "'") {
          if (sql[i] === "'") {
            current += "'";
            i += 1;
          } else {
            break;
          }
        }
      }
      continue;
    }

    if (ch === '"') {
      current += ch;
      i += 1;
      while (i < len) {
        const c = sql[i]!;
        current += c;
        i += 1;
        if (c === '"') {
          if (sql[i] === '"') {
            current += '"';
            i += 1;
          } else {
            break;
          }
        }
      }
      continue;
    }

    if (ch === '-' && next === '-') {
      current += '--';
      i += 2;
      while (i < len && sql[i] !== '\n') {
        current += sql[i]!;
        i += 1;
      }
      continue;
    }

    if (ch === '/' && next === '*') {
      current += '/*';
      i += 2;
      while (i < len && !(sql[i] === '*' && sql[i + 1] === '/')) {
        current += sql[i]!;
        i += 1;
      }
      if (i < len) {
        current += '*/';
        i += 2;
      }
      continue;
    }

    if (ch === ';') {
      pushIfExecutable(current);
      current = '';
      i += 1;
      continue;
    }

    current += ch;
    i += 1;
  }

  pushIfExecutable(current);
  return statements;
}

const BLOCKED_SQL_RULES: Array<{ re: RegExp; message: string }> = [
  {
    re: /\bATTACH\s+(?:DATABASE\s+)?/i,
    message: 'ATTACH DATABASE əmri brauzer SQL sandbox mühitində qadağandır.',
  },
  {
    re: /\bDETACH\s+(?:DATABASE\s+)?/i,
    message: 'DETACH DATABASE əmri brauzer SQL sandbox mühitində qadağandır.',
  },
  {
    re: /\bLOAD_EXTENSION\s*\(/i,
    message: 'load_extension() çağırışı brauzer SQL sandbox mühitində qadağandır.',
  },
  {
    re: /\bVACUUM\b[\s\S]*\bINTO\b/i,
    message: 'VACUUM INTO əmri brauzer SQL sandbox mühitində qadağandır.',
  },
  {
    re: /\bPRAGMA\s+writable_schema\b/i,
    message: 'PRAGMA writable_schema ayarı təhlükəsizlik səbəbindən qadağandır.',
  },
];

export function checkBlockedSqlSyntax(statement: string): string | null {
  const withoutComments = stripSqlComments(statement);
  // Mask single-quoted string literals so words inside strings like 'attach' do not false-positive
  const withoutStrings = withoutComments.replace(/'(?:''|[^'])*'/g, "''");
  for (const rule of BLOCKED_SQL_RULES) {
    if (rule.re.test(withoutStrings)) {
      return rule.message;
    }
  }
  return null;
}

function normalizeCellValue(val: SqlValue, maxCellChars: number): SqlDisplayCell {
  if (val === null || val === undefined) return null;
  if (typeof val === 'number') {
    return Number.isFinite(val) ? val : String(val);
  }
  if (val instanceof Uint8Array) {
    return `<BLOB ${val.byteLength} bayt>`;
  }
  const str = String(val);
  if (str.length > maxCellChars) {
    return `${str.slice(0, maxCellChars)}...[kəsildi]`;
  }
  return str;
}

function estimateCellChars(val: SqlDisplayCell): number {
  if (val === null) return 4;
  if (typeof val === 'number') return String(val).length;
  return val.length;
}

function quoteIdentifier(name: string): string {
  return `"${name.replace(/"/g, '""')}"`;
}

export function inspectDatabaseSchema(db: SqlJsDatabase): SqlSchemaTable[] {
  const tables: SqlSchemaTable[] = [];
  const masterStmt = db.prepare(
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name ASC;",
  );
  const tableNames: string[] = [];
  try {
    while (masterStmt.step()) {
      const row = masterStmt.get();
      if (typeof row[0] === 'string') {
        tableNames.push(row[0]);
      }
    }
  } finally {
    masterStmt.free();
  }

  for (const tableName of tableNames) {
    const quoted = quoteIdentifier(tableName);

    // Foreign keys map: local column -> target_table.target_col
    const fkMap = new Map<string, string>();
    const fkStmt = db.prepare(`PRAGMA foreign_key_list(${quoted});`);
    try {
      while (fkStmt.step()) {
        const row = fkStmt.get();
        const targetTable = typeof row[2] === 'string' ? row[2] : '';
        const fromCol = typeof row[3] === 'string' ? row[3] : '';
        const toCol = typeof row[4] === 'string' ? row[4] : 'id';
        if (fromCol && targetTable) {
          fkMap.set(fromCol, `${targetTable}.${toCol}`);
        }
      }
    } finally {
      fkStmt.free();
    }

    // Columns
    const columns: SqlSchemaColumn[] = [];
    const infoStmt = db.prepare(`PRAGMA table_info(${quoted});`);
    try {
      while (infoStmt.step()) {
        const row = infoStmt.get();
        const colName = String(row[1] ?? '');
        columns.push({
          name: colName,
          type: String(row[2] ?? 'TEXT') || 'TEXT',
          notNull: Number(row[3] ?? 0) === 1,
          defaultValue: row[4] === null || row[4] === undefined ? null : String(row[4]),
          primaryKey: Number(row[5] ?? 0) > 0,
          foreignKeyTarget: fkMap.get(colName) ?? null,
        });
      }
    } finally {
      infoStmt.free();
    }

    // Live row count
    let rowCount = 0;
    const countStmt = db.prepare(`SELECT COUNT(*) FROM ${quoted};`);
    try {
      if (countStmt.step()) {
        const row = countStmt.get();
        rowCount = Number(row[0] ?? 0);
      }
    } finally {
      countStmt.free();
    }

    tables.push({ name: tableName, rowCount, columns });
  }

  return tables;
}

export function executeSqlStatements(
  db: SqlJsDatabase,
  rawSql: string,
  limits?: SqlExecutionLimits,
): SqlStatementResult[] {
  const maxQueryChars = limits?.maxQueryChars ?? MAX_SQL_QUERY_CHARS;
  const maxStatements = limits?.maxStatements ?? MAX_SQL_STATEMENTS;
  const maxRows = limits?.maxRows ?? MAX_SQL_ROWS_PER_STATEMENT;
  const maxOutputChars = limits?.maxOutputChars ?? MAX_SQL_OUTPUT_CHARS;
  const maxCellChars = limits?.maxCellChars ?? MAX_SQL_CELL_CHARS;

  if (rawSql.length > maxQueryChars) {
    throw new Error(
      `SQL sorğusu maksimum ölçü limitini (${maxQueryChars.toLocaleString()} simvol) aşır.`,
    );
  }

  const statements = splitSqlStatements(rawSql);
  if (statements.length === 0) {
    throw new Error('İcra etmək üçün ən azı bir SQL sorğusu yazın.');
  }

  if (statements.length > maxStatements) {
    throw new Error(
      `Bir icrada maksimum ${maxStatements} SQL əmrinə icazə verilir (hazırda: ${statements.length}).`,
    );
  }

  for (const stmtSql of statements) {
    const blocked = checkBlockedSqlSyntax(stmtSql);
    if (blocked) {
      throw new Error(blocked);
    }
  }

  const results: SqlStatementResult[] = [];
  let totalOutputChars = 0;

  for (let idx = 0; idx < statements.length; idx += 1) {
    const stmtSql = statements[idx]!;
    const stmt = db.prepare(stmtSql);
    let columns: string[] = [];
    const rows: SqlDisplayCell[][] = [];
    let rowLimitReached = false;
    let outputTruncated = false;

    try {
      columns = stmt.getColumnNames();
      while (stmt.step()) {
        if (rows.length >= maxRows) {
          rowLimitReached = true;
          break;
        }
        const rawRow = stmt.get();
        const normalizedRow: SqlDisplayCell[] = [];
        let rowChars = 0;
        for (let c = 0; c < rawRow.length; c += 1) {
          const cell = normalizeCellValue(rawRow[c] ?? null, maxCellChars);
          rowChars += estimateCellChars(cell) + 2;
          normalizedRow.push(cell);
        }

        if (totalOutputChars + rowChars > maxOutputChars) {
          outputTruncated = true;
          break;
        }
        totalOutputChars += rowChars;
        rows.push(normalizedRow);
      }
    } finally {
      stmt.free();
    }

    const rowsAffected = columns.length === 0 ? db.getRowsModified() : 0;
    const preview = stripSqlComments(stmtSql).replace(/\s+/g, ' ').trim().slice(0, 120);

    results.push({
      statementIndex: idx + 1,
      statementPreview: preview,
      columns,
      rows,
      rowCount: rows.length,
      rowsAffected,
      rowLimitReached,
      outputTruncated,
    });
  }

  return results;
}

export function createSeededDatabase(SQL: SqlJsStatic, dataset: SqlDatasetDefinition): SqlJsDatabase {
  const db = new SQL.Database();
  db.run(dataset.schemaSql);
  db.run('PRAGMA foreign_keys = ON;');
  return db;
}

function normalizeComparableCell(val: SqlDisplayCell | SqlPrimitiveCell): string {
  if (val === null || val === undefined) return '__NULL__';
  if (typeof val === 'number') {
    // Normalize float precision (e.g. 85.8800000001 -> 85.88, 86.0 -> 86)
    const rounded = Math.round(val * 1_000_000) / 1_000_000;
    return `N:${rounded}`;
  }
  const trimmed = String(val).trim();
  // If numeric string matches an expected numeric value only when actual SQLite returned text? Keep strict type distinction:
  return `S:${trimmed}`;
}

function serializeComparableRow(row: Array<SqlDisplayCell | SqlPrimitiveCell>): string {
  return JSON.stringify(row.map(normalizeComparableCell));
}

function formatRowForDisplay(row: Array<SqlDisplayCell | SqlPrimitiveCell>): string {
  return `[${row.map((v) => (v === null ? 'NULL' : String(v))).join(', ')}]`;
}

/**
 * Validates a student's SQL submission inside a clean, freshly seeded ephemeral in-memory SQLite database.
 * Guarantees prior playground mutations never contaminate grading and closes the temporary DB immediately.
 */
export interface SqlProjectCheckResult {
  id: string;
  label: string;
  passed: boolean;
  error: string | null;
}

export interface SqlProjectValidationOutcome {
  status: 'passed' | 'failed' | 'error' | 'timeout';
  results: SqlStatementResult[];
  checkResults: SqlProjectCheckResult[];
  error: string | null;
  executionTimeMs: number;
  runtimeError?: boolean;
  cancelled?: boolean;
}

/**
 * Executes a student's standalone SQL project script (DDL + seed + query) in a completely blank,
 * isolated in-memory SQLite database and evaluates deterministic verification checks.
 */
export function validateSqlProject(
  SQL: SqlJsStatic,
  userSql: string,
  checks: ProjectSqlCheck[],
  limits?: SqlExecutionLimits,
): SqlProjectValidationOutcome {
  const startedAt = Date.now();
  const db = new SQL.Database();
  db.run('PRAGMA foreign_keys = ON;');

  try {
    const cleanSql = stripSqlComments(userSql);
    const effectiveLimits: SqlExecutionLimits = {
      maxStatements: 30,
      ...limits,
    };
    const results = executeSqlStatements(db, userSql, effectiveLimits);
    const checkResults: SqlProjectCheckResult[] = [];

    for (const check of checks) {
      const patternErrors: string[] = [];
      for (const req of check.requiredPatterns ?? []) {
        const re = new RegExp(req.pattern, 'i');
        if (!re.test(cleanSql)) {
          patternErrors.push(req.messageAz);
        }
      }

      if (patternErrors.length > 0) {
        checkResults.push({
          id: check.id,
          label: check.label,
          passed: false,
          error: patternErrors.join(' '),
        });
        continue;
      }

      try {
        const verifyRes = executeSqlStatements(db, check.verificationQuery, { maxStatements: 1 });
        const first = verifyRes[0];
        if (!first) {
          checkResults.push({
            id: check.id,
            label: check.label,
            passed: false,
            error: 'Yoxlama sorğusu nəticə qaytarmadı.',
          });
          continue;
        }

        if (check.expectedExactValue !== undefined) {
          const actualVal = first.rows[0]?.[0] ?? null;
          const ok = actualVal === check.expectedExactValue;
          checkResults.push({
            id: check.id,
            label: check.label,
            passed: ok,
            error: ok
              ? null
              : `Gözlənilən dəyər: ${String(check.expectedExactValue)}, alınan: ${String(actualVal)}`,
          });
          continue;
        }

        if (check.minRows !== undefined) {
          const ok = first.rowCount >= check.minRows;
          checkResults.push({
            id: check.id,
            label: check.label,
            passed: ok,
            error: ok
              ? null
              : `Ən azı ${check.minRows} sətir gözlənilirdi, alınan: ${first.rowCount}.`,
          });
          continue;
        }

        checkResults.push({ id: check.id, label: check.label, passed: true, error: null });
      } catch (err) {
        checkResults.push({
          id: check.id,
          label: check.label,
          passed: false,
          error: err instanceof Error ? err.message : 'SQL yoxlama xətası.',
        });
      }
    }

    const allPassed = checkResults.length > 0 && checkResults.every((c) => c.passed);
    return {
      status: allPassed ? 'passed' : 'failed',
      results,
      checkResults,
      error: null,
      executionTimeMs: Date.now() - startedAt,
    };
  } catch (err) {
    return {
      status: 'error',
      results: [],
      checkResults: [],
      error: err instanceof Error ? err.message : 'SQL layihə skripti icra olunmadı.',
      executionTimeMs: Date.now() - startedAt,
    };
  } finally {
    db.close();
  }
}

export function validateSqlExercise(
  SQL: SqlJsStatic,
  dataset: SqlDatasetDefinition,
  exercise: SqlPracticeExercise,
  userSql: string,
  limits?: SqlExecutionLimits,
): SqlExerciseValidationOutcome {
  const startedAt = Date.now();
  const db = createSeededDatabase(SQL, dataset);

  try {
    const cleanSql = stripSqlComments(userSql);
    const clauseErrors: string[] = [];
    for (const check of exercise.requiredClauses ?? []) {
      const re = new RegExp(check.pattern, check.flags ?? 'i');
      if (!re.test(cleanSql)) {
        clauseErrors.push(check.messageAz);
      }
    }

    const userResults = executeSqlStatements(db, userSql, limits);
    const totalAffected = userResults.reduce((acc, r) => acc + r.rowsAffected, 0);

    let actualColumns: string[] = [];
    let actualRows: SqlDisplayCell[][] = [];

    if (exercise.expectedDml && exercise.verificationQuery) {
      const verifyResults = executeSqlStatements(db, exercise.verificationQuery, limits);
      const lastVerify = verifyResults.at(-1);
      actualColumns = lastVerify?.columns ?? [];
      actualRows = lastVerify?.rows ?? [];
    } else {
      const lastSelect = [...userResults].reverse().find((r) => r.columns.length > 0);
      actualColumns = lastSelect?.columns ?? [];
      actualRows = lastSelect?.rows ?? [];
    }

    const failureReasons: string[] = [...clauseErrors];

    if (exercise.expectedDml && totalAffected === 0) {
      failureReasons.push(
        `${exercise.expectedDml} əmri heç bir sətri dəyişmədi (təsirlənən sətir: 0).`,
      );
    }

    if (actualColumns.length !== exercise.expectedColumnCount) {
      failureReasons.push(
        `Sütun sayı uyğun deyil: gözlənilən ${exercise.expectedColumnCount} (${exercise.expectedColumnLabels.join(', ')}), alınan ${actualColumns.length}${actualColumns.length > 0 ? ` (${actualColumns.join(', ')})` : ''}.`,
      );
    }

    if (actualRows.length !== exercise.expectedRows.length) {
      failureReasons.push(
        `Sətir sayı uyğun deyil: gözlənilən ${exercise.expectedRows.length} sətir, alınan ${actualRows.length} sətir.`,
      );
    } else if (actualColumns.length === exercise.expectedColumnCount) {
      const expectedSerialized = exercise.expectedRows.map(serializeComparableRow);
      const actualSerialized = actualRows.map(serializeComparableRow);

      if (exercise.orderMatters) {
        for (let i = 0; i < expectedSerialized.length; i += 1) {
          if (expectedSerialized[i] !== actualSerialized[i]) {
            failureReasons.push(
              `${i + 1}-ci sətir və ya sıralama fərqlidir — gözlənilən: ${formatRowForDisplay(exercise.expectedRows[i]!)}, alınan: ${formatRowForDisplay(actualRows[i]!)}.`,
            );
            break;
          }
        }
      } else {
        const expSorted = [...expectedSerialized].sort();
        const actSorted = [...actualSerialized].sort();
        for (let i = 0; i < expSorted.length; i += 1) {
          if (expSorted[i] !== actSorted[i]) {
            failureReasons.push(
              'Qaytarılan sətirlərin dəyərləri gözlənilən nəticə ilə tam üst-üstə düşmür. Filtrləri və seçilən sütun ardıcıllığını yoxlayın.',
            );
            break;
          }
        }
      }
    }

    const passed = failureReasons.length === 0;
    const elapsed = Date.now() - startedAt;

    return {
      status: passed ? 'passed' : 'failed',
      exerciseId: exercise.id,
      datasetId: dataset.id,
      results: userResults,
      validation: {
        passed,
        summary: passed
          ? 'Təbriklər! SQL həlliniz bütün yoxlamalardan keçdi.'
          : 'Həlliniz hələ gözlənilən nəticə ilə tam uyğun deyil.',
        details: passed
          ? [
              exercise.expectedDml
                ? `${exercise.expectedDml} əməliyyatı uğurla icra olundu (təsirlənən sətir: ${totalAffected}) və cədvəlin son vəziyyəti tam doğrulandı.`
                : `Gözlənilən ${exercise.expectedRows.length} sətir və ${exercise.expectedColumnCount} sütun tam uyğun gəldi.`,
            ]
          : failureReasons,
        expectedColumns: exercise.expectedColumnLabels,
        expectedRows: exercise.expectedRows,
        actualColumns,
        actualRows,
        rowsAffected: totalAffected,
      },
      error: null,
      executionTimeMs: elapsed,
    };
  } catch (err) {
    return {
      status: 'error',
      exerciseId: exercise.id,
      datasetId: dataset.id,
      results: [],
      validation: null,
      error: err instanceof Error ? err.message : 'SQL yoxlaması zamanı xəta baş verdi.',
      executionTimeMs: Date.now() - startedAt,
    };
  } finally {
    db.close();
  }
}
