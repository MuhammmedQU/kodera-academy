import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import initSqlJs, { type SqlJsStatic } from 'sql.js';
import type { ProjectDefinition } from '../../src/shared/content/projects/types.js';
import type {
  AttemptStatus,
  ProjectProgressStatus,
  ProjectTestEvidenceItem,
  ProjectVerificationSource,
} from '../../src/shared/types/domain.js';
import { getSqlDatasetById } from '../../src/features/sql-runner/sqlDatasets.js';
import {
  stripSqlComments,
  validateSqlExercise,
  validateSqlProject,
  type SqlExerciseValidationOutcome,
  type SqlProjectValidationOutcome,
} from '../../src/features/sql-runner/sqlEngine.js';
import { getSqlExerciseById } from '../../src/features/sql-runner/sqlExercises.js';
import { HttpError } from './http.js';

const require = createRequire(import.meta.url);

let serverSqlJsPromise: Promise<SqlJsStatic> | null = null;

function resolveServerSqlWasmPath(): string {
  try {
    return require.resolve('sql.js/dist/sql-wasm.wasm');
  } catch {
    return path.resolve(process.cwd(), 'node_modules/sql.js/dist/sql-wasm.wasm');
  }
}

/**
 * Loads isolated, purely in-memory sql.js 1.17.0 WebAssembly on the server for
 * authoritative SQL exercise & SQL project validation.
 * Zero network access, zero filesystem writes, zero connection to Supabase PostgreSQL.
 */
export async function getServerSqlJs(): Promise<SqlJsStatic> {
  if (!serverSqlJsPromise) {
    serverSqlJsPromise = (async () => {
      const wasmPath = resolveServerSqlWasmPath();
      const wasmBuf = fs.readFileSync(wasmPath);
      const wasmBinary = wasmBuf.buffer.slice(
        wasmBuf.byteOffset,
        wasmBuf.byteOffset + wasmBuf.byteLength,
      );
      const factory =
        typeof initSqlJs === 'function'
          ? initSqlJs
          : (initSqlJs as unknown as { default?: typeof initSqlJs }).default;
      if (typeof factory !== 'function') {
        throw new Error('Server sql.js loader unavailable');
      }
      return factory({ wasmBinary });
    })().catch((err) => {
      serverSqlJsPromise = null;
      throw err;
    });
  }
  return serverSqlJsPromise;
}

/**
 * Prevents CPU exhaustion attacks on serverless SQL validation endpoints.
 * None of the 12 SQL practice exercises or SQL project #19 require recursive CTEs or CROSS JOINs.
 */
function assertSafeServerSql(sql: string): void {
  const clean = stripSqlComments(sql).replace(/'(?:''|[^'])*'/g, "''");
  if (/\bWITH\s+RECURSIVE\b/i.test(clean)) {
    throw new HttpError(
      400,
      'SERVER_SQL_RECURSIVE_BLOCKED',
      'WITH RECURSIVE əmri server yoxlama rejimində CPU təhlükəsizliyi səbəbindən qadağandır.',
    );
  }
  if (/\bCROSS\s+JOIN\b/i.test(clean)) {
    throw new HttpError(
      400,
      'SERVER_SQL_CROSS_JOIN_BLOCKED',
      'CROSS JOIN əmri server yoxlama rejimində qadağandır; açıq ON şərtli JOIN istifadə edin.',
    );
  }
}

/**
 * Authoritative server-side SQL exercise grading.
 * Never trusts any client-supplied status/pass flag — re-executes the student's SQL
 * in a clean ephemeral SQLite WASM database against the canonical fictional dataset.
 */
