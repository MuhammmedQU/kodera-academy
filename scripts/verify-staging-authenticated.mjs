/**
 * Kodera Academy — Authenticated Live Staging E2E & RLS Isolation Verifier
 *
 * Runs against ONLY the isolated Staging server + `dvweztlcosxpickghhoi`
 * using the fictional `@kodera.test` accounts stored in `.env.staging.local`.
 * NEVER prints secrets, tokens, or passwords. Hard-blocks Production URLs/refs.
 */

import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const PRODUCTION_REF = 'ogyevclobjbtkhxjeody';
const EXPECTED_STAGING_REF = 'dvweztlcosxpickghhoi';
const PRODUCTION_HOST = 'kodera-academy-delta.vercel.app';
const ENV_FILE = path.resolve(process.cwd(), '.env.staging.local');

if (!fs.existsSync(ENV_FILE)) {
  console.error('[STOP] .env.staging.local not found.');
  process.exit(1);
}

const vars = { ...process.env };
for (const line of fs.readFileSync(ENV_FILE, 'utf8').split(/\r?\n/)) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) continue;
  const eqIdx = trimmed.indexOf('=');
  if (eqIdx <= 0) continue;
  const key = trimmed.slice(0, eqIdx).trim();
  const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
  if (!vars[key]) vars[key] = val;
}

