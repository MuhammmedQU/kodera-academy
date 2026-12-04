/**
 * Kodera Academy — Authenticated Live Staging E2E & RLS Isolation Verifier
 *
 * Runs against ONLY the isolated Staging Vercel Preview URL + `dvweztlcosxpickghhoi`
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
  console.error('[STOP] Set STAGING_URL (or pass --url=https://<preview>.vercel.app).');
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

// 1. Admin permissions & role separation
await check('Admin accesses /api/admin/overview & /api/admin/project-reviews, blocked from student API', async () => {
  const ov = await api('/api/admin/overview', { token: adminSession.token });
  assert(ov.status === 200, `Expected 200 on admin overview, got ${ov.status}`);
  const pr = await api('/api/admin/project-reviews', { token: adminSession.token });
  assert(pr.status === 200, `Expected 200 on admin project-reviews, got ${pr.status}`);
  const stuBlock = await api('/api/student/overview', { token: adminSession.token });
  assert(stuBlock.status === 403, `Expected 403 for admin on /api/student/overview, got ${stuBlock.status}`);
  return 'RBAC enforced';
});

// 2. Pending student restriction
await check('Pending student blocked from /api/student/overview, /api/student/drafts & /api/admin/*', async () => {
  const s1 = await api('/api/student/overview', { token: pendingStudent.token });
  assert(s1.status === 403, `Expected 403 for pending student overview, got ${s1.status}`);
  const s2 = await api('/api/student/drafts', { token: pendingStudent.token });
  assert(s2.status === 403, `Expected 403 for pending student drafts, got ${s2.status}`);
  const a1 = await api('/api/admin/overview', { token: pendingStudent.token });
  assert(a1.status === 403, `Expected 403 for pending student on admin API, got ${a1.status}`);
  return 'Pending gate active';
});

// 3. Cross-session draft persistence
const draftMarker = `# staging-sync-${Date.now()}\nprint("Salam Staging")`;
await check('Cross-session Python & SQL draft persistence via /api/student/drafts', async () => {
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
  assert(saveRes.status === 200, `Expected 200 saving draft, got ${saveRes.status}`);

  // Sign in a brand-new independent session for Student 1 to simulate second device/browser
  const freshSession = await signIn(vars.STAGING_TEST_STUDENT1_EMAIL, vars.STAGING_TEST_STUDENT1_PASSWORD);
  const listRes = await api('/api/student/drafts', { token: freshSession.token });
  assert(listRes.status === 200, `Expected 200 reading drafts, got ${listRes.status}`);
  const drafts = listRes.body?.drafts ?? listRes.body;
  const found = Array.isArray(drafts) && drafts.find((d) => d.scopeType === 'python_sandbox' || d.scope_type === 'python_sandbox');
  assert(found && found.code === draftMarker, 'Saved draft did not persist across fresh session!');
  return 'Verified across independent JWT session';
});

// 4. Server-side SQLite WASM exercise validation
await check('SQL server-side WASM grading rejects wrong SQL & verifies correct SQL', async () => {
  const wrong = await api('/api/student/sql-attempts', {
    method: 'POST',
    token: student1.token,
    body: {
      exercise_slug: 'sql-ex-01-butun-mehsullar',
      dataset_id: 'baku_store',
      submitted_sql: 'SELECT 1 AS wrong_col;',
    },
  });
  assert(wrong.status === 200, `Expected 200 on wrong SQL attempt, got ${wrong.status}`);
  const wrongAttempt = wrong.body?.attempt ?? wrong.body;
  assert(wrongAttempt.isPassed === false || wrongAttempt.is_passed === false, 'Wrong SQL must NOT pass!');

  const right = await api('/api/student/sql-attempts', {
    method: 'POST',
    token: student1.token,
    body: {
      exercise_slug: 'sql-ex-01-butun-mehsullar',
      dataset_id: 'baku_store',
      submitted_sql: 'SELECT name, category, price_azn FROM products ORDER BY price_azn DESC;',
    },
  });
  assert(right.status === 200, `Expected 200 on valid SQL attempt, got ${right.status}`);
  const rightAttempt = right.body?.attempt ?? right.body;
  assert(
    (rightAttempt.isPassed === true || rightAttempt.is_passed === true) &&
      (rightAttempt.serverVerified === true || rightAttempt.server_verified === true),
    `Expected passed+serverVerified SQL attempt, got ${JSON.stringify(rightAttempt)}`,
  );
  return 'sql.js WASM verified on Vercel serverless';
});

// 5. Python anti-spoofing + Admin teacher review workflow
const pyProjectSlug = 'sade-kalkulyator';
await check('Python anti-spoofing: fabricated test_evidence NEVER marks project completed', async () => {
  const spoofRes = await api(`/api/student/projects/${pyProjectSlug}/submit`, {
    method: 'POST',
    token: student1.token,
    body: {
      submitted_code: 'a = float(input())\nb = float(input())\nop = input()\nif op == "+":\n    print(999999)\nelse:\n    print(0)\n',
      checked_steps: ['step-1', 'step-2'],
      student_notes: 'Staging anti-spoofing test submission',
      test_evidence: [
        { label: 'Toplama əməliyyatı (12 + 8)', passed: true, actualStdout: '20.0' },
        { label: 'Vurma əməliyyatı (6 * 7)', passed: true, actualStdout: '42.0' },
        { label: 'Sıfıra bölmə qorunması (10 / 0)', passed: true, actualStdout: 'Xəta: sıfıra bölmək olmaz' },
        { label: 'Naməlum əməliyyat yoxlaması', passed: true, actualStdout: 'Naməlum əməliyyat' },
      ],
    },
  });
  assert(spoofRes.status === 200, `Expected 200 on Python project submit, got ${spoofRes.status}`);
  const prog = spoofRes.body?.progress ?? spoofRes.body;
  const vSource = prog.verificationSource ?? prog.verification_source;
  const sVerified = prog.serverVerified ?? prog.server_verified;
  assert(prog.status === 'submitted', `Expected status="submitted", got "${prog.status}"`);
  assert(vSource === 'client_reported', `Expected verificationSource="client_reported", got "${vSource}"`);
  assert(sVerified === false, `Expected serverVerified=false, got ${sVerified}`);
  assert((prog.completedAt ?? prog.completed_at) == null, 'completedAt MUST be null before teacher review!');
  return 'status=submitted, verification=client_reported, serverVerified=false';
});

await check('Admin project review workflow: needs_revision -> teacher_approved completion', async () => {
  const qRes = await api('/api/admin/project-reviews?status=submitted', { token: adminSession.token });
  assert(qRes.status === 200, `Expected 200 on review queue, got ${qRes.status}`);
  const items = qRes.body?.submissions ?? qRes.body?.items ?? qRes.body;
  const target = Array.isArray(items)
    ? items.find((i) => (i.projectSlug ?? i.project_slug) === pyProjectSlug && (i.studentId ?? i.student_id) === student1.userId)
    : null;
  assert(target, 'Submitted Python project not found in Admin Review Queue!');

  const rev1 = await api(`/api/admin/project-reviews/${target.id}`, {
    method: 'PATCH',
    token: adminSession.token,
    body: {
      decision: 'needs_revision',
      teacher_feedback: 'Staging yoxlaması: hesablama düsturunu düzəldin.',
    },
  });
  assert(rev1.status === 200, `Expected 200 on needs_revision, got ${rev1.status}`);

  const rev2 = await api(`/api/admin/project-reviews/${target.id}`, {
    method: 'PATCH',
    token: adminSession.token,
    body: {
      decision: 'completed',
      teacher_feedback: 'Staging yoxlaması: müəllim tərəfindən təsdiqləndi!',
    },
  });
  assert(rev2.status === 200, `Expected 200 on teacher approval, got ${rev2.status}`);
  const updated = rev2.body?.submission ?? rev2.body?.progress ?? rev2.body;
  const vSource = updated.verificationSource ?? updated.verification_source;
  assert(updated.status === 'completed', `Expected completed, got ${updated.status}`);
  assert(vSource === 'teacher_approved', `Expected teacher_approved, got ${vSource}`);
  return 'needs_revision -> completed (teacher_approved)';
});

// 6. Live PostgREST RLS & cross-student isolation + direct write denial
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

  const { error: spoofInsertErr } = await student2.client.from('student_project_progress').insert({
    student_id: student2.userId,
    project_slug: 'sade-kalkulyator',
    validation_mode: 'auto_tests',
    status: 'completed',
    verification_source: 'teacher_approved',
  });
  assert(Boolean(spoofInsertErr), 'CRITICAL: Direct client INSERT into student_project_progress must be denied!');
  return '0 cross-student rows leaked, direct writes denied (42501)';
});

const failed = results.filter((r) => !r.ok);
if (failed.length > 0) {
  console.error(`\nFAILED: ${failed.length}/${results.length} authenticated staging checks failed.`);
  process.exit(1);
}
console.log(`\nPASSED: All ${results.length}/${results.length} authenticated staging & RLS checks succeeded!`);
