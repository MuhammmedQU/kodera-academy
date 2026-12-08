import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import initSqlJs, { type SqlJsStatic } from 'sql.js';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import type { AuthSessionUser, PublicExercise } from '@shared/types/domain';
import * as AuthContextModule from '@/app/AuthContext';
import { SqlPlaygroundPanel, type SqlPlaygroundExecutor } from '@/features/lab/SqlPlaygroundPanel';
import { ExerciseBlock } from '@/features/lessons/ExerciseBlock';
import {
  getSqlDatasetById,
  SQL_DATASETS,
  SQLITE_VS_POSTGRESQL_GUIDE,
} from '@/features/sql-runner/sqlDatasets';
import {
  checkBlockedSqlSyntax,
  createSeededDatabase,
  DEFAULT_SQL_TIMEOUT_MS,
  executeSqlStatements,
  inspectDatabaseSchema,
  MAX_SQL_ROWS_PER_STATEMENT,
  MAX_SQL_STATEMENTS,
  splitSqlStatements,
  validateSqlExercise,
} from '@/features/sql-runner/sqlEngine';
import { explainSqlError } from '@/features/sql-runner/sqlErrorExplainer';
import { getSqlExerciseById, SQL_PRACTICE_EXERCISES } from '@/features/sql-runner/sqlExercises';
import { SqlWorkerRunner, type SqlWorkerLike } from '@/features/sql-runner/sqlRunner';
import type { SqlWorkerOutboundMessage, SqlWorkerRequest } from '@/features/sql-runner/sql.worker';

let SQL: SqlJsStatic;

beforeAll(async () => {
  const wasmPath = path.resolve(process.cwd(), 'node_modules/sql.js/dist/sql-wasm.wasm');
  const wasmBinary = fs.readFileSync(wasmPath);
  const factory =
    typeof initSqlJs === 'function'
      ? initSqlJs
      : (initSqlJs as unknown as { default: typeof initSqlJs }).default;
  SQL = await factory({ wasmBinary: wasmBinary.buffer.slice(wasmBinary.byteOffset, wasmBinary.byteOffset + wasmBinary.byteLength) });
});

afterEach(() => {
  vi.restoreAllMocks();
});

