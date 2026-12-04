import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage } from 'node:http';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  getRepository,
  resetRepositoryForTests,
  resolveServerSupabaseEnv,
} from '@server/lib/getRepository';
import { getClientIp, parseApiRequest, readJsonBody } from '@server/lib/http';
import { SEED_IDS } from '@server/content/initialSeed';
import { callApi, createTestSandbox, loginAdminAs, loginAs } from './testHttp';

describe('Phase 10 & Independent Audit — Extended Security & Static SQL RLS Verification', () => {
  beforeEach(() => {
    createTestSandbox();
  });

  it('safely handles SQL injection payloads in admin search endpoints without error or data leak', async () => {
    const adminToken = await loginAdminAs('koderaaz@gmail.com');
    const sqli = encodeURIComponent("' OR '1'='1'; DROP TABLE profiles; --");

    const appsRes = await callApi({
      url: `/api/admin/applications?search=${sqli}`,
      token: adminToken,
    });
    expect(appsRes.status).toBe(200);
    expect((appsRes.body as { data: unknown[] }).data).toEqual([]);

    const stuRes = await callApi({
      url: `/api/admin/students?search=${sqli}`,
      token: adminToken,
    });
    expect(stuRes.status).toBe(200);
    expect((stuRes.body as { data: unknown[] }).data).toEqual([]);
  });

  it('rejects malformed input payloads via strict Zod schemas and empty PATCHes (HTTP 400)', async () => {
    const badReg = await callApi({
      method: 'POST',
      url: '/api/auth/register',
      body: {
        full_name: 'A',
        email: 'not-an-email',
        password: '123',
      },
    });
    expect(badReg.status).toBe(400);

    const adminToken = await loginAdminAs('koderaaz@gmail.com');
    const badSettings = await callApi({
      method: 'PUT',
      url: '/api/admin/settings',
      token: adminToken,
      body: {
        academy_name: 'Kodera',
        academy_tagline: 'Tagline',
        whatsapp_phone: '12',
        whatsapp_button_enabled: true,
        whatsapp_button_label: 'WhatsApp',
        whatsapp_message_template: 'Salam {{full_name}}',
        registration_enabled: true,
        default_public_modules_count: 2,
      },
    });
    expect(badSettings.status).toBe(400);

    // Empty PATCH must be rejected (prevents PostgREST empty update errors)
    const emptyPatch = await callApi({
      method: 'PATCH',
      url: `/api/admin/courses/${SEED_IDS.COURSE_PYTHON}`,
      token: adminToken,
      body: {},
    });
    expect(emptyPatch.status).toBe(400);
  });

  it('blocks admin self-suspension, admin-on-admin suspension, and PENDING approval bypass', async () => {
    const adminToken = await loginAdminAs('koderaaz@gmail.com');
    const adminMe = await callApi({ url: '/api/auth/me', token: adminToken });
    const adminId = (adminMe.body as { data: { profile: { id: string } } }).data.profile.id;

    // Cannot suspend self
    const selfSuspend = await callApi({
      method: 'PATCH',
      url: `/api/admin/students/${adminId}/status`,
      token: adminToken,
      body: { account_status: 'suspended' },
    });
    expect(selfSuspend.status).toBe(403);

    // Cannot bypass application approval by directly setting PENDING student to active
    const pendingToken = await loginAs('pending@kodera.local');
    const pendingMe = await callApi({ url: '/api/auth/me', token: pendingToken });
    const pendingId = (pendingMe.body as { data: { profile: { id: string } } }).data.profile.id;

    const bypassRes = await callApi({
      method: 'PATCH',
      url: `/api/admin/students/${pendingId}/status`,
      token: adminToken,
      body: { account_status: 'active' },
    });
    expect(bypassRes.status).toBe(400);

    // PENDING student cannot mutate own profile before approval
    const pendingProfileEdit = await callApi({
      method: 'PATCH',
      url: '/api/student/profile',
      token: pendingToken,
      body: { full_name: 'Hacked Pending Name' },
    });
    expect(pendingProfileEdit.status).toBe(403);
  });

  it('revokes sandbox session on POST /api/auth/logout and rejects non-UUID route params cleanly', async () => {
    const studentToken = await loginAs('student@kodera.local');
    const logoutRes = await callApi({
      method: 'POST',
      url: '/api/auth/logout',
      token: studentToken,
    });
    expect(logoutRes.status).toBe(200);

    const afterLogout = await callApi({ url: '/api/auth/me', token: studentToken });
    expect(afterLogout.status).toBe(401);

    // Non-UUID lesson ID is cleanly rejected at route matcher level (404, never reaches Postgres)
    const freshToken = await loginAs('student@kodera.local');
    const badUuid = await callApi({
      method: 'PUT',
      url: '/api/student/lessons/not-a-valid-uuid/progress',
      token: freshToken,
      body: { status: 'completed' },
    });
    expect(badUuid.status).toBe(404);
  });

  it('reconstructs Vercel rewritten __route URLs, sanitizes invalid X-Forwarded-For IPs, and rejects bad JSON bodies with 400', async () => {
    const mockReq = {
      method: 'GET',
      url: '/api/public?__route=courses/python-esaslari/lessons/proqramlasdirma-nedir&foo=bar',
      headers: {
        'x-forwarded-for': 'not-an-ip-spoof-' + 'x'.repeat(250),
        'user-agent': 'AuditTest/1.0',
      },
      socket: { remoteAddress: '10.0.0.5' },
    } as unknown as IncomingMessage;

    const parsed = await parseApiRequest(mockReq);
    expect(parsed.pathname).toBe(
      '/api/public/courses/python-esaslari/lessons/proqramlasdirma-nedir',
    );
    expect(parsed.query.get('__route')).toBeNull();
    expect(parsed.query.get('foo')).toBe('bar');
    // Invalid oversized X-Forwarded-For falls back cleanly to socket IP
    expect(parsed.ip).toBe('10.0.0.5');

    const trustedReq = {
      headers: { 'x-vercel-forwarded-for': '203.0.113.42, 10.0.0.1' },
      socket: { remoteAddress: '127.0.0.1' },
    } as unknown as IncomingMessage;
    expect(getClientIp(trustedReq)).toBe('203.0.113.42');

    // Invalid pre-parsed JSON string throws HttpError 400 (NOT 500)
    await expect(
      readJsonBody({ body: '{invalid json' } as unknown as IncomingMessage),
    ).rejects.toMatchObject({ status: 400, code: 'INVALID_JSON' });

    // Throwing lazy req.body getter (Vercel Node runtime) throws HttpError 400 (NOT 500)
    const throwingReq = {} as IncomingMessage;
    Object.defineProperty(throwingReq, 'body', {
      get() {
        throw new SyntaxError('Invalid JSON');
      },
    });
    await expect(readJsonBody(throwingReq)).rejects.toMatchObject({
      status: 400,
      code: 'INVALID_JSON',
    });
  });

  it('strictly refuses LocalSandboxRepository when NODE_ENV === "production" or VERCEL === "1"', async () => {
    const origNodeEnv = process.env.NODE_ENV;
    const origVercel = process.env.VERCEL;
    const origSandbox = process.env.KODERA_LOCAL_SANDBOX;
    const origUrl = process.env.SUPABASE_URL;
    try {
      process.env.NODE_ENV = 'production';
      process.env.KODERA_LOCAL_SANDBOX = 'true';
      process.env.SUPABASE_URL = '';
      resetRepositoryForTests(null);

      await expect(getRepository()).rejects.toThrow(/SERVER_MISCONFIGURED|konfiqurasiyası/i);

      process.env.NODE_ENV = 'development';
      process.env.VERCEL = '1';
      resetRepositoryForTests(null);

      await expect(getRepository()).rejects.toThrow(/SERVER_MISCONFIGURED|konfiqurasiyası/i);
    } finally {
      process.env.NODE_ENV = origNodeEnv;
      process.env.VERCEL = origVercel;
      process.env.KODERA_LOCAL_SANDBOX = origSandbox;
      process.env.SUPABASE_URL = origUrl;
      resetRepositoryForTests(null);
    }
  });

  it('automatically invalidates cachedRepo when .env.local variables switch from sandbox fallback to Supabase', async () => {
    const saved = {
      NODE_ENV: process.env.NODE_ENV,
      VERCEL: process.env.VERCEL,
      KODERA_LOCAL_SANDBOX: process.env.KODERA_LOCAL_SANDBOX,
      SUPABASE_URL: process.env.SUPABASE_URL,
      VITE_SUPABASE_URL: process.env.VITE_SUPABASE_URL,
      SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY,
      VITE_SUPABASE_ANON_KEY: process.env.VITE_SUPABASE_ANON_KEY,
      SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    };

    try {
      resetRepositoryForTests(null);
      process.env.NODE_ENV = 'development';
      delete process.env.VERCEL;
      process.env.KODERA_LOCAL_SANDBOX = '';
      process.env.SUPABASE_URL = '';
      process.env.VITE_SUPABASE_URL = '';
      process.env.SUPABASE_ANON_KEY = '';
      process.env.VITE_SUPABASE_ANON_KEY = '';
      process.env.SUPABASE_SERVICE_ROLE_KEY = '';

      // 1. Without Supabase keys in dev mode, falls back to LocalSandboxRepository (has loginSandbox)
      const firstRepo = await getRepository();
      expect(typeof firstRepo.loginSandbox).toBe('function');

      // 2. When .env.local populates real-shaped Supabase keys WITHOUT calling resetRepositoryForTests,
      // getRepository() must detect the fingerprint change and switch to SupabaseRepository (no loginSandbox)
      process.env.KODERA_LOCAL_SANDBOX = 'false';
      process.env.SUPABASE_URL = 'https://testref1234567890.supabase.co';
      process.env.SUPABASE_ANON_KEY = 'unit_test_anon_key_valid_value_6789012345';
      process.env.SUPABASE_SERVICE_ROLE_KEY = 'unit_test_srv_key_valid_value_1234567890';

      const switchedRepo = await getRepository();
      expect(switchedRepo).not.toBe(firstRepo);
      expect(switchedRepo.loginSandbox).toBeUndefined();
    } finally {
      for (const [k, v] of Object.entries(saved)) {
        if (v === undefined) delete process.env[k];
        else process.env[k] = v;
      }
      resetRepositoryForTests(null);
    }
  });

  it('verifies all 11 sequential SQL migrations, RLS policies, and audit hardening rules exist', () => {
    const migDir = path.resolve(process.cwd(), 'supabase/migrations');
    const files = fs.readdirSync(migDir).filter((f) => f.endsWith('.sql')).sort();
    expect(files).toEqual([
      '20261123000001_extensions_enums_locales.sql',
      '20261123000002_identity_roles_applications.sql',
      '20261123000003_courses_modules_lessons_content.sql',
      '20261123000004_enrollments_progress_attempts.sql',
      '20261123000005_settings_audit_ratelimit.sql',
      '20261123000006_security_functions_rls_policies.sql',
      '20261123000007_audit_security_hardening_and_indexes.sql',
      '20261123000008_official_academy_contact_and_admin_stats.sql',
      '20261126000009_repair_service_role_grants_and_stats.sql',
      '20261127000010_approval_oauth_rls_and_notifications.sql',
      '20261203000011_phase2_coding_lab_sql_projects.sql',
    ]);
    for (const file of files) {
      expect(file).toMatch(/^\d{14}_[a-z0-9_]+\.sql$/);
    }

    // Verify Migration 0011 Phase 2 strict additive security & RLS invariants
    const mig0011 = fs.readFileSync(
      path.join(migDir, '20261203000011_phase2_coding_lab_sql_projects.sql'),
      'utf8',
    );
    const mig0011Executable = mig0011.replace(/--.*$/gm, '');
    expect(mig0011).toContain("ADD VALUE IF NOT EXISTS 'sqlite_worker'");
    expect(mig0011).toContain('CREATE TABLE IF NOT EXISTS public.student_code_drafts');
    expect(mig0011).toContain('CREATE TABLE IF NOT EXISTS public.sql_exercise_attempts');
    expect(mig0011).toContain('CREATE TABLE IF NOT EXISTS public.student_project_progress');
    expect(mig0011).toContain('ALTER TABLE public.student_code_drafts ENABLE ROW LEVEL SECURITY;');
    expect(mig0011).toContain('ALTER TABLE public.student_code_drafts FORCE ROW LEVEL SECURITY;');
    expect(mig0011).toContain('ALTER TABLE public.sql_exercise_attempts ENABLE ROW LEVEL SECURITY;');
    expect(mig0011).toContain('ALTER TABLE public.sql_exercise_attempts FORCE ROW LEVEL SECURITY;');
    expect(mig0011).toContain('ALTER TABLE public.student_project_progress ENABLE ROW LEVEL SECURITY;');
    expect(mig0011).toContain('ALTER TABLE public.student_project_progress FORCE ROW LEVEL SECURITY;');
    expect(mig0011).toContain('CREATE TYPE public.project_verification_source AS ENUM');
    expect(mig0011).toContain('chk_project_completed_consistency');
    expect(mig0011).toContain('chk_project_completed_requires_trusted_verification');
    expect(mig0011).toContain('chk_project_client_reported_not_authoritative');
    expect(mig0011).toContain('chk_project_server_sql_verified_flag');
    expect(mig0011).toContain('chk_project_teacher_approved_requires_review');
    expect(mig0011).toContain('chk_project_revision_feedback_required');
    expect(mig0011).toContain('^https://');
    expect(mig0011).toContain('GRANT SELECT ON TABLE public.sql_exercise_attempts TO authenticated;');
    expect(mig0011).toContain('GRANT SELECT ON TABLE public.student_project_progress TO authenticated;');
    // Students MUST NOT get direct PostgREST INSERT/UPDATE/DELETE on sql_exercise_attempts or student_project_progress
    expect(mig0011Executable).not.toMatch(
      /GRANT\s+[^;]*(INSERT|UPDATE|DELETE)[^;]*ON\s+public\.(sql_exercise_attempts|student_project_progress)\s+TO\s+authenticated/i,
    );
    // Verify EVERY DROP TRIGGER IF EXISTS in Migration 0011 targets ONLY newly created Phase 2 tables
    const dropTriggerMatches = Array.from(
      mig0011Executable.matchAll(/DROP\s+TRIGGER\s+IF\s+EXISTS\s+([a-z0-9_]+)\s+ON\s+([a-z0-9_.]+)/gi),
    ).map((m) => ({ trigger: m[1], table: m[2] }));
    expect(dropTriggerMatches).toEqual([
      { trigger: 'trg_student_code_drafts_updated_at', table: 'public.student_code_drafts' },
      { trigger: 'trg_student_project_progress_updated_at', table: 'public.student_project_progress' },
    ]);
    expect(mig0011Executable).not.toMatch(/\b(current_user|session_user)\b/);
    expect(mig0011Executable).not.toMatch(/\b(DROP TABLE|TRUNCATE|DELETE FROM)\b/i);

    const mig0009 = fs.readFileSync(
      path.join(migDir, '20261126000009_repair_service_role_grants_and_stats.sql'),
      'utf8',
    );
    const mig0009Executable = mig0009.replace(/--.*$/gm, '');
    expect(mig0009).toContain('GRANT USAGE ON SCHEMA public TO service_role;');
    expect(mig0009).toContain('REVOKE UPDATE, DELETE, TRUNCATE ON public.audit_logs FROM service_role;');
    expect(mig0009).not.toContain('submit_quiz_attempt(uuid, jsonb) TO service_role');
    expect(mig0009).not.toContain('CREATE OR REPLACE FUNCTION public.get_admin_dashboard_stats');
    expect(mig0009).toContain(
      'REVOKE ALL ON FUNCTION public.get_admin_dashboard_stats() FROM PUBLIC, anon, authenticated;',
    );
    expect(mig0009Executable).not.toMatch(/\b(current_user|session_user)\b/);

    const mig0010 = fs.readFileSync(
      path.join(migDir, '20261127000010_approval_oauth_rls_and_notifications.sql'),
      'utf8',
    );
    const mig0010Executable = mig0010.replace(/--.*$/gm, '');
    expect(mig0010).toContain("a.status = 'approved'");
    expect(mig0010).toContain('reapply_application_atomic');
    expect(mig0010).toContain('lesson_progress_select_own_or_admin');
    expect(mig0010).toContain('profiles_update_own_safe_fields');
    expect(mig0010).toContain('chk_profiles_avatar_url_https');
    expect(mig0010).toContain('^https://');
    expect(mig0010Executable).not.toMatch(/\b(current_user|session_user)\b/);
    expect(mig0010).toMatch(
      /REVOKE ALL ON FUNCTION public\.reapply_application_atomic\(uuid, text, text\)\s+FROM PUBLIC, anon, authenticated;/,
    );
    expect(mig0010).toMatch(
      /GRANT EXECUTE ON FUNCTION public\.reapply_application_atomic\(uuid, text, text\)\s+TO service_role;/,
    );
    expect(mig0010).not.toMatch(
      /GRANT EXECUTE ON FUNCTION public\.reapply_application_atomic[^;]*authenticated/,
    );
    expect(mig0010).toMatch(
      /REVOKE ALL ON FUNCTION public\.get_admin_dashboard_stats\(\)\s+FROM PUBLIC, anon, authenticated;/,
    );
    expect(mig0010).toMatch(
      /GRANT EXECUTE ON FUNCTION public\.get_admin_dashboard_stats\(\)\s+TO service_role;/,
    );
    expect(mig0010).not.toMatch(
      /GRANT EXECUTE ON FUNCTION public\.get_admin_dashboard_stats[^;]*authenticated/,
    );
    expect(mig0010).toContain('CREATE OR REPLACE FUNCTION public.review_application_atomic');
    expect(mig0010).toContain('sync_lesson_progress_on_lesson_move');
    expect(mig0010).toContain('trg_lessons_sync_progress_course');

    const mig0008 = fs.readFileSync(
      path.join(migDir, '20261123000008_official_academy_contact_and_admin_stats.sql'),
      'utf8',
    );
    expect(mig0008).toContain('994702045610');
    expect(mig0008).toContain('muhammed.ehmedov94@gmail.com');
    expect(mig0008).toContain('koderaaz@gmail.com');
    expect(mig0008).toContain('admin_login_email');
    expect(mig0008).toContain('Kodera Academy');
    expect(mig0008).toContain('get_admin_dashboard_stats');

    const rlsSql = fs.readFileSync(
      path.join(migDir, '20261123000006_security_functions_rls_policies.sql'),
      'utf8',
    );
    const sensitiveTables = [
      'supported_locales',
      'profiles',
      'user_roles',
      'applications',
      'application_notes',
      'courses',
      'modules',
      'lessons',
      'lesson_content_blocks',
      'exercises',
      'exercise_solutions',
      'exercise_test_cases',
      'quizzes',
      'quiz_questions',
      'quiz_question_options',
      'enrollments',
      'lesson_progress',
      'exercise_attempts',
      'quiz_attempts',
      'quiz_attempt_answers',
      'platform_settings',
      'audit_logs',
      'rate_limit_events',
    ];

    for (const table of sensitiveTables) {
      expect(rlsSql).toMatch(
        new RegExp(`ALTER TABLE public\\.${table}\\s+ENABLE ROW LEVEL SECURITY;`),
      );
    }

    // Verify Migration 0007 fixes all critical DB audit findings
    const mig0007 = fs.readFileSync(
      path.join(migDir, '20261123000007_audit_security_hardening_and_indexes.sql'),
      'utf8',
    );
    expect(mig0007).toContain("request.jwt.claims");
    expect(mig0007).toContain("'service_role'");
    expect(mig0007).toContain(
      'REVOKE ALL ON FUNCTION public.check_and_record_rate_limit(text, text, integer, integer) FROM PUBLIC, anon, authenticated;',
    );
    expect(mig0007).toContain(
      'GRANT EXECUTE ON FUNCTION public.get_public_platform_settings() TO anon, authenticated, service_role;',
    );
    expect(mig0007).toContain('REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC, anon, authenticated;');
    expect(mig0007).toContain('review_application_atomic');
    expect(mig0007).toContain('trg_audit_logs_no_truncate');
    expect(mig0007).toContain('prevent_audit_log_truncate');

    // Verify supabase/config.toml configures [db.seed]
    const configToml = fs.readFileSync(path.resolve(process.cwd(), 'supabase/config.toml'), 'utf8');
    expect(configToml).toContain('[db.seed]');
    expect(configToml).toContain('01_python_intro_modules.sql');

    const seedFile = path.resolve(process.cwd(), 'supabase/seeds/01_python_intro_modules.sql');
    expect(fs.existsSync(seedFile)).toBe(true);
    expect(fs.statSync(seedFile).size).toBeGreaterThan(5000);
  });

  it('prevents cross-user reapply spoofing, blocks unauthorized stats access, and preserves admin stats', async () => {
    const adminToken = await loginAdminAs('koderaaz@gmail.com');
    const activeStudentToken = await loginAs('student@kodera.local');
    const pendingToken = await loginAs('pending@kodera.local');
    const rejectedToken = await loginAs('rejected@kodera.local');
    const suspendedToken = await loginAs('suspended@kodera.local');

    const rejectedMe = await callApi({ url: '/api/auth/me', token: rejectedToken });
    const rejectedUserId = (rejectedMe.body as { data: { profile: { id: string } } }).data.profile.id;

    // 1. Authenticated student attempting to pass another user's ID to /api/auth/reapply is rejected (HTTP 400 strict schema)
    const spoofedReapply = await callApi({
      method: 'POST',
      url: '/api/auth/reapply',
      token: activeStudentToken,
      body: {
        p_user_id: rejectedUserId,
        user_id: rejectedUserId,
        phone: '+994 50 111 22 33',
      },
    });
    expect(spoofedReapply.status).toBe(400);

    // 2. Admin, active student, pending user, and suspended user cannot reapply
    expect(
      (await callApi({ method: 'POST', url: '/api/auth/reapply', token: adminToken, body: {} }))
        .status,
    ).toBe(400);
    expect(
      (
        await callApi({
          method: 'POST',
          url: '/api/auth/reapply',
          token: activeStudentToken,
          body: {},
        })
      ).status,
    ).toBe(409);
    expect(
      (await callApi({ method: 'POST', url: '/api/auth/reapply', token: pendingToken, body: {} }))
        .status,
    ).toBe(409);
    expect(
      (await callApi({ method: 'POST', url: '/api/auth/reapply', token: suspendedToken, body: {} }))
        .status,
    ).toBe(403);

    // 3. Rejected user remained untouched by spoofed attempt and can legitimately reapply for themselves ONLY
    const legitimateReapply = await callApi({
      method: 'POST',
      url: '/api/auth/reapply',
      token: rejectedToken,
      body: { phone: '+994 55 444 33 22', learning_goals: 'Python öyrənmək' },
    });
    expect(legitimateReapply.status).toBe(200);

    // 4. Unauthorized callers (anon, pending, rejected, suspended, active student) cannot access /api/admin/stats
    expect((await callApi({ url: '/api/admin/stats' })).status).toBe(401);
    for (const tok of [activeStudentToken, pendingToken, rejectedToken, suspendedToken]) {
      expect((await callApi({ url: '/api/admin/stats', token: tok })).status).toBe(403);
    }

    // 5. Legitimate admin retains full access to /api/admin/stats
    const statsRes = await callApi({ url: '/api/admin/stats', token: adminToken });
    expect(statsRes.status).toBe(200);
  });

  it('enforces application review idempotency, protects student attempt history on CMS delete, normalizes empty settings domains, and handles null JSON bodies safely', async () => {
    const adminToken = await loginAdminAs('koderaaz@gmail.com');
    const studentToken = await loginAs('student@kodera.local');

    // 1. Literal null JSON body resolves immediately to {} without hanging
    await expect(readJsonBody({ body: null } as unknown as IncomingMessage)).resolves.toEqual({});

    // 2. Invalid date query parameter in /api/admin/applications is rejected with 400
    const badDateRes = await callApi({
      url: '/api/admin/applications?from=not-a-valid-date',
      token: adminToken,
    });
    expect(badDateRes.status).toBe(400);

    // 3. Register a real applicant, approve once (200), then verify re-reviewing returns 409 APPLICATION_ALREADY_REVIEWED
    const regRes = await callApi({
      method: 'POST',
      url: '/api/auth/register',
      body: {
        first_name: 'Nigar',
        last_name: 'Məmmədova',
        email: 'nigar.audit@gmail.com',
        phone: '+994 50 555 66 77',
        password: 'StrongPassword123!',
      },
    });
    expect(regRes.status).toBe(201);
    const appsAfterReg = await callApi({ url: '/api/admin/applications', token: adminToken });
    expect(appsAfterReg.status).toBe(200);
    const appId = (
      appsAfterReg.body as { data: Array<{ application: { id: string } }> }
    ).data[0]!.application.id;

    const firstApprove = await callApi({
      method: 'POST',
      url: `/api/admin/applications/${appId}/review`,
      token: adminToken,
      body: { decision: 'approved' },
    });
    expect(firstApprove.status).toBe(200);

    const reReviewRes = await callApi({
      method: 'POST',
      url: `/api/admin/applications/${appId}/review`,
      token: adminToken,
      body: { decision: 'rejected', rejection_reason: 'Retroactive lock attempt' },
    });
    expect(reReviewRes.status).toBe(409);

    // 4. PUT /api/admin/settings normalizes blank website_domain and contact_email to null cleanly
    const settingsGet = await callApi({ url: '/api/admin/settings', token: adminToken });
    expect(settingsGet.status).toBe(200);
    const currentSettings = (settingsGet.body as { data: Record<string, unknown> }).data;

    const settingsPut = await callApi({
      method: 'PUT',
      url: '/api/admin/settings',
      token: adminToken,
      body: {
        academy_name: currentSettings.academy_name,
        academy_tagline: currentSettings.academy_tagline,
        logo_storage_path: null,
        website_domain: '',
        contact_email: '   ',
        whatsapp_phone: currentSettings.whatsapp_phone,
        whatsapp_button_enabled: currentSettings.whatsapp_button_enabled,
        whatsapp_button_label: currentSettings.whatsapp_button_label,
        whatsapp_message_template: currentSettings.whatsapp_message_template,
        registration_enabled: currentSettings.registration_enabled,
        default_public_modules_count: currentSettings.default_public_modules_count,
      },
    });
    expect(settingsPut.status).toBe(200);
    const updatedSettings = (settingsPut.body as { data: Record<string, unknown> }).data;
    expect(updatedSettings.website_domain).toBeNull();
    expect(updatedSettings.contact_email).toBeNull();

    // 5. Contradictory exercise attempt payload (status: 'passed' when passed_tests < total_tests) is rejected (400)
    const fakePassAttempt = await callApi({
      method: 'POST',
      url: `/api/student/exercises/${SEED_IDS.EX_PY_1_2}/attempts`,
      token: studentToken,
      body: {
        submitted_code: 'print("wrong")',
        status: 'passed',
        passed_tests: 0,
        total_tests: 1,
        stdout: 'wrong',
        stderr: '',
        execution_time_ms: 10,
        test_results: [{ label: 'Test 1', passed: false }],
      },
    });
    expect(fakePassAttempt.status).toBe(400);

    // 6. Deleting a quiz or exercise that has student attempts returns 409 to protect grade history
    const quizSubmit = await callApi({
      method: 'POST',
      url: `/api/student/quizzes/${SEED_IDS.QUIZ_PY_1_2}/submit`,
      token: studentToken,
      body: {
        answers: [
          {
            question_id: SEED_IDS.Q_PY_1_2_1,
            selected_option_ids: [SEED_IDS.OPT_PY_1_2_1A],
          },
        ],
      },
    });
    expect(quizSubmit.status).toBe(201);

    const deleteQuizRes = await callApi({
      method: 'DELETE',
      url: `/api/admin/quizzes/${SEED_IDS.QUIZ_PY_1_2}`,
      token: adminToken,
    });
    expect(deleteQuizRes.status).toBe(409);

    const validExAttempt = await callApi({
      method: 'POST',
      url: `/api/student/exercises/${SEED_IDS.EX_PY_1_2}/attempts`,
      token: studentToken,
      body: {
        submitted_code: 'print("Salam, Kodera!")',
        status: 'passed',
        passed_tests: 1,
        total_tests: 1,
        stdout: 'Salam, Kodera!',
        stderr: '',
        execution_time_ms: 12,
        test_results: [{ label: 'Test 1', passed: true }],
      },
    });
    expect(validExAttempt.status).toBe(201);

    const deleteExRes = await callApi({
      method: 'DELETE',
      url: `/api/admin/exercises/${SEED_IDS.EX_PY_1_2}`,
      token: adminToken,
    });
    expect(deleteExRes.status).toBe(409);
  });

  it('initializes SupabaseRepository on Vercel Production with ONLY SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (without SUPABASE_ANON_KEY)', async () => {
    const saved = {
      NODE_ENV: process.env.NODE_ENV,
      VERCEL: process.env.VERCEL,
      VERCEL_ENV: process.env.VERCEL_ENV,
      VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
      KODERA_LOCAL_SANDBOX: process.env.KODERA_LOCAL_SANDBOX,
      SUPABASE_URL: process.env.SUPABASE_URL,
      VITE_SUPABASE_URL: process.env.VITE_SUPABASE_URL,
      NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
      SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY,
      VITE_SUPABASE_ANON_KEY: process.env.VITE_SUPABASE_ANON_KEY,
      NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
      APP_URL: process.env.APP_URL,
      VITE_APP_URL: process.env.VITE_APP_URL,
    };

    try {
      resetRepositoryForTests(null);
      process.env.NODE_ENV = 'production';
      process.env.VERCEL = '1';
      process.env.VERCEL_ENV = 'production';
      process.env.VERCEL_PROJECT_PRODUCTION_URL = 'kodera-academy.vercel.app';
      delete process.env.KODERA_LOCAL_SANDBOX;
      delete process.env.VITE_SUPABASE_URL;
      delete process.env.NEXT_PUBLIC_SUPABASE_URL;
      delete process.env.SUPABASE_ANON_KEY;
      delete process.env.VITE_SUPABASE_ANON_KEY;
      delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      delete process.env.APP_URL;
      delete process.env.VITE_APP_URL;

      // Also verify accidental surrounding quotes and trailing slashes are normalized cleanly
      process.env.SUPABASE_URL = ' "https://testref1234567890.supabase.co/" ';
      process.env.SUPABASE_SERVICE_ROLE_KEY = ' "unit_test_srv_key_valid_value_1234567890" ';

      const envState = resolveServerSupabaseEnv();
      expect(envState.isProd).toBe(true);
      expect(envState.hasSupabase).toBe(true);
      expect(envState.supabaseUrl).toBe('https://testref1234567890.supabase.co');
      expect(envState.anonKey).toBeUndefined();

      const repo = await getRepository();
      expect(repo.loginSandbox).toBeUndefined();
      expect(typeof repo.loginWithPassword).toBe('function');

      const healthRes = await callApi({ url: '/api/health' });
      expect(healthRes.status).toBe(200);
      expect((healthRes.body as { data?: { mode?: string }; mode?: string }).data?.mode ?? (healthRes.body as { mode?: string }).mode).toBe(
        'supabase',
      );

      // Verify publishable key accidentally pasted into SUPABASE_SERVICE_ROLE_KEY is rejected with clear message
      process.env.SUPABASE_SERVICE_ROLE_KEY = 'sb_publishable_1234567890123456789012345';
      resetRepositoryForTests(null);
      await expect(getRepository()).rejects.toThrow(/SUPABASE_SERVICE_ROLE_KEY/);

      // Verify Dashboard URL auto-normalizes to API URL and multi-line / Bearer-prefixed keys are cleaned
      process.env.SUPABASE_URL =
        'SUPABASE_URL="https://supabase.com/dashboard/project/dvweztlcosxpickghhoi/settings/api"';
      process.env.SUPABASE_SERVICE_ROLE_KEY =
        'Bearer sb_secret_valid_multiline_\r\n  key_9876543210';
      const cleanedEnv = resolveServerSupabaseEnv();
      expect(cleanedEnv.hasSupabase).toBe(true);
      expect(cleanedEnv.supabaseUrl).toBe('https://dvweztlcosxpickghhoi.supabase.co');
      expect(cleanedEnv.serviceRoleKey).toBe('sb_secret_valid_multiline_key_9876543210');

      // Verify canonical 20-char VITE_SUPABASE_URL takes priority over a 19-char typo in SUPABASE_URL
      process.env.SUPABASE_URL = 'https://dvweztlcosxpickghho.supabase.co';
      process.env.VITE_SUPABASE_URL = 'https://dvweztlcosxpickghhoi.supabase.co';
      const prioritizedEnv = resolveServerSupabaseEnv();
      expect(prioritizedEnv.supabaseUrl).toBe('https://dvweztlcosxpickghhoi.supabase.co');
      delete process.env.VITE_SUPABASE_URL;

      // Verify direct Postgres URI or db.* host is rejected as invalid SUPABASE_URL
      process.env.SUPABASE_URL = 'https://db.dvweztlcosxpickghhoi.supabase.co';
      resetRepositoryForTests(null);
      await expect(getRepository()).rejects.toThrow(/SUPABASE_URL/);
    } finally {
      for (const [k, v] of Object.entries(saved)) {
        if (v === undefined) delete process.env[k];
        else process.env[k] = v;
      }
      resetRepositoryForTests(null);
    }
  });

  it('loads public courses, authenticates students and admins via SupabaseRepository, and never masks upstream Supabase errors as wrong credentials', async () => {
    const saved = {
      NODE_ENV: process.env.NODE_ENV,
      VERCEL: process.env.VERCEL,
      KODERA_LOCAL_SANDBOX: process.env.KODERA_LOCAL_SANDBOX,
      SUPABASE_URL: process.env.SUPABASE_URL,
      VITE_SUPABASE_URL: process.env.VITE_SUPABASE_URL,
      SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY,
      VITE_SUPABASE_ANON_KEY: process.env.VITE_SUPABASE_ANON_KEY,
      SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    };

    let mockMode: 'healthy' | 'network_down' | 'invalid_api_key' | 'missing_schema' = 'healthy';

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;

      if (mockMode === 'network_down') {
        throw new TypeError('fetch failed: getaddrinfo ENOTFOUND mockproj123456789012.supabase.co');
      }

      if (mockMode === 'invalid_api_key') {
        return new Response(
          JSON.stringify({
            code: 'UNAUTHORIZED_INVALID_API_KEY',
            message: 'Invalid API key',
          }),
          { status: 401, headers: { 'Content-Type': 'application/json' } },
        );
      }

      if (mockMode === 'missing_schema' && url.includes('/rest/v1/')) {
        return new Response(
          JSON.stringify({
            code: 'PGRST205',
            message: "Could not find the table 'public.courses' in the schema cache",
          }),
          { status: 404, headers: { 'Content-Type': 'application/json' } },
        );
      }

      // Healthy mock Supabase endpoints
      if (url.includes('/rest/v1/rpc/check_and_record_rate_limit')) {
        return new Response(JSON.stringify(true), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      if (url.includes('/rest/v1/rpc/get_public_platform_settings')) {
        return new Response(
          JSON.stringify([
            {
              academy_name: 'Kodera Academy',
              academy_tagline: 'Praktik öyrən',
              logo_storage_path: null,
              contact_email: 'muhammed.ehmedov94@gmail.com',
              whatsapp_button_enabled: true,
              whatsapp_phone: '994702045610',
              whatsapp_button_label: 'WhatsApp',
              whatsapp_message_template: 'Salam',
              alternative_contact_text: null,
              registration_enabled: true,
              default_public_modules_count: 2,
            },
          ]),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }

      if (url.includes('/rest/v1/courses')) {
        return new Response(
          JSON.stringify([
            {
              id: SEED_IDS.COURSE_PYTHON,
              slug: 'python-esaslari',
              locale: 'az',
              title: 'Python Proqramlaşdırma',
              subtitle: 'Sıfırdan Python',
              description: 'Tam Python kursu',
              programming_language: 'python',
              difficulty: 'beginner',
              estimated_duration_minutes: 600,
              is_published: true,
              status: 'published',
              sort_order: 1,
              created_at: '2026-11-23T00:00:00.000Z',
              updated_at: '2026-11-23T00:00:00.000Z',
            },
          ]),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }

      if (url.includes('/rest/v1/rpc/get_course_curriculum_outline')) {
        return new Response(
          JSON.stringify([
            {
              module_id: SEED_IDS.MOD_PY_1,
              module_slug: 'proqramlasdirmaya-giris',
              module_title: 'Modul 1',
              module_sort_order: 1,
              is_public: true,
              can_access: true,
              lesson_id: SEED_IDS.LES_PY_1_1,
              lesson_slug: 'proqramlasdirma-nedir',
              lesson_title: '1.1 Proqramlaşdırma nədir?',
              lesson_sort_order: 1,
              estimated_minutes: 10,
            },
          ]),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }

      if (url.includes('/auth/v1/token')) {
        const rawBody = typeof init?.body === 'string' ? JSON.parse(init.body) : {};
        if (rawBody.password !== 'CorrectPass123!') {
          return new Response(
            JSON.stringify({
              code: 400,
              error_code: 'invalid_credentials',
              msg: 'Invalid login credentials',
            }),
            { status: 400, headers: { 'Content-Type': 'application/json' } },
          );
        }
        const isAdm = rawBody.email === 'koderaaz@gmail.com';
        const tok = isAdm ? 'valid-admin-jwt' : 'valid-student-jwt';
        const uid = isAdm
          ? '00000000-0000-4000-8000-000000000091'
          : '00000000-0000-4000-8000-000000000092';
        return new Response(
          JSON.stringify({
            access_token: tok,
            token_type: 'bearer',
            expires_in: 3600,
            refresh_token: 'mock-refresh',
            user: { id: uid, email: rawBody.email, user_metadata: {} },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }

      if (url.includes('/auth/v1/user')) {
        const authHdr = new Headers(init?.headers).get('Authorization') ?? '';
        if (authHdr.includes('valid-admin-jwt')) {
          return new Response(
            JSON.stringify({
              id: '00000000-0000-4000-8000-000000000091',
              email: 'koderaaz@gmail.com',
              user_metadata: {},
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          );
        }
        if (authHdr.includes('valid-student-jwt')) {
          return new Response(
            JSON.stringify({
              id: '00000000-0000-4000-8000-000000000092',
              email: 'student@gmail.com',
              user_metadata: {},
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          );
        }
        return new Response(JSON.stringify({ message: 'Invalid JWT' }), { status: 401 });
      }

      if (url.includes('/rest/v1/profiles')) {
        const isAdm = url.includes('00000000-0000-4000-8000-000000000091');
        const acceptHdr = new Headers(init?.headers).get('Accept') ?? '';
        const row = {
          id: isAdm
            ? '00000000-0000-4000-8000-000000000091'
            : '00000000-0000-4000-8000-000000000092',
          email: isAdm ? 'koderaaz@gmail.com' : 'student@gmail.com',
          full_name: isAdm ? 'Kodera Admin' : 'Aktiv Tələbə',
          phone: null,
          learning_goals: null,
          avatar_url: null,
          preferred_locale: 'az',
          account_status: 'active',
          archived_at: null,
          created_at: '2026-11-23T00:00:00.000Z',
          updated_at: '2026-11-23T00:00:00.000Z',
        };
        return new Response(
          JSON.stringify(acceptHdr.includes('vnd.pgrst.object') ? row : [row]),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }

      if (url.includes('/rest/v1/user_roles')) {
        const isAdm = url.includes('00000000-0000-4000-8000-000000000091');
        return new Response(JSON.stringify([{ role: isAdm ? 'admin' : 'student' }]), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      if (url.includes('/rest/v1/applications')) {
        const isAdm = url.includes('00000000-0000-4000-8000-000000000091');
        return new Response(
          JSON.stringify(
            isAdm
              ? []
              : [
                  {
                    id: '00000000-0000-4000-8000-000000000099',
                    user_id: '00000000-0000-4000-8000-000000000092',
                    reference_code: 'KDR-2026-STU999',
                    status: 'approved',
                    submitted_at: '2026-11-23T00:00:00.000Z',
                    reviewed_by: null,
                    reviewed_at: '2026-11-23T00:05:00.000Z',
                    rejection_reason: null,
                    created_at: '2026-11-23T00:00:00.000Z',
                    updated_at: '2026-11-23T00:05:00.000Z',
                  },
                ],
          ),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }

      return new Response(JSON.stringify({}), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    });

    try {
      resetRepositoryForTests(null);
      process.env.NODE_ENV = 'production';
      process.env.VERCEL = '1';
      delete process.env.KODERA_LOCAL_SANDBOX;
      delete process.env.SUPABASE_ANON_KEY;
      delete process.env.VITE_SUPABASE_ANON_KEY;
      delete process.env.VITE_SUPABASE_URL;
      process.env.SUPABASE_URL = 'https://mockproj123456789012.supabase.co';
      process.env.SUPABASE_SERVICE_ROLE_KEY = 'sb_secret_mock_valid_service_role_key_12345';

      // 1. Healthy Vercel rewrite GET /api/public?__route=courses returns published courses + outline counts
      const coursesOk = await callApi({ url: '/api/public?__route=courses' });
      expect(coursesOk.status).toBe(200);
      const coursesList = (
        coursesOk.body as {
          data: Array<{ slug: string; first_public_lesson_slug: string; total_module_count: number }>;
        }
      ).data;
      expect(coursesList).toHaveLength(1);
      expect(coursesList[0]?.slug).toBe('python-esaslari');
      expect(coursesList[0]?.first_public_lesson_slug).toBe('proqramlasdirma-nedir');

      // 2. Deep health check confirms db_connected: true
      const deepHealthOk = await callApi({ url: '/api/health?check=db' });
      expect(deepHealthOk.status).toBe(200);
      expect((deepHealthOk.body as { data: { db_connected: boolean } }).data.db_connected).toBe(true);

      // 3. Valid Student login & Valid Admin login succeed; cross-portal & wrong password return 401
      const stuLoginOk = await callApi({
        method: 'POST',
        url: '/api/auth?__route=login',
        body: { email: 'student@gmail.com', password: 'CorrectPass123!' },
      });
      expect(stuLoginOk.status).toBe(200);
      expect(
        (stuLoginOk.body as { data: { access_token: string; user: { isActiveStudent: boolean } } }).data
          .user.isActiveStudent,
      ).toBe(true);

      const admLoginOk = await callApi({
        method: 'POST',
        url: '/api/auth?__route=admin-login',
        body: { email: 'koderaaz@gmail.com', password: 'CorrectPass123!' },
      });
      expect(admLoginOk.status).toBe(200);
      expect(
        (admLoginOk.body as { data: { access_token: string; user: { isAdmin: boolean } } }).data.user
          .isAdmin,
      ).toBe(true);

      // Role separation preserved: admin rejected on student login (401), student rejected on admin login (401)
      expect(
        (
          await callApi({
            method: 'POST',
            url: '/api/auth?__route=login',
            body: { email: 'koderaaz@gmail.com', password: 'CorrectPass123!' },
          })
        ).status,
      ).toBe(401);
      expect(
        (
          await callApi({
            method: 'POST',
            url: '/api/auth?__route=admin-login',
            body: { email: 'student@gmail.com', password: 'CorrectPass123!' },
          })
        ).status,
      ).toBe(401);

      // Genuine wrong password returns 401 INVALID_CREDENTIALS
      const wrongPass = await callApi({
        method: 'POST',
        url: '/api/auth?__route=login',
        body: { email: 'student@gmail.com', password: 'WrongPassword999!' },
      });
      expect(wrongPass.status).toBe(401);
      expect((wrongPass.body as { error: { code: string } }).error.code).toBe('INVALID_CREDENTIALS');

      // 4. Network/DNS failure on SUPABASE_URL returns 503 SUPABASE_CONNECTION_FAILED (NEVER 401 INVALID_CREDENTIALS!)
      mockMode = 'network_down';
      const coursesNetFail = await callApi({ url: '/api/public?__route=courses' });
      expect(coursesNetFail.status).toBe(503);
      expect((coursesNetFail.body as { error: { code: string } }).error.code).toBe(
        'SUPABASE_CONNECTION_FAILED',
      );

      const loginNetFail = await callApi({
        method: 'POST',
        url: '/api/auth?__route=login',
        body: { email: 'student@gmail.com', password: 'CorrectPass123!' },
      });
      expect(loginNetFail.status).toBe(503);
      expect((loginNetFail.body as { error: { code: string } }).error.code).toBe(
        'SUPABASE_CONNECTION_FAILED',
      );

      const deepHealthDegraded = await callApi({ url: '/api/health?check=db' });
      expect(deepHealthDegraded.status).toBe(200);
      expect(
        (deepHealthDegraded.body as { data: { status: string; db_connected: boolean; error_code: string } })
          .data,
      ).toMatchObject({
        status: 'degraded',
        db_connected: false,
        error_code: 'SUPABASE_CONNECTION_FAILED',
      });

      // 5. Invalid API key returns 500 SUPABASE_API_KEY_INVALID on both public courses and admin login (NEVER 401!)
      mockMode = 'invalid_api_key';
      const coursesKeyFail = await callApi({ url: '/api/public?__route=courses' });
      expect(coursesKeyFail.status).toBe(500);
      expect((coursesKeyFail.body as { error: { code: string } }).error.code).toBe(
        'SUPABASE_API_KEY_INVALID',
      );

      const adminKeyFail = await callApi({
        method: 'POST',
        url: '/api/auth?__route=admin-login',
        body: { email: 'koderaaz@gmail.com', password: 'CorrectPass123!' },
      });
      expect(adminKeyFail.status).toBe(500);
      expect((adminKeyFail.body as { error: { code: string } }).error.code).toBe(
        'SUPABASE_API_KEY_INVALID',
      );

      // 6. Unmigrated database schema returns 500 DB_SCHEMA_MISSING
      mockMode = 'missing_schema';
      const coursesSchemaFail = await callApi({ url: '/api/public?__route=courses' });
      expect(coursesSchemaFail.status).toBe(500);
      expect((coursesSchemaFail.body as { error: { code: string } }).error.code).toBe(
        'DB_SCHEMA_MISSING',
      );
    } finally {
      fetchSpy.mockRestore();
      for (const [k, v] of Object.entries(saved)) {
        if (v === undefined) delete process.env[k];
        else process.env[k] = v;
      }
      resetRepositoryForTests(null);
    }
  }, 15_000);
});