export async function gradeSqlExerciseOnServer(
  exerciseId: string,
  submittedSql: string,
): Promise<{
  exerciseSlug: string;
  datasetId: string;
  outcome: SqlExerciseValidationOutcome;
}> {
  const exercise = getSqlExerciseById(exerciseId);
  if (!exercise) {
    throw new HttpError(404, 'SQL_EXERCISE_NOT_FOUND', 'SQL məşqi tapılmadı.');
  }

  assertSafeServerSql(submittedSql);
  const SQL = await getServerSqlJs();
  const dataset = getSqlDatasetById(exercise.datasetId);
  const outcome = validateSqlExercise(SQL, dataset, exercise, submittedSql, {
    maxQueryChars: 20_000,
    maxStatements: 10,
    maxRows: 500,
    maxOutputChars: 150_000,
  });

  return {
    exerciseSlug: exercise.id,
    datasetId: exercise.datasetId,
    outcome,
  };
}

/**
 * Strips Python comments and triple-quoted docstrings for deterministic structural verification
 * without ever executing untrusted student Python on the server (zero server RCE risk).
 */
export function stripPythonCommentsAndDocstrings(code: string): string {
  let out = '';
  let i = 0;
  const len = code.length;

  while (i < len) {
    const ch = code[i]!;
    const tri = code.slice(i, i + 3);

    // Triple-quoted strings / docstrings
    if (tri === '"""' || tri === "'''") {
      i += 3;
      while (i < len && code.slice(i, i + 3) !== tri) {
        if (code[i] === '\\') i += 2;
        else i += 1;
      }
      i = Math.min(len, i + 3);
      out += ' "" ';
      continue;
    }

    // Single/double quoted string literals (preserve placeholder)
    if (ch === '"' || ch === "'") {
      const quote = ch;
      out += quote;
      i += 1;
      while (i < len) {
        const c = code[i]!;
        if (c === '\\') {
          i += 2;
          continue;
        }
        if (c === quote) {
          out += quote;
          i += 1;
          break;
        }
        i += 1;
      }
      continue;
    }

    // Line comment
    if (ch === '#') {
      while (i < len && code[i] !== '\n') i += 1;
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

function normalizeCodeFingerprint(code: string): string {
  return stripPythonCommentsAndDocstrings(code).replace(/\s+/g, ' ').trim();
}

function extractRequiredPythonSymbols(starterCode: string): {
  classes: string[];
  functions: string[];
} {
  const clean = stripPythonCommentsAndDocstrings(starterCode);
  const classes = new Set<string>();
  const functions = new Set<string>();

  for (const match of clean.matchAll(/^[ \t]*class\s+([A-Za-z_][A-Za-z0-9_]*)\b/gm)) {
    if (match[1]) classes.add(match[1]);
  }
  for (const match of clean.matchAll(/^[ \t]*def\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(/gm)) {
    if (match[1]) functions.add(match[1]);
  }
  return {
    classes: Array.from(classes),
    functions: Array.from(functions),
  };
}

function hasOnlyPassOrEllipsisBody(cleanCode: string, fnName: string): boolean {
  const re = new RegExp(
    `^[ \\t]*def\\s+${fnName}\\s*\\([^)]*\\)(?:\\s*->[^:]+)?:[ \\t]*\\r?\\n([ \\t]+)(pass|\\.\\.\\.|raise\\s+NotImplementedError(?:\\([^\\n]*\\))?)[ \\t]*(?:\\r?\\n(?![ \\t]*\\1\\S)|$)`,
    'm',
  );
  return re.test(cleanCode);
}

export interface ServerProjectSubmissionVerdict {
  status: ProjectProgressStatus;
  verificationSource: ProjectVerificationSource;
  passedTests: number;
  totalTests: number;
  lastTestStatus: AttemptStatus | null;
  verifiedEvidence: ProjectTestEvidenceItem[];
  serverVerified: boolean;
  completedAt: string | null;
  submittedAt: string;
  sqlOutcome?: SqlProjectValidationOutcome;
}

/**
 * Authoritative server-side project submission validator.
 *
 * SECURITY GUARANTEES:
 * 1. Never trusts client-supplied `status`, `completed_at`, `verification_source`,
 *    `server_verified`, `teacher_feedback`, `reviewed_by`, or raw test counters.
 * 2. For SQL projects (`database-driven-lms`), executes student SQL inside an isolated ephemeral
 *    in-memory sql.js WASM DB on the server and verifies every canonical SQL check directly
 *    (`verificationSource = 'server_sql_verified'`, `serverVerified = true`).
 * 3. For Python projects, NEVER executes untrusted Python on the server (zero server RCE) and
 *    NEVER grants authoritative `completed` or `server_verified = true` based on client-reported
 *    browser test results! Python submissions always transition strictly to `status = 'submitted'`,
 *    `verificationSource = 'client_reported'`, `serverVerified = false`, `completedAt = null`,
 *    and require explicit teacher review (`verificationSource = 'teacher_approved'`) to become
 *    `completed`.
 * 4. `hybrid` and `teacher_review` projects ALWAYS transition strictly to `'submitted'` — students
 *    can NEVER self-approve or mark them `'completed'`.
 */
export async function validateProjectSubmissionOnServer(
  project: ProjectDefinition,
  input: {
    submitted_code: string;
    student_notes?: string | null;
    test_evidence?: ProjectTestEvidenceItem[];
  },
): Promise<ServerProjectSubmissionVerdict> {
  const nowIso = new Date().toISOString();
  const submittedCode = input.submitted_code;

  if (
    project.validationMode !== 'auto_tests' &&
    (!input.student_notes || input.student_notes.trim().length < 20)
  ) {
    throw new HttpError(
      400,
      'STUDENT_NOTES_REQUIRED',
      'Müəllim yoxlaması tələb edən layihələr üçün ən azı 20 simvolluq izah yazılmalıdır.',
    );
  }

  // Case 1: SQL project (authoritative server-side isolated sql.js re-execution)
  if (project.editorLanguage === 'sql' && project.sqlChecks && project.sqlChecks.length > 0) {
    assertSafeServerSql(submittedCode);
    const SQL = await getServerSqlJs();
    const sqlOutcome = validateSqlProject(SQL, submittedCode, project.sqlChecks, {
      maxQueryChars: 20_000,
      maxStatements: 30,
      maxRows: 500,
      maxOutputChars: 150_000,
    });

    if (sqlOutcome.status !== 'passed') {
      const failedLabels = sqlOutcome.checkResults
        .filter((c) => !c.passed)
        .map((c) => `${c.label}${c.error ? ` (${c.error})` : ''}`);
      throw new HttpError(
        400,
        'SQL_PROJECT_VALIDATION_FAILED',
        sqlOutcome.error
          ? `Server SQL yoxlaması uğursuz oldu: ${sqlOutcome.error}`
          : `SQL layihəsi server yoxlamasından keçmədi: ${failedLabels.join('; ')}`,
      );
    }

    const evidence: ProjectTestEvidenceItem[] = sqlOutcome.checkResults.map((c) => ({
      label: c.label,
      passed: c.passed,
      error: c.error,
    }));

    const isAutoOnly = project.validationMode === 'auto_tests';
    return {
      status: isAutoOnly ? 'completed' : 'submitted',
      verificationSource: 'server_sql_verified',
      passedTests: evidence.length,
      totalTests: project.sqlChecks.length,
      lastTestStatus: 'passed',
      verifiedEvidence: evidence,
      serverVerified: true,
      completedAt: isAutoOnly ? nowIso : null,
      submittedAt: nowIso,
      sqlOutcome,
    };
  }

  // Case 2: Python project (deterministic static structural + non-stub + canonical evidence check)
  const cleanSubmitted = stripPythonCommentsAndDocstrings(submittedCode);
  const starterFingerprint = normalizeCodeFingerprint(project.starterCode);
  const submittedFingerprint = normalizeCodeFingerprint(submittedCode);

  if (submittedFingerprint.length < 20) {
    throw new HttpError(
      400,
      'PROJECT_CODE_TOO_SHORT',
      'Təslim edilən Python kodu tamamlanmış real həll deyil (çox qısadır).',
    );
  }

  if (submittedFingerprint === starterFingerprint) {
    throw new HttpError(
      400,
      'STARTER_CODE_UNCHANGED',
      'Başlanğıc şablon kodu dəyişdirmədən layihəni təslim edə bilməzsiniz.',
    );
  }

  if (/\braise\s+NotImplementedError\b/.test(cleanSubmitted)) {
    throw new HttpError(
      400,
      'UNFINISHED_STUB_DETECTED',
      'Kodunuzda hələ tamamlanmamış `raise NotImplementedError` hissələri qalıb.',
    );
  }

  const required = extractRequiredPythonSymbols(project.starterCode);
  // For pure teacher_review Capstone (#24), students may choose their own domain classes/functions
  if (project.validationMode !== 'teacher_review') {
    for (const clsName of required.classes) {
      const clsRe = new RegExp(`^[ \\t]*class\\s+${clsName}\\b`, 'm');
      if (!clsRe.test(cleanSubmitted)) {
        throw new HttpError(
          400,
          'MISSING_REQUIRED_CLASS',
          `Tələb olunan \`class ${clsName}\` tərifi kodunuzda tapılmadı.`,
        );
      }
    }
    for (const fnName of required.functions) {
      const fnRe = new RegExp(`^[ \\t]*def\\s+${fnName}\\s*\\(`, 'm');
      if (!fnRe.test(cleanSubmitted)) {
        throw new HttpError(
          400,
          'MISSING_REQUIRED_FUNCTION',
          `Tələb olunan \`def ${fnName}(...)\` funksiyası kodunuzda tapılmadı.`,
        );
      }
      if (hasOnlyPassOrEllipsisBody(cleanSubmitted, fnName)) {
        throw new HttpError(
          400,
          'EMPTY_FUNCTION_BODY',
          `\`${fnName}\` funksiyasının gövdəsi hələ boşdur (pass / ...).`,
        );
      }
    }
  }

  const canonicalTests = project.pythonTestCases ?? [];
  const rawEvidence = input.test_evidence ?? [];

  // Reconcile canonical test labels 1:1 (never trust arbitrary or missing labels)
  let verifiedEvidence: ProjectTestEvidenceItem[] = [];
  let passedCount = 0;
  const totalCount = canonicalTests.length;

  if (totalCount > 0) {
    const evidenceByLabel = new Map<string, ProjectTestEvidenceItem>();
    for (const ev of rawEvidence) {
      if (!evidenceByLabel.has(ev.label)) {
        evidenceByLabel.set(ev.label, {
          label: ev.label,
          passed: Boolean(ev.passed),
          error: ev.error ?? null,
        });
      }
    }

    verifiedEvidence = canonicalTests.map((tc) => {
      const matched = evidenceByLabel.get(tc.label);
      return matched ?? { label: tc.label, passed: false, error: 'Test nəticəsi təqdim edilməyib.' };
    });
    passedCount = verifiedEvidence.filter((e) => e.passed).length;

    if (project.validationMode === 'auto_tests' && passedCount < totalCount) {
      throw new HttpError(
        400,
        'PROJECT_TESTS_INCOMPLETE',
        `Layihəni tamamlamaq üçün bütün avtomatik testlər (${totalCount}/${totalCount}) keçməlidir (hazırda: ${passedCount}/${totalCount}).`,
      );
    }
  }

  const allTestsPassed = totalCount > 0 && passedCount === totalCount;
  const lastTestStatus: AttemptStatus | null =
    totalCount === 0 ? null : allTestsPassed ? 'passed' : 'failed';

  // SECURITY: Because untrusted student Python is never executed on the server (zero RCE),
  // browser-reported test evidence is UNTRUSTED and can NEVER grant authoritative `completed`
  // status or `serverVerified = true`. Every Python project submission transitions strictly
  // to `'submitted'` with `verificationSource = 'client_reported'` for teacher review.
  return {
    status: 'submitted',
    verificationSource: 'client_reported',
    passedTests: passedCount,
    totalTests: totalCount,
    lastTestStatus,
    verifiedEvidence,
    serverVerified: false,
    completedAt: null,
    submittedAt: nowIso,
  };
}