class MockSqlWorker implements SqlWorkerLike {
  private listeners = new Map<
    string,
    Set<(ev: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => void>
  >();
  public terminated = false;
  public posted: SqlWorkerRequest[] = [];

  addEventListener(
    type: 'message' | 'error',
    listener: (ev: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => void,
  ) {
    const set = this.listeners.get(type) ?? new Set();
    set.add(listener);
    this.listeners.set(type, set);
  }

  removeEventListener(
    type: 'message' | 'error',
    listener: (ev: MessageEvent<SqlWorkerOutboundMessage> | ErrorEvent) => void,
  ) {
    this.listeners.get(type)?.delete(listener);
  }

  emitMessage(data: SqlWorkerOutboundMessage) {
    const ev = { data } as MessageEvent<SqlWorkerOutboundMessage>;
    for (const fn of this.listeners.get('message') ?? []) fn(ev);
  }

  postMessage(msg: SqlWorkerRequest) {
    this.posted.push(msg);
  }

  terminate() {
    this.terminated = true;
  }
}

const ACTIVE_STUDENT_USER: AuthSessionUser = {
  profile: {
    id: 'stu-sql-1',
    email: 'student@kodera.local',
    full_name: 'Aysel Məmmədova',
    phone: '+994702045610',
    learning_goals: 'SQL öyrənmək',
    avatar_url: null,
    preferred_locale: 'az',
    account_status: 'active',
    archived_at: null,
    created_at: '2026-11-23T12:00:00.000Z',
    updated_at: '2026-11-23T12:00:00.000Z',
  },
  roles: ['student'],
  isAdmin: false,
  isActiveStudent: true,
  application: {
    id: 'app-sql-1',
    user_id: 'stu-sql-1',
    reference_code: 'KDR-2026-SQL001',
    status: 'approved',
    submitted_at: '2026-11-23T12:00:00.000Z',
    reviewed_by: 'admin-1',
    reviewed_at: '2026-11-23T12:05:00.000Z',
    rejection_reason: null,
    created_at: '2026-11-23T12:00:00.000Z',
    updated_at: '2026-11-23T12:05:00.000Z',
  },
};

const ADMIN_USER: AuthSessionUser = {
  ...ACTIVE_STUDENT_USER,
  profile: { ...ACTIVE_STUDENT_USER.profile, id: 'admin-sql-1', email: 'koderaaz@gmail.com' },
  roles: ['admin'],
  isAdmin: true,
  isActiveStudent: false,
  application: null,
};

describe('Phase 2 Stage 3 — Isolated Browser SQL Playground (sql.js 1.17.0)', () => {
  describe('Strict Isolation, Fictional Datasets & Static Security Guarantees', () => {
    it('contains zero references to Supabase client, backend APIs, or production credentials inside src/features/sql-runner/', () => {
      const sqlRunnerDir = path.resolve(process.cwd(), 'src/features/sql-runner');
      const files = fs.readdirSync(sqlRunnerDir).filter((f) => f.endsWith('.ts'));
      expect(files.length).toBeGreaterThanOrEqual(5);

      for (const file of files) {
        const content = fs.readFileSync(path.join(sqlRunnerDir, file), 'utf8');
        expect(content, `${file} must never import @supabase/supabase-js`).not.toContain(
          '@supabase/supabase-js',
        );
        expect(content, `${file} must never import apiClient`).not.toContain('apiClient');
        expect(content, `${file} must never reference SUPABASE_SERVICE_ROLE_KEY`).not.toContain(
          'SUPABASE_SERVICE_ROLE_KEY',
        );
      }
    });

    it('seeds all 4 fictional educational datasets cleanly and contains ZERO production Kodera table names', () => {
      const forbiddenProdTables = new Set([
        'profiles',
        'user_roles',
        'student_applications',
        'audit_logs',
        'platform_settings',
        'quiz_attempts',
        'exercise_attempts',
      ]);

      expect(SQL_DATASETS).toHaveLength(4);
      for (const ds of SQL_DATASETS) {
        const db = createSeededDatabase(SQL, ds);
        try {
          const schema = inspectDatabaseSchema(db);
          expect(schema.length).toBeGreaterThanOrEqual(2);
          for (const tbl of schema) {
            expect(forbiddenProdTables.has(tbl.name)).toBe(false);
            expect(tbl.rowCount).toBeGreaterThan(0);
            expect(tbl.columns.length).toBeGreaterThan(0);
          }

          // Default query runs cleanly with rows
          const defaultResults = executeSqlStatements(db, ds.defaultQuery);
          expect(defaultResults.length).toBeGreaterThan(0);
          expect(defaultResults[0]!.rows.length).toBeGreaterThan(0);

          // Every quick sample query runs cleanly
          for (const sample of ds.quickSamples) {
            const sampleRes = executeSqlStatements(db, sample.sql);
            expect(sampleRes.length).toBeGreaterThan(0);
          }
        } finally {
          db.close();
        }
      }
    });

    it('blocks dangerous SQLite host/sandbox directives while allowing normal strings containing those words', () => {
      expect(checkBlockedSqlSyntax("ATTACH DATABASE 'evil.db' AS e")).toBeTruthy();
      expect(checkBlockedSqlSyntax('DETACH DATABASE main')).toBeTruthy();
      expect(checkBlockedSqlSyntax("SELECT load_extension('mod')")).toBeTruthy();
      expect(checkBlockedSqlSyntax("VACUUM INTO '/tmp/x.db'")).toBeTruthy();
      expect(checkBlockedSqlSyntax('PRAGMA writable_schema = ON')).toBeTruthy();

      // String literal must NOT trigger false positive
      expect(checkBlockedSqlSyntax("SELECT 'attach database' AS note")).toBeNull();
    });

    it('splits multi-statement SQL accurately while ignoring semicolons inside quotes and comments', () => {
      const script = `
        -- comment with ; semicolon
        SELECT 'a;b' AS txt;
        /* block ; comment */
        SELECT "col;name" FROM students_demo;
        ;
      `;
      const parts = splitSqlStatements(script);
      expect(parts).toHaveLength(2);
      expect(parts[0]).toContain("'a;b'");
      expect(parts[1]).toContain('"col;name"');
    });

    it('enforces statement limit (10), query size limit (20,000), row limit (500), and output size limit', () => {
      const db = createSeededDatabase(SQL, getSqlDatasetById('academy_demo'));
      try {
        // Statement limit > 10 rejected
        const elevenStatements = Array.from({ length: MAX_SQL_STATEMENTS + 1 }, () => 'SELECT 1').join('; ');
        expect(() => executeSqlStatements(db, elevenStatements)).toThrow(/maksimum 10/i);

        // Oversized query rejected
        const giantSql = `SELECT '${'a'.repeat(20_050)}'`;
        expect(() => executeSqlStatements(db, giantSql)).toThrow(/maksimum ölçü limitini/i);

        // Row limit strictly caps at 500 and marks rowLimitReached = true
        const manyRowsSql =
          'WITH RECURSIVE seq(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < 700) SELECT n FROM seq;';
        const rowRes = executeSqlStatements(db, manyRowsSql);
        expect(rowRes[0]!.rowCount).toBe(MAX_SQL_ROWS_PER_STATEMENT);
        expect(rowRes[0]!.rowLimitReached).toBe(true);

        // Output char limit strictly truncates massive text outputs
        const bigOutputSql =
          "WITH RECURSIVE seq(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < 300) SELECT printf('%01500d', n) AS payload FROM seq;";
        const outRes = executeSqlStatements(db, bigOutputSql, { maxOutputChars: 10_000 });
        expect(outRes[0]!.outputTruncated).toBe(true);
        expect(outRes[0]!.rowCount).toBeLessThan(300);
      } finally {
        db.close();
      }
    });

    it('supports full DML mutations (INSERT/UPDATE/DELETE) and restores exact initial state on safe database reset', () => {
      const dataset = getSqlDatasetById('academy_demo');
      const db = createSeededDatabase(SQL, dataset);
      try {
        const before = inspectDatabaseSchema(db).find((t) => t.name === 'students_demo');
        expect(before?.rowCount).toBe(8);

        const ins = executeSqlStatements(
          db,
          "INSERT INTO students_demo (full_name, city, age, gpa, enrolled_year, is_scholarship) VALUES ('Test Tələbə', 'Bakı', 20, 90, 2025, 1);",
        );
        expect(ins[0]!.rowsAffected).toBe(1);

        const afterInsert = inspectDatabaseSchema(db).find((t) => t.name === 'students_demo');
        expect(afterInsert?.rowCount).toBe(9);

        const del = executeSqlStatements(db, 'DELETE FROM students_demo;');
        expect(del[0]!.rowsAffected).toBe(9);
        expect(inspectDatabaseSchema(db).find((t) => t.name === 'students_demo')?.rowCount).toBe(0);
      } finally {
        db.close();
      }

      // Safe reset rebuilds clean seeded database immediately
      const resetDb = createSeededDatabase(SQL, dataset);
      try {
        expect(inspectDatabaseSchema(resetDb).find((t) => t.name === 'students_demo')?.rowCount).toBe(8);
      } finally {
        resetDb.close();
      }
    });
  });

  describe('All 12 Beginner & Intermediate SQL Exercises — Deterministic Validation', () => {
    const referenceSolutions: Record<string, string> = {
      'select-basic': 'SELECT full_name, city, gpa FROM students_demo;',
      'where-filter': "SELECT full_name, gpa FROM students_demo WHERE city = 'Bakı' AND gpa >= 85;",
      'order-by-limit': 'SELECT name, price FROM products ORDER BY price DESC LIMIT 4;',
      'insert-student':
        "INSERT INTO students_demo (full_name, city, age, gpa, enrolled_year, is_scholarship) VALUES ('Mədinə Sadıqova', 'Bakı', 21, 92.5, 2025, 1);",
      'update-price': "UPDATE products SET price = price + 10 WHERE category = 'Aksesuar';",
      'delete-loan': 'DELETE FROM loans WHERE returned_date IS NOT NULL;',
      'group-by-count':
        'SELECT city, COUNT(*) AS student_count, ROUND(AVG(gpa), 2) AS avg_gpa FROM students_demo GROUP BY city ORDER BY avg_gpa DESC;',
      'group-by-having':
        'SELECT d.name AS department, ROUND(AVG(e.salary), 2) AS avg_salary FROM departments d INNER JOIN employees e ON e.department_id = d.id GROUP BY d.id, d.name HAVING AVG(e.salary) > 2000 ORDER BY avg_salary DESC;',
      'inner-join-orders':
        "SELECT c.name, o.id, o.total_amount FROM orders o INNER JOIN customers c ON c.id = o.customer_id WHERE o.status = 'completed' ORDER BY o.total_amount DESC;",
      'left-join-unmatched':
        'SELECT c.name, c.city FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL ORDER BY c.name ASC;',
      'multi-table-join':
        "SELECT s.full_name, c.code, e.score FROM enrollments_demo e INNER JOIN students_demo s ON s.id = e.student_id INNER JOIN courses_demo c ON c.id = e.course_id WHERE e.status = 'completed' AND e.score >= 90 ORDER BY e.score DESC, s.full_name ASC;",
      'subquery-above-avg':
        'SELECT full_name, role, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees) ORDER BY salary DESC;',
    };

    it('passes all 12 curated SQL exercises (SELECT, WHERE, ORDER BY, GROUP BY, JOIN, INSERT, UPDATE, DELETE, SUBQUERY)', () => {
      expect(SQL_PRACTICE_EXERCISES).toHaveLength(12);
      for (const ex of SQL_PRACTICE_EXERCISES) {
        const solutionSql = referenceSolutions[ex.id];
        expect(solutionSql, `Missing test solution for ${ex.id}`).toBeTruthy();
        const ds = getSqlDatasetById(ex.datasetId);
        const outcome = validateSqlExercise(SQL, ds, ex, solutionSql!);
        expect(
          outcome.status,
          `Exercise "${ex.id}" failed: ${outcome.error ?? outcome.validation?.details.join('; ')}`,
        ).toBe('passed');
        expect(outcome.validation?.passed).toBe(true);
      }
    });

    it('rejects wrong order, missing WHERE on UPDATE, comment-spoofed clauses, and zero-row DML', () => {
      // Wrong sort order fails orderMatters=true
      const orderEx = getSqlExerciseById('order-by-limit')!;
      const wrongOrder = validateSqlExercise(
        SQL,
        getSqlDatasetById(orderEx.datasetId),
        orderEx,
        'SELECT name, price FROM products ORDER BY price ASC LIMIT 4;',
      );
      expect(wrongOrder.status).toBe('failed');
      expect(wrongOrder.validation?.passed).toBe(false);

      // UPDATE without WHERE changes other categories -> rejected!
      const updateEx = getSqlExerciseById('update-price')!;
      const missingWhereUpdate = validateSqlExercise(
        SQL,
        getSqlDatasetById(updateEx.datasetId),
        updateEx,
        'UPDATE products SET price = price + 10;',
      );
      expect(missingWhereUpdate.status).toBe('failed');
      expect(missingWhereUpdate.validation?.details.some((d) => d.includes('WHERE'))).toBe(true);

      // Comment-spoofed LEFT JOIN fails requiredClauses check
      const leftJoinEx = getSqlExerciseById('left-join-unmatched')!;
      const spoofed = validateSqlExercise(
        SQL,
        getSqlDatasetById(leftJoinEx.datasetId),
        leftJoinEx,
        "-- LEFT JOIN IS NULL\nSELECT 'Emin Tağıyev', 'Lənkəran' UNION ALL SELECT 'Zəhra Məlikova', 'Bakı';",
      );
      expect(spoofed.status).toBe('failed');
      expect(spoofed.validation?.details.some((d) => d.includes('LEFT JOIN'))).toBe(true);

      // Non-mutating DELETE fails
      const deleteEx = getSqlExerciseById('delete-loan')!;
      const noOpDelete = validateSqlExercise(
        SQL,
        getSqlDatasetById(deleteEx.datasetId),
        deleteEx,
        'DELETE FROM loans WHERE returned_date IS NOT NULL AND id = 99999;',
      );
      expect(noOpDelete.status).toBe('failed');
      expect(noOpDelete.validation?.rowsAffected).toBe(0);
    });
  });

  describe('SqlWorkerRunner — 3,000 ms Timeout, Worker Termination & Clean Recovery', () => {
    it('enforces the 3,000 ms timeout, terminates runaway SQL worker, and spawns a fresh worker on next query', async () => {
      vi.useFakeTimers();
      try {
        const workers: MockSqlWorker[] = [];
        const runner = new SqlWorkerRunner(() => {
          const w = new MockSqlWorker();
          workers.push(w);
          return w;
        });

        const slowPromise = runner.runQuery(
          'academy_demo',
          'WITH RECURSIVE c(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM c) SELECT count(*) FROM c;',
          { timeoutMs: DEFAULT_SQL_TIMEOUT_MS },
        );
        expect(workers).toHaveLength(1);
        workers[0]!.emitMessage({ type: 'ready' });

        // Advance past 3,000 ms timeout
        vi.advanceTimersByTime(3_100);
        const timeoutOutcome = await slowPromise;
        expect(timeoutOutcome.status).toBe('timeout');
        expect(timeoutOutcome.error).toContain('3.0 san');
        expect(workers[0]!.terminated).toBe(true);

        // Next run creates a clean fresh worker and succeeds
        const recoveryPromise = runner.runQuery('academy_demo', 'SELECT 1 AS ok;');
        expect(workers).toHaveLength(2);
        const req = workers[1]!.posted[0]!;
        workers[1]!.emitMessage({ type: 'ready' });
        workers[1]!.emitMessage({
          type: 'run_result',
          id: req.id,
          outcome: {
            status: 'ok',
            datasetId: 'academy_demo',
            results: [
              {
                statementIndex: 1,
                statementPreview: 'SELECT 1 AS ok',
                columns: ['ok'],
                rows: [[1]],
                rowCount: 1,
                rowsAffected: 0,
                rowLimitReached: false,
                outputTruncated: false,
              },
            ],
            schema: [],
            error: null,
            executionTimeMs: 4,
          },
        });

        const recovered = await recoveryPromise;
        expect(recovered.status).toBe('ok');
        expect(recovered.results[0]?.rows).toEqual([[1]]);
      } finally {
        vi.useRealTimers();
      }
    });

    it('terminates active query immediately when manually stopped by the student', async () => {
      const workers: MockSqlWorker[] = [];
      const runner = new SqlWorkerRunner(() => {
        const w = new MockSqlWorker();
        workers.push(w);
        return w;
      });

      const pending = runner.runQuery('academy_demo', 'SELECT 1;');
      runner.terminate();
      const outcome = await pending;
      expect(outcome.status).toBe('timeout');
      expect(outcome.cancelled).toBe(true);
      expect(workers[0]!.terminated).toBe(true);
    });
  });

  describe('Azerbaijani SQL Error Explainer & Dialect Guide', () => {
    it('explains common SQLite syntax, schema, constraint, and timeout errors in clear Azerbaijani', () => {
      expect(explainSqlError('')).toBeNull();
      expect(explainSqlError('no such table: users')?.errorType).toBe('NoSuchTable');
      expect(explainSqlError('no such column: scoree')?.errorType).toBe('NoSuchColumn');
      expect(explainSqlError('ambiguous column name: id')?.errorType).toBe('AmbiguousColumn');
      expect(explainSqlError('near "FORM": syntax error')?.errorType).toBe('SyntaxError');
      expect(explainSqlError('UNIQUE constraint failed: courses_demo.code')?.errorType).toBe('UniqueConstraint');
      expect(explainSqlError('NOT NULL constraint failed: students_demo.full_name')?.errorType).toBe('NotNullConstraint');
      expect(explainSqlError('FOREIGN KEY constraint failed')?.errorType).toBe('ForeignKeyConstraint');
      expect(explainSqlError('CHECK constraint failed: gpa >= 0')?.errorType).toBe('CheckConstraint');
      expect(explainSqlError('misuse of aggregate: AVG()')?.errorType).toBe('AggregateError');
      expect(explainSqlError('no such function: DATE_TRUNC')?.errorType).toBe('NoSuchFunction');
      expect(explainSqlError('SQL icra vaxtı limiti (3.0 san) aşıldı.')?.errorType).toBe('Timeout');

      expect(SQLITE_VS_POSTGRESQL_GUIDE.length).toBeGreaterThanOrEqual(5);
    });
  });

  describe('SqlPlaygroundPanel UI, Table Sorting, DB Reset & Role Visibility', () => {
    function createInMemorySqlExecutor(): SqlPlaygroundExecutor {
      const dbs = new Map<string, ReturnType<typeof createSeededDatabase>>();
      const getDb = (datasetId: Parameters<typeof getSqlDatasetById>[0], reset = false) => {
        if (reset && dbs.has(datasetId)) {
          dbs.get(datasetId)!.close();
          dbs.delete(datasetId);
        }
        if (!dbs.has(datasetId)) {
          dbs.set(datasetId, createSeededDatabase(SQL, getSqlDatasetById(datasetId)));
        }
        return dbs.get(datasetId)!;
      };

      return {
        initDataset: async (datasetId, options) => {
          const db = getDb(datasetId, Boolean(options?.reset));
          return { schema: inspectDatabaseSchema(db) };
        },
        runQuery: async (datasetId, sqlText, options) => {
          const db = getDb(datasetId);
          try {
            const results = executeSqlStatements(db, sqlText, options?.limits);
            return {
              status: 'ok',
              datasetId,
              results,
              schema: inspectDatabaseSchema(db),
              error: null,
              executionTimeMs: 3,
            };
          } catch (err) {
            return {
              status: 'error',
              datasetId,
              results: [],
              schema: inspectDatabaseSchema(db),
              error: err instanceof Error ? err.message : 'SQL xətası',
              executionTimeMs: 2,
            };
          }
        },
        validateExercise: async (exerciseId, datasetId, sqlText, options) => {
          const ex = getSqlExerciseById(exerciseId)!;
          return validateSqlExercise(SQL, getSqlDatasetById(datasetId), ex, sqlText, options?.limits);
        },
        stop: vi.fn(),
      };
    }

    it('renders schema browser, runs SQL, sorts result table columns, shows error explanations, resets DB, and displays WhatsApp support for students', async () => {
      const user = userEvent.setup();
      vi.spyOn(AuthContextModule, 'useOptionalAuth').mockReturnValue({
        user: ACTIVE_STUDENT_USER,
      } as ReturnType<typeof AuthContextModule.useOptionalAuth>);

      render(
        <MemoryRouter initialEntries={['/dashboard/lab?tab=sql']}>
          <SqlPlaygroundPanel executor={createInMemorySqlExecutor()} />
        </MemoryRouter>,
      );

      // Schema browser loads fictional students_demo table with 8 rows
      expect(await screen.findByTestId('schema-table-students_demo')).toBeInTheDocument();
      expect(screen.getByTestId('schema-rowcount-students_demo')).toHaveTextContent('8 sətir');

      // Run default query -> renders structured sortable result table
      await user.click(screen.getByTestId('sql-run-btn'));
      const resultTable = await screen.findByTestId('sql-result-table-1');
      expect(resultTable).toHaveTextContent('Aysel Həsənova');

      // Sort by gpa column ascending -> updates aria-sort
      const gpaSortBtn = screen.getByRole('button', { name: 'gpa' });
      await user.click(gpaSortBtn);
      expect(gpaSortBtn.closest('th')).toHaveAttribute('aria-sort', 'ascending');

      // Toggle SQLite vs PostgreSQL guide
      await user.click(screen.getByTestId('toggle-dialect-guide-btn'));
      expect(screen.getByText(/AUTOINCREMENT/i)).toBeInTheDocument();
      expect(screen.getByText(/GENERATED ALWAYS AS IDENTITY/i)).toBeInTheDocument();

      // Safe Reset Database button restores database cleanly
      await user.click(screen.getByTestId('sql-reset-db-btn'));
      expect(await screen.findByText(/ilkin vəziyyətinə qaytarıldı/i)).toBeInTheDocument();

      // Contextual WhatsApp link uses +994702045610
      const waLink = screen.getByTestId('sql-whatsapp-support-link');
      expect(waLink).toHaveAttribute(
        'href',
        expect.stringContaining('https://wa.me/994702045610?text='),
      );
    });

    it('NEVER renders WhatsApp support buttons or "SQL Playground-da aç" links for Admin accounts or on /admin/* routes', async () => {
      vi.spyOn(AuthContextModule, 'useOptionalAuth').mockReturnValue({
        user: ADMIN_USER,
      } as ReturnType<typeof AuthContextModule.useOptionalAuth>);

      const sqlExercise: PublicExercise = {
        id: 'ex-sql-admin-1',
        lesson_id: 'l-sql-1',
        locale: 'az',
        title: 'SQL Admin Preview',
        instructions: 'Test',
        programming_language: 'sql',
        starter_code: 'SELECT 1;',
        hints: [],
        execution_mode: 'static_review',
        time_limit_ms: 3000,
        max_output_chars: 5000,
        test_cases: [],
      };

      const { container } = render(
        <MemoryRouter initialEntries={['/admin/lessons/l-sql-1/editor']}>
          <SqlPlaygroundPanel executor={createInMemorySqlExecutor()} />
          <ExerciseBlock exercise={sqlExercise} canSaveAttempt={false} />
        </MemoryRouter>,
      );

      await screen.findByTestId('schema-table-students_demo');
      expect(container.querySelectorAll('a[href*="wa.me"]')).toHaveLength(0);
      expect(screen.queryByTestId(`open-in-lab-${sqlExercise.id}`)).not.toBeInTheDocument();
    });
  });
});
