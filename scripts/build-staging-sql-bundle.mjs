/**
 * Kodera Academy — Staging SQL Bootstrap Bundle Builder
 *
 * Concatenates Migrations 0001–0011 in exact chronological order with an
 * automatic PostgreSQL safety guard at the top that ABORTS immediately if
 * executed on a database that already has existing user profiles (preventing
 * accidental execution on Production).
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MIGRATIONS_DIR = path.join(ROOT, 'supabase', 'migrations');
const OUT_DIR = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(ROOT, '.supabase', 'staging-sql-bundle');

const EXPECTED_MIGRATIONS = [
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

const actualFiles = fs
  .readdirSync(MIGRATIONS_DIR)
  .filter((f) => f.endsWith('.sql'))
  .sort();

if (JSON.stringify(actualFiles) !== JSON.stringify(EXPECTED_MIGRATIONS)) {
  console.error('[FAIL] Migration file list mismatch!');
  console.error('Expected:', EXPECTED_MIGRATIONS);
  console.error('Actual  :', actualFiles);
  process.exit(1);
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const header = `-- ============================================================================
-- KODERA ACADEMY — ISOLATED STAGING SCHEMA BOOTSTRAP (Migrations 0001–0011)
-- TARGET PROJECT ONLY: dvweztlcosxpickghhoi (kodera-dev)
-- STRICT RULE: DO NOT EXECUTE ON PRODUCTION (ogyevclobjbtkhxjeody)!
-- ============================================================================

-- SAFETY GUARD: Abort immediately if public.profiles already exists with rows!
DO $$
BEGIN
    IF to_regclass('public.profiles') IS NOT NULL THEN
        IF EXISTS (SELECT 1 FROM public.profiles LIMIT 1) THEN
            RAISE EXCEPTION 'SAFETY ABORT: Non-empty public.profiles detected! Refusing to run fresh staging bootstrap on a populated database.';
        END IF;
    END IF;
END
$$;

`;

const parts = [header];
for (const file of EXPECTED_MIGRATIONS) {
  const fullPath = path.join(MIGRATIONS_DIR, file);
  const sql = fs.readFileSync(fullPath, 'utf8');
  parts.push(
    `\n-- ============================================================================\n-- FILE: ${file}\n-- ============================================================================\n${sql.trim()}\n`,
  );
}

parts.push(`
-- ============================================================================
-- POST-MIGRATION SCHEMA VERIFICATION SUMMARY
-- ============================================================================
SELECT
    (SELECT count(*) FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE') AS public_table_count,
    to_regclass('public.student_code_drafts') IS NOT NULL AS has_student_code_drafts,
    to_regclass('public.sql_exercise_attempts') IS NOT NULL AS has_sql_exercise_attempts,
    to_regclass('public.student_project_progress') IS NOT NULL AS has_student_project_progress;
`);

const outMigrationsPath = path.join(OUT_DIR, '01_staging_migrations_0001_to_0011.sql');
fs.writeFileSync(outMigrationsPath, parts.join('\n'), 'utf8');

const seedSrc = path.join(ROOT, 'supabase', 'seeds', '01_python_intro_modules.sql');
const seedSql = fs.readFileSync(seedSrc, 'utf8');
const outSeedPath = path.join(OUT_DIR, '02_staging_fictional_courses_seed.sql');
fs.writeFileSync(
  outSeedPath,
  `-- ============================================================================
-- KODERA ACADEMY — STAGING FICTIONAL COURSE & MODULE SEED (ZERO STUDENT DATA)
-- TARGET PROJECT ONLY: dvweztlcosxpickghhoi (kodera-dev)
-- ============================================================================
${seedSql}`,
  'utf8',
);

console.log(`[PASS] Generated Staging Migrations Bundle (0001–0011): ${outMigrationsPath}`);
console.log(`[PASS] Generated Staging Fictional Courses Seed       : ${outSeedPath}`);
