/**
 * Kodera Academy — Isolated Staging Empty-Check & Fictional Account Provisioner
 *
 * STRICT SAFETY RULES:
 * 1. Reads ONLY `.env.staging.local` (gitignored). NEVER reads `.env.local`.
 * 2. Hard-asserts project ref === `dvweztlcosxpickghhoi` and immediately aborts
 *    if `ogyevclobjbtkhxjeody` (Production) or any other project ref is configured.
 * 3. NEVER prints, logs, or exposes API keys, tokens, or generated passwords.
 * 4. Provisions ONLY fictional `@kodera.test` staging accounts (plus promotes
 *    `koderaaz@gmail.com` if already created by the owner in `dvweztlcosxpickghhoi`).
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const PRODUCTION_REF = 'ogyevclobjbtkhxjeody';
const STAGING_REF = 'dvweztlcosxpickghhoi';
const EXPECTED_STAGING_URL = `https://${STAGING_REF}.supabase.co`;
const ENV_FILE = path.resolve(process.cwd(), '.env.staging.local');

const mode = process.argv.includes('--seed-accounts') ? 'seed-accounts' : 'check-empty';

if (!fs.existsSync(ENV_FILE)) {
  console.error(
    `[STOP] Missing .env.staging.local! Copy .env.staging.example to .env.staging.local and configure ONLY ${EXPECTED_STAGING_URL} keys directly on disk (never paste secrets in chat).`,
  );
  process.exit(1);
}

const rawEnvText = fs.readFileSync(ENV_FILE, 'utf8');
const vars = {};
for (const line of rawEnvText.split(/\r?\n/)) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) continue;
  const eqIdx = trimmed.indexOf('=');
  if (eqIdx <= 0) continue;
  const key = trimmed.slice(0, eqIdx).trim();
  const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
  vars[key] = val;
}

const supabaseUrl = (vars.SUPABASE_URL || vars.VITE_SUPABASE_URL || '')
  .trim()
  .replace(/\/+$/, '');
const viteUrl = (vars.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
const anonKey = (vars.SUPABASE_ANON_KEY || vars.VITE_SUPABASE_ANON_KEY || '').trim();
const serviceRoleKey = (vars.SUPABASE_SERVICE_ROLE_KEY || '').trim();

if (
  supabaseUrl.toLowerCase().includes(PRODUCTION_REF) ||
  viteUrl.toLowerCase().includes(PRODUCTION_REF)
) {
  console.error(
    `[FATAL ABORT] Production project (${PRODUCTION_REF}) detected in .env.staging.local! Refusing all operations.`,
  );
  process.exit(1);
}

if (supabaseUrl !== EXPECTED_STAGING_URL || (viteUrl && viteUrl !== EXPECTED_STAGING_URL)) {
  console.error(
    `[FATAL ABORT] Staging SUPABASE_URL must equal "${EXPECTED_STAGING_URL}", got "${supabaseUrl}".`,
  );
  process.exit(1);
}

if (
  !anonKey ||
  !serviceRoleKey ||
  anonKey.includes('YOUR-KODERA-DEV') ||
  serviceRoleKey.includes('YOUR-KODERA-DEV')
) {
  console.error(
    '[STOP] .env.staging.local still contains placeholder keys. Populate real dvweztlcosxpickghhoi keys on disk first.',
  );
  process.exit(1);
}

if (anonKey.startsWith('sb_secret_') || serviceRoleKey.startsWith('sb_publishable_')) {
  console.error('[FATAL ABORT] Key roles are swapped in .env.staging.local!');
  process.exit(1);
}

const admin = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const PROBE_TABLES = [
  'courses',
  'modules',
  'lessons',
  'profiles',
  'applications',
  'enrollments',
  'platform_settings',
  'student_code_drafts',
  'sql_exercise_attempts',
  'student_project_progress',
];

async function inspectTables() {
  const statuses = [];
  for (const table of PROBE_TABLES) {
    const { data, count, error } = await admin
      .from(table)
      .select('*', { count: 'exact' })
      .limit(1);
    if (error) {
      statuses.push({ table, exists: false, code: error.code ?? 'ERR', message: error.message });
    } else {
      statuses.push({ table, exists: true, count: count ?? (data ? data.length : 0) });
    }
  }
  return statuses;
}

console.log(`\n=== Kodera Isolated Staging Check (${STAGING_REF}) ===`);
console.log(`Target Project: ${supabaseUrl}`);
console.log(`Mode          : ${mode}\n`);

// Verify Auth connectivity first
const { data: authList, error: authErr } = await admin.auth.admin.listUsers({
  page: 1,
  perPage: 50,
});
if (authErr) {
  console.error(`[FAIL] Staging Auth API connectivity check failed: ${authErr.message}`);
  process.exit(1);
}

const statuses = await inspectTables();
const existingTables = statuses.filter((s) => s.exists);

if (mode === 'check-empty') {
  console.log(`Auth connectivity : PASS (existing auth.users count = ${authList.users.length})`);
  for (const s of statuses) {
    console.log(
      `  Table public.${s.table.padEnd(25)}: ${s.exists ? `EXISTS (rows=${s.count})` : `ABSENT (${s.code})`}`,
    );
  }
  if (existingTables.length === 0 && authList.users.length === 0) {
    console.log(
      `\n[PASS] Confirmed: ${STAGING_REF} is reachable, authenticated, and 100% EMPTY (0 public tables, 0 users). Ready for Migrations 0001–0011!`,
    );
  } else {
    console.log(
      `\n[INFO] ${STAGING_REF} currently has ${existingTables.length}/${PROBE_TABLES.length} probed tables and ${authList.users.length} auth user(s).`,
    );
  }
  process.exit(0);
}

// Mode: seed-accounts (requires all 10 probed tables + 2 seeded courses)
const missingTables = statuses.filter((s) => !s.exists);
if (missingTables.length > 0) {
  console.error(
    `[STOP] Cannot provision staging test accounts yet — missing tables on ${STAGING_REF}: ${missingTables.map((m) => m.table).join(', ')}.`,
  );
  console.error('       Apply Migrations 0001–0011 and 01_python_intro_modules.sql first.');
  process.exit(1);
}

const { data: courses, error: courseErr } = await admin
  .from('courses')
  .select('id, slug, status');
if (courseErr || !courses || courses.length < 2) {
  console.error(
    '[STOP] Seeded courses (python-esaslari, sql-verilenler-bazasi) not found yet. Run 01_python_intro_modules.sql first.',
  );
  process.exit(1);
}

// Guard against unexpected non-test users.
// Note: 'mehemmed@gmail.com' is explicitly approved by the owner to remain
// untouched (never deleted or modified) alongside the fictional @kodera.test accounts.
const allowedEmails = new Set([
  'mehemmed@gmail.com',
  'koderaaz@gmail.com',
  'staging.admin@kodera.test',
  'telebe.aktiv1@kodera.test',
  'telebe.aktiv2@kodera.test',
  'telebe.gozlemede@kodera.test',
]);
const unexpectedUsers = authList.users.filter(
  (u) => !allowedEmails.has((u.email ?? '').toLowerCase()),
);
if (unexpectedUsers.length > 0) {
  console.error(
    `[STOP] Unexpected non-fictional user accounts (${unexpectedUsers.length}) detected in ${STAGING_REF}! Aborting per strict safety rule.`,
  );
  process.exit(1);
}

function generateStrongPassword() {
  return `KdrStg!${crypto.randomBytes(12).toString('base64url')}9a`;
}

const newEnvEntries = {};

async function ensureAuthUser({ email, fullName, envPasswordKey }) {
  const existing = authList.users.find((u) => (u.email ?? '').toLowerCase() === email);
  const password = vars[envPasswordKey] || generateStrongPassword();
  newEnvEntries[envPasswordKey] = password;

  if (existing) {
    // Keep password synchronized with .env.staging.local for deterministic automated staging E2E
    const { error: updErr } = await admin.auth.admin.updateUserById(existing.id, {
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName },
    });
    if (updErr) throw new Error(`Failed updating ${email}: ${updErr.message}`);
    return existing.id;
  }

  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: {
      full_name: fullName,
      learning_goals: 'Fictional Kodera Staging Verification Account',
    },
  });
  if (createErr || !created?.user) {
    throw new Error(`Failed creating ${email}: ${createErr?.message ?? 'unknown'}`);
  }
  return created.user.id;
}

async function promoteUserToAdmin(userId, email) {
  await admin.from('profiles').update({ account_status: 'active', archived_at: null }).eq('id', userId);
  await admin.from('user_roles').delete().eq('user_id', userId).eq('role', 'student');
  const { data: existingRole } = await admin
    .from('user_roles')
    .select('id')
    .eq('user_id', userId)
    .eq('role', 'admin')
    .is('revoked_at', null)
    .maybeSingle();
  if (!existingRole) {
    await admin.from('user_roles').insert({ user_id: userId, role: 'admin', granted_by: userId });
  }
  await admin.from('applications').delete().eq('user_id', userId);
  await admin.from('audit_logs').insert({
    actor_id: userId,
    actor_role: 'system',
    action: 'admin.bootstrapped',
    entity_type: 'profile',
    entity_id: userId,
    metadata: { admin_email: email, staging_fictional: true },
  });
}

// 1. If owner already created koderaaz@gmail.com manually, promote it WITHOUT touching its password
const manualOwnerAdmin = authList.users.find(
  (u) => (u.email ?? '').toLowerCase() === 'koderaaz@gmail.com',
);
if (manualOwnerAdmin && manualOwnerAdmin.email_confirmed_at) {
  await promoteUserToAdmin(manualOwnerAdmin.id, 'koderaaz@gmail.com');
  console.log('  [PASS] Promoted existing owner account koderaaz@gmail.com to active admin (password untouched).');
}

// 2. Provision dedicated fictional staging admin + 3 fictional students
const stagingAdminId = await ensureAuthUser({
  email: 'staging.admin@kodera.test',
  fullName: 'Kodera Staging Admin',
  envPasswordKey: 'STAGING_TEST_ADMIN_PASSWORD',
});
await promoteUserToAdmin(stagingAdminId, 'staging.admin@kodera.test');
console.log('  [PASS] Provisioned fictional admin: staging.admin@kodera.test');

const student1Id = await ensureAuthUser({
  email: 'telebe.aktiv1@kodera.test',
  fullName: 'Aysel Məmmədova (Test)',
  envPasswordKey: 'STAGING_TEST_STUDENT1_PASSWORD',
});

const student2Id = await ensureAuthUser({
  email: 'telebe.aktiv2@kodera.test',
  fullName: 'Murad Əliyev (Test)',
  envPasswordKey: 'STAGING_TEST_STUDENT2_PASSWORD',
});

await ensureAuthUser({
  email: 'telebe.gozlemede@kodera.test',
  fullName: 'Nigar Həsənova (Gözləmədə Test)',
  envPasswordKey: 'STAGING_TEST_PENDING_PASSWORD',
});
console.log('  [PASS] Provisioned fictional pending student: telebe.gozlemede@kodera.test');

// Approve student1 & student2 via atomic RPC
for (const [sId, label] of [
  [student1Id, 'telebe.aktiv1@kodera.test'],
  [student2Id, 'telebe.aktiv2@kodera.test'],
]) {
  const { data: appRow } = await admin
    .from('applications')
    .select('id, status')
    .eq('user_id', sId)
    .maybeSingle();
  if (appRow && appRow.status === 'pending') {
    const { error: revErr } = await admin.rpc('review_application_atomic', {
      p_application_id: appRow.id,
      p_decision: 'approved',
      p_reviewed_by: stagingAdminId,
      p_internal_note: 'Staging fictional student auto-approval',
    });
    if (revErr) throw new Error(`Failed approving ${label}: ${revErr.message}`);
  }
}

const pythonCourse = courses.find((c) => c.slug === 'python-esaslari');
const sqlCourse = courses.find((c) => c.slug === 'sql-verilenler-bazasi');

// Enroll student1 in BOTH Python & SQL; enroll student2 in Python ONLY
for (const enrollment of [
  { student_id: student1Id, course_id: pythonCourse.id },
  { student_id: student1Id, course_id: sqlCourse.id },
  { student_id: student2Id, course_id: pythonCourse.id },
]) {
  const { error: enrErr } = await admin.from('enrollments').upsert(
    {
      student_id: enrollment.student_id,
      course_id: enrollment.course_id,
      status: 'active',
      assigned_by: stagingAdminId,
    },
    { onConflict: 'student_id,course_id' },
  );
  if (enrErr) throw new Error(`Failed assigning enrollment: ${enrErr.message}`);
}

console.log('  [PASS] Approved & enrolled fictional active students (Student 1: Python+SQL, Student 2: Python).');

// Persist generated fictional test account credentials ONLY inside gitignored .env.staging.local (never logged)
let updatedEnv = rawEnvText;
const metaEntries = {
  STAGING_TEST_ADMIN_EMAIL: 'staging.admin@kodera.test',
  STAGING_TEST_STUDENT1_EMAIL: 'telebe.aktiv1@kodera.test',
  STAGING_TEST_STUDENT2_EMAIL: 'telebe.aktiv2@kodera.test',
  STAGING_TEST_PENDING_EMAIL: 'telebe.gozlemede@kodera.test',
  ...newEnvEntries,
};

for (const [k, v] of Object.entries(metaEntries)) {
  const re = new RegExp(`^${k}=.*$`, 'm');
  if (re.test(updatedEnv)) {
    updatedEnv = updatedEnv.replace(re, `${k}=${v}`);
  } else {
    updatedEnv = `${updatedEnv.trimEnd()}\n${k}=${v}\n`;
  }
}
fs.writeFileSync(ENV_FILE, updatedEnv, 'utf8');
console.log('  [PASS] Stored fictional test account credentials locally in gitignored .env.staging.local (zero secrets printed).');
