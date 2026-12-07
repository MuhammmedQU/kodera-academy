/**
 * Kodera Academy — Isolated Staging SQL Migration & Seed Runner (`dvweztlcosxpickghhoi` ONLY)
 *
 * Uses the official Supabase Management API (`POST /v1/projects/dvweztlcosxpickghhoi/database/query`)
 * with a Personal Access Token from `.env.staging.local` (`SUPABASE_ACCESS_TOKEN`) or
 * `~/.supabase/access-token` (`npx supabase login`).
 *
 * STRICT SAFETY RULES:
 * 1. Target project ref is HARDCODED to `dvweztlcosxpickghhoi` (kodera-dev).
 * 2. Production ref (`ogyevclobjbtkhxjeody`) is explicitly blocklisted.
 * 3. Aborts before running migrations if `public.profiles` already exists with rows.
 * 4. NEVER prints or logs any token, key, or secret.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const PRODUCTION_REF = 'ogyevclobjbtkhxjeody';
const STAGING_REF = 'dvweztlcosxpickghhoi';
const ROOT = process.cwd();
const ENV_FILE = path.resolve(ROOT, '.env.staging.local');

const vars = {};
if (fs.existsSync(ENV_FILE)) {
  for (const line of fs.readFileSync(ENV_FILE, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
    vars[key] = val;
  }
}

const configuredUrl = (vars.SUPABASE_URL || vars.VITE_SUPABASE_URL || '').trim();
if (configuredUrl.toLowerCase().includes(PRODUCTION_REF)) {
  console.error(`[FATAL ABORT] Production ref (${PRODUCTION_REF}) found in .env.staging.local!`);
  process.exit(1);
}
if (configuredUrl && configuredUrl !== `https://${STAGING_REF}.supabase.co`) {
  console.error(`[FATAL ABORT] Expected https://${STAGING_REF}.supabase.co, got ${configuredUrl}`);
  process.exit(1);
}

let accessToken = (process.env.SUPABASE_ACCESS_TOKEN || vars.SUPABASE_ACCESS_TOKEN || '').trim();
if (!accessToken) {
  const cliTokenPath = path.join(os.homedir(), '.supabase', 'access-token');
  if (fs.existsSync(cliTokenPath)) {
    accessToken = fs.readFileSync(cliTokenPath, 'utf8').trim();
  }
}

if (!accessToken) {
  console.error(
    '[STOP] Missing Supabase Personal Access Token for Management API DDL execution.\n' +
      '       Either add SUPABASE_ACCESS_TOKEN=<your-sbp-token> to gitignored .env.staging.local,\n' +
      '       or run `npx supabase login`, OR run the 2 SQL files in .supabase/staging-sql-bundle/\n' +
      '       directly in the dvweztlcosxpickghhoi Supabase Dashboard SQL Editor.',
  );
  process.exit(1);
}

const ENDPOINT = `https://api.supabase.com/v1/projects/${STAGING_REF}/database/query`;

async function runSql(label, sql) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ query: sql }),
  });

  const text = await res.text();
  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const parsed = JSON.parse(text);
      message = parsed.message || parsed.error || message;
    } catch {
      // keep HTTP status only
    }
    throw new Error(`[${label}] SQL execution failed: ${message}`);
  }

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

const MIGRATIONS = [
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
];

console.log(`\n=== Kodera Isolated Staging SQL Runner (${STAGING_REF} ONLY) ===\n`);

// 1. Verify target database has zero populated public.profiles rows before bootstrapping
const preCheck = await runSql(
  'pre-check',
  `SELECT
     (SELECT count(*)::int FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE') AS public_tables,
     CASE WHEN to_regclass('public.profiles') IS NOT NULL
          THEN (SELECT count(*)::int FROM public.profiles)
          ELSE 0
     END AS profile_rows;`,
);

const preRow = Array.isArray(preCheck) ? preCheck[0] : null;
console.log(
  `  Pre-check: public_tables=${preRow?.public_tables ?? '?'}, profile_rows=${preRow?.profile_rows ?? '?'}`,
);

if (preRow && Number(preRow.profile_rows) > 0) {
  console.error(
    '[FATAL ABORT] Target database already has rows in public.profiles! Refusing to run fresh staging bootstrap.',
  );
  process.exit(1);
}

if (preRow && Number(preRow.public_tables) > 0) {
  console.error(
    `[STOP] Target database already has ${preRow.public_tables} public tables. Inspect state before re-running migrations 0001–0011.`,
  );
  process.exit(1);
}

// 2. Apply migrations 0001–0011 sequentially
for (const file of MIGRATIONS) {
  const fullPath = path.join(ROOT, 'supabase', 'migrations', file);
  const sql = fs.readFileSync(fullPath, 'utf8');
  await runSql(file, sql);
  console.log(`  [PASS] Applied migration ${file}`);
}

// 3. Apply fictional curriculum seed (zero user/student data)
const seedPath = path.join(ROOT, 'supabase', 'seeds', '01_python_intro_modules.sql');
const seedSql = fs.readFileSync(seedPath, 'utf8');
await runSql('01_python_intro_modules.sql', seedSql);
console.log('  [PASS] Applied fictional curriculum seed 01_python_intro_modules.sql');

// 4. Reload PostgREST schema cache and verify counts
await runSql('pgrst-reload', "NOTIFY pgrst, 'reload schema';");
const summary = await runSql(
  'post-check',
  `SELECT
     (SELECT count(*)::int FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE') AS public_tables,
     (SELECT count(*)::int FROM public.courses) AS courses,
     (SELECT count(*)::int FROM public.modules) AS modules,
     (SELECT count(*)::int FROM public.lessons) AS lessons,
     (SELECT count(*)::int FROM public.exercises) AS exercises,
     (SELECT count(*)::int FROM public.quizzes) AS quizzes,
     (SELECT count(*)::int FROM public.lesson_content_blocks) AS blocks,
     (SELECT count(*)::int FROM public.profiles) AS profiles,
     to_regclass('public.student_code_drafts') IS NOT NULL AS has_drafts,
     to_regclass('public.sql_exercise_attempts') IS NOT NULL AS has_sql_attempts,
     to_regclass('public.student_project_progress') IS NOT NULL AS has_project_progress;`,
);

console.log('\n  Post-migration verification:', JSON.stringify(Array.isArray(summary) ? summary[0] : summary));
console.log(`\n[PASS] Migrations 0001–0011 + fictional seed applied ONLY to ${STAGING_REF}!\n`);