const flagUrl = process.argv.find((a) => a.startsWith('--url='))?.slice(6);
const stagingUrl = (flagUrl || vars.STAGING_URL || vars.VITE_APP_URL || '').trim().replace(/\/+$/, '');
const supabaseUrl = (vars.SUPABASE_URL || vars.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
const anonKey = (vars.VITE_SUPABASE_ANON_KEY || vars.SUPABASE_ANON_KEY || '').trim();

if (!stagingUrl || stagingUrl.includes('YOUR-VERCEL-PREVIEW-URL')) {
  console.error('[STOP] Set STAGING_URL (or pass --url=https://<preview>.vercel.app or local staging server).');
  process.exit(1);
}
if (stagingUrl.toLowerCase().includes(PRODUCTION_HOST) || supabaseUrl.toLowerCase().includes(PRODUCTION_REF)) {
  console.error('[FATAL ABORT] Production URL or Supabase ref detected! Aborting immediately.');
  process.exit(1);
}
if (supabaseUrl !== `https://${EXPECTED_STAGING_REF}.supabase.co`) {
  console.error(`[FATAL ABORT] Expected staging Supabase ${EXPECTED_STAGING_REF}, got ${supabaseUrl}`);
  process.exit(1);
}

const results = [];
async function check(name, fn) {
  try {
    const detail = await fn();
    results.push({ name, ok: true });
    console.log(`  [PASS] ${name}${detail ? ` — ${detail}` : ''}`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    results.push({ name, ok: false, msg });
    console.error(`  [FAIL] ${name} — ${msg}`);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function signIn(email, password) {
  const client = createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error || !data.session) {
    throw new Error(`Sign-in failed for ${email}: ${error?.message ?? 'no session'}`);
  }
  return { client, token: data.session.access_token, userId: data.user.id };
}

async function api(route, { method = 'GET', token, body } = {}) {
  const headers = { Accept: 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const res = await fetch(`${stagingUrl}${route}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  return { status: res.status, body: json?.data ?? json, raw: json };
}

console.log(`\n=== Kodera Authenticated Staging Matrix (${stagingUrl}) ===\n`);

const adminSession = await signIn(vars.STAGING_TEST_ADMIN_EMAIL, vars.STAGING_TEST_ADMIN_PASSWORD);
const student1 = await signIn(vars.STAGING_TEST_STUDENT1_EMAIL, vars.STAGING_TEST_STUDENT1_PASSWORD);
const student2 = await signIn(vars.STAGING_TEST_STUDENT2_EMAIL, vars.STAGING_TEST_STUDENT2_PASSWORD);
const pendingStudent = await signIn(vars.STAGING_TEST_PENDING_EMAIL, vars.STAGING_TEST_PENDING_PASSWORD);

// 1. Admin permissions & strict portal role separation
await check('Admin accesses /api/admin/stats & /api/admin/project-submissions, blocked from student API', async () => {
  const ov = await api('/api/admin/stats', { token: adminSession.token });
  assert(ov.status === 200, `Expected 200 on /api/admin/stats, got ${ov.status}`);
  const pr = await api('/api/admin/project-submissions', { token: adminSession.token });
  assert(pr.status === 200, `Expected 200 on /api/admin/project-submissions, got ${pr.status}`);
  const stuBlock = await api('/api/student/progress', { token: adminSession.token });
  assert(stuBlock.status === 403, `Expected 403 for admin on /api/student/progress, got ${stuBlock.status}`);
  return `active_students=${ov.body.active_students}, published_courses=${ov.body.published_courses}`;
});

// 2. Pending student & enrollment restrictions
await check('Pending student blocked from /api/student/* & /api/admin/*; Student 2 blocked from unenrolled SQL course', async () => {
  const s1 = await api('/api/student/progress', { token: pendingStudent.token });
  assert(s1.status === 403, `Expected 403 for pending student progress, got ${s1.status}`);
  const s2 = await api('/api/student/drafts', { token: pendingStudent.token });
  assert(s2.status === 403, `Expected 403 for pending student drafts, got ${s2.status}`);
  const a1 = await api('/api/admin/stats', { token: pendingStudent.token });
  assert(a1.status === 403, `Expected 403 for pending student on admin API, got ${a1.status}`);

  const s2Courses = await api('/api/student/courses', { token: student2.token });
  assert(s2Courses.status === 200, `Expected 200 on Student 2 courses, got ${s2Courses.status}`);
  const s2SqlDenied = await api('/api/student/courses/sql-verilenler-bazasi', { token: student2.token });
  assert(s2SqlDenied.status === 403, `Expected 403 for Student 2 on unenrolled SQL course, got ${s2SqlDenied.status}`);
  return 'Pending gate + per-course enrollment gate active';
});

// 3. Cross-session Python & SQL draft persistence
const draftMarker = `# staging-sync-${Date.now()}\nprint("Salam Staging")`;
await check('Cross-session Python draft persistence via PUT/GET /api/student/drafts', async () => {
  const saveRes = await api('/api/student/drafts', {
    method: 'PUT',
    token: student1.token,
    body: {
      scope_type: 'python_sandbox',
      scope_key: 'default',
      language: 'python',
      code: draftMarker,
      stdin_text: 'Aysel',
    },
  });
  assert(saveRes.status === 200, `Expected 200 saving draft, got ${saveRes.status}: ${JSON.stringify(saveRes.raw)}`);

  // Sign in a brand-new independent session for Student 1 to simulate second device/browser
  const freshSession = await signIn(vars.STAGING_TEST_STUDENT1_EMAIL, vars.STAGING_TEST_STUDENT1_PASSWORD);
  const listRes = await api('/api/student/drafts', { token: freshSession.token });
  assert(listRes.status === 200, `Expected 200 reading drafts, got ${listRes.status}`);
  const drafts = Array.isArray(listRes.body) ? listRes.body : listRes.body?.drafts;
  const found = Array.isArray(drafts) && drafts.find((d) => d.scope_type === 'python_sandbox' && d.scope_key === 'default');
  assert(found && found.code === draftMarker, 'Saved draft did not persist across fresh session!');
  return 'Verified across independent JWT session';
});

// 4. Server-side SQLite WASM exercise validation
await check('SQL server-side WASM grading rejects wrong SQL & verifies correct SQL on where-filter', async () => {
  const wrong = await api('/api/student/sql-exercises/where-filter/attempts', {
    method: 'POST',
    token: student1.token,
    body: {
      submitted_sql: 'SELECT full_name, gpa FROM students_demo WHERE gpa > 999;',
    },
  });
  assert(wrong.status === 201, `Expected 201 on wrong SQL attempt, got ${wrong.status}: ${JSON.stringify(wrong.raw)}`);
  assert(wrong.body.is_passed === false, 'Wrong SQL must NOT pass!');

  const right = await api('/api/student/sql-exercises/where-filter/attempts', {
    method: 'POST',
    token: student1.token,
    body: {
      submitted_sql: "SELECT full_name, gpa FROM students_demo WHERE city = 'Bakı' AND gpa >= 85;",
    },
  });
  assert(right.status === 201, `Expected 201 on valid SQL attempt, got ${right.status}: ${JSON.stringify(right.raw)}`);
  assert(
    right.body.is_passed === true && right.body.server_verified === true && right.body.status === 'passed',
    `Expected passed+server_verified SQL attempt, got ${JSON.stringify(right.body)}`,
  );
  return 'sql.js WASM verified server-side';
});

// 5. SQL project server-side rejection of invalid SQL even with fabricated test evidence
await check('SQL project anti-spoofing: invalid SQL with fabricated test_evidence rejected (400)', async () => {
  const invalidSqlProj = await api('/api/student/projects/database-driven-lms/submit', {
    method: 'POST',
    token: student1.token,
    body: {
      submitted_code: 'CREATE TABLE wrong_table (id INTEGER PRIMARY KEY); SELECT * FROM wrong_table;',
      student_notes: 'Invalid SQL schema pretending to pass the LMS project checks.',
      test_evidence: [
        { label: 'Əsas 3 cədvəl yaradılıb (lms_students, lms_courses, lms_enrollments)', passed: true },
        { label: 'Ən azı 3 tələbə və 2 kurs daxil edilib', passed: true },
        { label: 'FOREIGN KEY və CHECK qaydaları ilə ən azı 4 qeydiyyat əlavə edilib', passed: true },
        { label: 'JOIN analitika sorğusu yazılıb və düzgün işləyir', passed: true },
      ],
    },
  });
  assert(invalidSqlProj.status === 400, `Expected 400 rejecting fabricated SQL project, got ${invalidSqlProj.status}`);
  return '400 Bad Request (server sql.js rejected invalid SQL)';
});

// 6. Python anti-spoofing + Admin teacher review workflow
const pyProjectSlug = 'calculator';
await check('Python anti-spoofing: fabricated test_evidence NEVER marks project completed', async () => {
  const spoofRes = await api(`/api/student/projects/${pyProjectSlug}/submit`, {
    method: 'POST',
    token: student1.token,
    body: {
      submitted_code:
        'def calculate(a, b, operator):\n    return 999999\n\ndef format_calculation(a, b, operator):\n    return f"{a} {operator} {b} = 999999"\n',
      checked_steps: [0, 1],
      student_notes: 'Staging anti-spoofing test submission with intentionally wrong logic.',
      test_evidence: [
        { label: 'Əsas 5 əməliyyat (+, -, *, /, **)', passed: true },
        { label: 'Sıfıra bölmə ZeroDivisionError qaldırır', passed: true },
        { label: 'Naməlum operator ValueError qaldırır', passed: true },
        { label: 'format_calculation oxunaqlı mətn qaytarır', passed: true },
      ],
    },
  });
  assert(spoofRes.status === 200, `Expected 200 on Python project submit, got ${spoofRes.status}: ${JSON.stringify(spoofRes.raw)}`);
  const prog = spoofRes.body?.progress ?? spoofRes.body;
  assert(prog.status === 'submitted', `Expected status="submitted", got "${prog.status}"`);
  assert(prog.verification_source === 'client_reported', `Expected verification_source="client_reported", got "${prog.verification_source}"`);
  assert(prog.server_verified === false, `Expected server_verified=false, got ${prog.server_verified}`);
  assert(prog.completed_at == null, 'completed_at MUST be null before teacher review!');
  return 'status=submitted, verification_source=client_reported, server_verified=false';
});

await check('Admin project review workflow: needs_revision -> teacher_approved completion + audit log', async () => {
  const qRes = await api('/api/admin/project-submissions?status=submitted', { token: adminSession.token });
  assert(qRes.status === 200, `Expected 200 on review queue, got ${qRes.status}`);
  const items = Array.isArray(qRes.body) ? qRes.body : [];
  const target = items.find(
    (i) => i.submission?.project_slug === pyProjectSlug && i.submission?.student_id === student1.userId,
  );
  assert(target, `Submitted Python project not found in Admin Review Queue (found ${items.length} item(s))!`);
  const submissionId = target.submission.id;

  const rev1 = await api(`/api/admin/project-submissions/${submissionId}/review`, {
    method: 'POST',
    token: adminSession.token,
    body: {
      decision: 'needs_revision',
      teacher_feedback: 'Staging yoxlaması: calculate funksiyası 999999 qaytarır, real əməliyyatları yazın.',
    },
  });
  assert(rev1.status === 200, `Expected 200 on needs_revision, got ${rev1.status}: ${JSON.stringify(rev1.raw)}`);
  assert(rev1.body.submission?.status === 'needs_revision', `Expected needs_revision, got ${rev1.body.submission?.status}`);

  const rev2 = await api(`/api/admin/project-submissions/${submissionId}/review`, {
    method: 'POST',
    token: adminSession.token,
    body: {
      decision: 'completed',
      teacher_feedback: 'Staging yoxlaması: müəllim tərəfindən yoxlanıldı və təsdiqləndi!',
    },
  });
  assert(rev2.status === 200, `Expected 200 on teacher approval, got ${rev2.status}: ${JSON.stringify(rev2.raw)}`);
  assert(rev2.body.submission?.status === 'completed', `Expected completed, got ${rev2.body.submission?.status}`);
  assert(
    rev2.body.submission?.verification_source === 'teacher_approved',
    `Expected teacher_approved, got ${rev2.body.submission?.verification_source}`,
  );
  assert(Boolean(rev2.body.submission?.completed_at), 'Expected completed_at to be populated on teacher approval');

  const auditRes = await api('/api/admin/audit-logs?action=project.reviewed&limit=5', { token: adminSession.token });
  assert(auditRes.status === 200, `Expected 200 on audit logs, got ${auditRes.status}`);
  const logs = Array.isArray(auditRes.body) ? auditRes.body : [];
  assert(logs.some((l) => l.entity_id === submissionId), 'Expected project.reviewed audit log entry!');
  return 'needs_revision -> completed (teacher_approved) + immutable audit log';
});

// 7. Live PostgREST RLS & cross-student isolation + direct write denial
await check('RLS & cross-student isolation: Student 2 sees 0 rows of Student 1 & cannot write progress directly', async () => {
  const { data: s2Drafts, error: dErr } = await student2.client
    .from('student_code_drafts')
    .select('id, student_id');
  assert(!dErr, `Unexpected PostgREST error on student_code_drafts: ${dErr?.message}`);
  const leakedDraft = (s2Drafts ?? []).find((r) => r.student_id === student1.userId);
  assert(!leakedDraft, 'CRITICAL RLS LEAK: Student 2 read Student 1 draft!');

  const { data: s2Proj, error: pErr } = await student2.client
    .from('student_project_progress')
    .select('id, student_id');
  assert(!pErr, `Unexpected PostgREST error on student_project_progress: ${pErr?.message}`);
  const leakedProj = (s2Proj ?? []).find((r) => r.student_id === student1.userId);
  assert(!leakedProj, 'CRITICAL RLS LEAK: Student 2 read Student 1 project progress!');

  const { data: s2Sql, error: sqlErr } = await student2.client
    .from('sql_exercise_attempts')
    .select('id, student_id');
  assert(!sqlErr, `Unexpected PostgREST error on sql_exercise_attempts: ${sqlErr?.message}`);
  const leakedSql = (s2Sql ?? []).find((r) => r.student_id === student1.userId);
  assert(!leakedSql, 'CRITICAL RLS LEAK: Student 2 read Student 1 SQL attempts!');

  const { error: spoofInsertErr } = await student2.client.from('student_project_progress').insert({
    student_id: student2.userId,
    project_slug: 'calculator',
    validation_mode: 'auto_tests',
    status: 'completed',
    verification_source: 'teacher_approved',
  });
  assert(Boolean(spoofInsertErr), 'CRITICAL: Direct client INSERT into student_project_progress must be denied!');

  const { error: spoofSqlInsertErr } = await student2.client.from('sql_exercise_attempts').insert({
    student_id: student2.userId,
    exercise_slug: 'where-filter',
    dataset_id: 'academy_demo',
    submitted_sql: 'SELECT 1;',
    status: 'passed',
    is_passed: true,
    server_verified: true,
  });
  assert(Boolean(spoofSqlInsertErr), 'CRITICAL: Direct client INSERT into sql_exercise_attempts must be denied!');
  return '0 cross-student rows leaked, direct writes denied';
});

const failed = results.filter((r) => !r.ok);
if (failed.length > 0) {
  console.error(`\nFAILED: ${failed.length}/${results.length} authenticated staging checks failed.`);
  process.exit(1);
}
console.log(`\nPASSED: All ${results.length}/${results.length} authenticated staging & RLS checks succeeded!`);
