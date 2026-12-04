import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { HttpError } from '@server/lib/http';
import { getServerSqlJs, gradeSqlExerciseOnServer } from '@server/lib/phase2Validator';
import { SupabaseRepository } from '@server/lib/supabaseRepository';

function jsonResponse(body: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...extraHeaders,
    },
  });
}

describe('Phase 2 Stage 6 — Pre-Migration Resilience, Server SQLite WASM Concurrency & Production Release Gates', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('degrades gracefully on reads and throws 503 MIGRATION_0011_REQUIRED on writes when Migration 0011 tables do not yet exist in Supabase', async () => {
    const missingPhase2Tables = new Set([
      'student_code_drafts',
      'sql_exercise_attempts',
      'student_project_progress',
    ]);

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const urlStr = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      const url = new URL(urlStr);

      for (const tbl of missingPhase2Tables) {
        if (url.pathname.endsWith(`/rest/v1/${tbl}`)) {
          return jsonResponse(
            {
              code: 'PGRST205',
              details: null,
              hint: null,
              message: `Could not find the table 'public.${tbl}' in the schema cache`,
            },
            404,
          );
        }
      }

      if (url.pathname.endsWith('/rest/v1/rpc/get_admin_dashboard_stats')) {
        return jsonResponse({
          total_registered_users: 4,
          pending_applications: 1,
          approved_applications: 3,
          rejected_applications: 0,
          active_students: 3,
          suspended_accounts: 0,
          active_enrollments: 2,
          published_courses: 2,
          total_courses: 2,
          total_modules: 10,
          published_lessons: 36,
          total_lessons: 36,
          completed_lessons: 12,
        });
      }

      if (url.pathname.endsWith('/rest/v1/enrollments')) return jsonResponse([]);
      if (url.pathname.endsWith('/rest/v1/quiz_attempts')) return jsonResponse([]);
      if (url.pathname.endsWith('/rest/v1/exercise_attempts')) return jsonResponse([]);
      if (url.pathname.endsWith('/rest/v1/audit_logs')) return jsonResponse([]);
      if (url.pathname.endsWith('/rest/v1/courses')) return jsonResponse([], 200, { 'content-range': '0-0/0' });
      if (url.pathname.endsWith('/rest/v1/profiles')) return jsonResponse([]);
      if (url.pathname.endsWith('/rest/v1/applications')) return jsonResponse([]);

      return jsonResponse([]);
    });

    const repo = new SupabaseRepository({
      supabaseUrl: 'https://stage6mock1234567890.supabase.co',
      serviceRoleKey: 'sb_secret_stage6_mock_service_key_123456',
      anonKey: 'sb_publishable_stage6_mock_anon_key_123456',
      appUrl: 'https://kodera.academy',
    });

    const studentId = '90000000-0000-4000-8000-000000000002';

    // 1. All Phase 2 reads & existing dashboards MUST degrade cleanly (zero crashes before Migration 0011)
    expect(await repo.listStudentCodeDrafts(studentId)).toEqual([]);
    expect(await repo.getStudentSqlExercisesSummary(studentId)).toEqual({
      solved_exercise_ids: [],
      total_exercises: 12,
      recent_attempts: [],
    });
    expect(await repo.listStudentProjects(studentId)).toEqual([]);
    expect(await repo.getStudentProject(studentId, 'calculator')).toBeNull();
    expect(await repo.listAdminProjectSubmissions({ status: 'submitted' })).toEqual([]);

    const overview = await repo.getStudentProgressOverview(studentId);
    expect(overview.stats.saved_drafts_count).toBe(0);
    expect(overview.stats.sql_exercises_solved).toBe(0);
    expect(overview.stats.projects_completed).toBe(0);
    expect(overview.last_opened_project).toBeNull();

    const adminStats = await repo.getAdminStats();
    expect(adminStats.pending_project_reviews).toBe(0);
    expect(adminStats.published_courses).toBe(2);

    // 2. All Stage 5 writes MUST fail explicitly with HTTP 503 MIGRATION_0011_REQUIRED
    const assertMigration503 = async (fn: () => Promise<unknown>) => {
      try {
        await fn();
        expect.fail('Expected HttpError 503 MIGRATION_0011_REQUIRED');
      } catch (err) {
        expect(err).toBeInstanceOf(HttpError);
        const httpErr = err as HttpError;
        expect(httpErr.status).toBe(503);
        expect(httpErr.code).toBe('MIGRATION_0011_REQUIRED');
      }
    };

    await assertMigration503(() =>
      repo.upsertStudentCodeDraft(studentId, {
        scope_type: 'python_sandbox',
        scope_key: 'default',
        language: 'python',
        code: 'print("hello")',
        stdin_text: null,
        dataset_id: null,
      }),
    );

    await assertMigration503(() =>
      repo.submitSqlExerciseAttempt(studentId, 'where-filter', {
        submitted_sql: "SELECT full_name, gpa FROM students_demo WHERE city = 'Bakı' AND gpa >= 85;",
      }),
    );

    await assertMigration503(() =>
      repo.saveStudentProjectDraft(studentId, 'calculator', {
        saved_code: 'print(1)',
        repo_url: null,
        student_notes: null,
        checked_steps: [0],
      }),
    );

    await assertMigration503(() =>
      repo.submitStudentProject(studentId, 'calculator', {
        submitted_code:
          'def calculate(a, b, operator):\n    return a + b\ndef format_calculation(a, b, operator):\n    return str(calculate(a, b, operator))',
        repo_url: null,
        student_notes: null,
        test_evidence: [
          { label: 'Əsas 5 əməliyyat (+, -, *, /, **)', passed: true },
          { label: 'Sıfıra bölmə ZeroDivisionError qaldırır', passed: true },
          { label: 'Naməlum operator ValueError qaldırır', passed: true },
          { label: 'format_calculation oxunaqlı mətn qaytarır', passed: true },
        ],
      }),
    );

    await assertMigration503(() =>
      repo.reviewStudentProjectSubmission(
        '90000000-0000-4000-8000-000000000099',
        { decision: 'completed', teacher_feedback: 'Təsdiqləndi — yaxşı yazılıb.' },
        {
          actorId: '90000000-0000-4000-8000-000000000001',
          actorRole: 'admin',
          ipAddress: '127.0.0.1',
          userAgent: 'vitest',
        },
      ),
    );
  });

  it('loads server-side sql.js 1.17.0 WASM cleanly and grades concurrent SQL submissions with zero cross-contamination', async () => {
    const SQL = await getServerSqlJs();
    expect(SQL).toBeTruthy();

    const startedAt = Date.now();
    const batch = await Promise.all([
      gradeSqlExerciseOnServer(
        'where-filter',
        "SELECT full_name, gpa FROM students_demo WHERE city = 'Bakı' AND gpa >= 85;",
      ),
      gradeSqlExerciseOnServer('where-filter', 'SELECT full_name, gpa FROM students_demo;'),
      gradeSqlExerciseOnServer(
        'insert-student',
        "INSERT INTO students_demo (full_name, city, age, gpa, enrolled_year, is_scholarship) VALUES ('Mədinə Sadıqova', 'Bakı', 21, 92.5, 2025, 1);",
      ),
      gradeSqlExerciseOnServer(
        'delete-loan',
        'DELETE FROM loans WHERE returned_date IS NOT NULL;',
      ),
      gradeSqlExerciseOnServer(
        'where-filter',
        "SELECT full_name, gpa FROM students_demo WHERE city = 'Bakı' AND gpa >= 85;",
      ),
    ]);
    const elapsedMs = Date.now() - startedAt;

    expect(batch[0]!.outcome.status).toBe('passed');
    expect(batch[1]!.outcome.status).toBe('failed');
    expect(batch[2]!.outcome.status).toBe('passed');
    expect(batch[3]!.outcome.status).toBe('passed');
    // Confirm the concurrent INSERT in batch[2] NEVER leaked into batch[4]'s isolated DB
    expect(batch[4]!.outcome.status).toBe('passed');
    expect(elapsedMs).toBeLessThan(5_000);
  });

  it('verifies vercel.json WASM bundling, immutable asset caching, no-store API headers, and security:check gate', () => {
    const vercelConfig = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), 'vercel.json'), 'utf8'),
    ) as {
      functions?: Record<string, { includeFiles?: string; maxDuration?: number }>;
      rewrites?: Array<{ source: string; destination: string }>;
      headers?: Array<{ source: string; headers: Array<{ key: string; value: string }> }>;
    };

    expect(vercelConfig.functions?.['api/student.ts']?.includeFiles).toContain(
      'node_modules/sql.js/dist/sql-wasm.wasm',
    );
    const spaFallback = vercelConfig.rewrites?.find((r) => r.destination === '/index.html');
    expect(spaFallback?.source).toContain('pyodide/');
    expect(spaFallback?.source).toContain('sql/');

    const wasmHeaders = vercelConfig.headers?.find((h) => h.source === '/(pyodide|sql)/(.*)');
    expect(wasmHeaders?.headers.some((h) => h.key === 'Cache-Control' && h.value.includes('immutable'))).toBe(
      true,
    );

    const apiHeaders = vercelConfig.headers?.find(
      (h) => h.source === '/api/(auth|student|admin)/(.*)',
    );
    expect(apiHeaders?.headers.some((h) => h.key === 'Cache-Control' && h.value === 'no-store')).toBe(
      true,
    );

    // Execute static security check script end-to-end
    const out = execFileSync(process.execPath, [path.resolve(process.cwd(), 'scripts/security-check.mjs')], {
      encoding: 'utf8',
    });
    expect(out).toContain('Kodera Security Check PASSED');
  });
});
