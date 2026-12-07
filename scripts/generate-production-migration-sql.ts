/**
 * Kodera Academy — Production Pre-Flight, Curriculum Upsert & Post-Rollout SQL Generator
 *
 * Generates three reviewed, deterministic SQL files under `supabase/production/`:
 *   1. `01_production_preflight_readonly.sql`
 *      100% READ-ONLY diagnostic queries (migrations 0001-0010 prerequisites,
 *      Phase 2 table presence, baseline user/progress counts, Admin CMS custom
 *      content detection, and `modules.is_public` inspection).
 *   2. `02_production_curriculum_upsert_m1_to_m12.sql`
 *      Single atomic transaction (`BEGIN; ... COMMIT;`), ZERO `DELETE`/`DROP`/`TRUNCATE`,
 *      ZERO touches to `auth.users`, `profiles`, `user_roles`, `applications`,
 *      `enrollments`, `lesson_progress`, `exercise_attempts`, `quiz_attempts`,
 *      `quiz_attempt_answers`, `platform_settings`, or `audit_logs`.
 *      Uses batched multi-row `INSERT ... ON CONFLICT ... DO UPDATE` (1 statement per
 *      curriculum table) for fast execution, preserves existing Production `modules.is_public`,
 *      `status`, `lessons.slug`, and all Admin CMS custom courses/modules/lessons/blocks,
 *      pre-shifts Phase 1 Module 3 -> 4, soft-unpublishes the 2 legacy Phase 1 stub blocks,
 *      and idempotently shifts any custom Admin CMS blocks inside seeded lessons to
 *      `sort_order >= 10000` so `uq_lesson_blocks_order` never fails or loses data.
 *   3. `03_production_post_rollout_verify_readonly.sql`
 *      100% READ-ONLY post-rollout verification covering Migration 0011 RLS/grants,
 *      curriculum counts, Module 3/4 ordering, retired legacy stubs, zero orphaned FKs,
 *      and user/progress preservation against the Pre-Flight baseline.
 */

import fs from 'node:fs';
import path from 'node:path';
import { buildInitialSeedContent } from '../server/content/initialSeed.js';

function sqlStr(val: string | null | undefined): string {
  if (val === null || val === undefined) return 'NULL';
  return `'${val.replaceAll("'", "''")}'`;
}

function sqlJson(val: unknown): string {
  return `${sqlStr(JSON.stringify(val))}::jsonb`;
}

function assertUniqueIds(label: string, ids: string[]): void {
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) {
      throw new Error(`Duplicate UUID detected in ${label}: ${id}`);
    }
    seen.add(id);
  }
}

function sqlUuidArray(ids: string[]): string {
  const chunks: string[] = [];
  for (let i = 0; i < ids.length; i += 6) {
    chunks.push('    ' + ids.slice(i, i + 6).map((id) => `'${id}'`).join(', '));
  }
  return `ARRAY[\n${chunks.join(',\n')}\n]::uuid[]`;
}

const seed = buildInitialSeedContent();
const outDir = path.resolve(process.cwd(), 'supabase', 'production');
fs.mkdirSync(outDir, { recursive: true });

const seededCourseIds = seed.courses.map((c) => c.id);
const seededModuleIds = seed.modules.map((m) => m.id);
const seededLessonIds = seed.lessons.map((l) => l.id);
const seededExerciseIds = seed.exercises.map((e) => e.id);
const seededTestCases = seed.exercises.flatMap((e) => e.test_cases);
const seededQuizIds = seed.quizzes.map((q) => q.id);
const seededQuestions = seed.quizzes.flatMap((q) => q.questions);
const seededOptions = seededQuestions.flatMap((q) => q.options);
const seededBlockIds = seed.blocks.map((b) => b.id);

// Phase 1 initial seed (commit 0b8c338) identifiers detected by Production Pre-Flight:
// 1. Legacy Module 3 ('20000000-0000-4000-8000-000000000003', for/while loops) sat at
//    sort_order = 3 in Phase 1 and moves to sort_order = 4 in the 12-module curriculum
//    while new Module 3 ('20000000-0000-4000-8000-000000000005') takes sort_order = 3.
// 2. Two 2-line Phase 1 placeholder blocks ('63000000-0000-4000-8000-000000000001' and
//    '63000000-0000-4000-8000-000000000002') in lesson 'for-dovru-giris' must be kept
//    without deletion (ZERO DELETE) and retired via is_published = false.
const PYTHON_COURSE_ID = '10000000-0000-4000-8000-000000000001';
const LEGACY_PHASE1_LOOPS_MODULE_ID = '20000000-0000-4000-8000-000000000003';
const LEGACY_PHASE1_STUB_BLOCK_IDS = [
  '63000000-0000-4000-8000-000000000001',
  '63000000-0000-4000-8000-000000000002',
];
const knownSeedAndLegacyBlockIds = [...seededBlockIds, ...LEGACY_PHASE1_STUB_BLOCK_IDS];

assertUniqueIds('courses', seededCourseIds);
assertUniqueIds('modules', seededModuleIds);
assertUniqueIds('lessons', seededLessonIds);
assertUniqueIds('exercises', seededExerciseIds);
assertUniqueIds('exercise_test_cases', seededTestCases.map((tc) => tc.id));
assertUniqueIds('quizzes', seededQuizIds);
assertUniqueIds('quiz_questions', seededQuestions.map((q) => q.id));
assertUniqueIds('quiz_question_options', seededOptions.map((o) => o.id));
assertUniqueIds('lesson_content_blocks', seededBlockIds);
assertUniqueIds('known_seed_and_legacy_blocks', knownSeedAndLegacyBlockIds);

// ============================================================================
// 1. GENERATE: 01_production_preflight_readonly.sql (100% READ-ONLY)
//    Uses a single CTE + UNION ALL query so Supabase SQL Editor displays ALL
//    pre-flight checks together in one result table without needing partial runs.
// ============================================================================
const preflightLines: string[] = [
  '-- ============================================================================',
  '-- KODERA ACADEMY — PRODUCTION PRE-FLIGHT DIAGNOSTIC (100% READ-ONLY)',
  '-- Generated from server/content/initialSeed.ts',
  '-- SAFETY: Contains ONLY SELECT queries. Modifies ZERO rows and ZERO schema.',
  '-- Run in Supabase SQL Editor BEFORE Migration 0011 and BEFORE Curriculum Upsert.',
  '-- ============================================================================',
  '',
  'WITH seeded_refs AS (',
  '    SELECT',
  `        ${sqlUuidArray(seededCourseIds)} AS course_ids,`,
  `        ${sqlUuidArray(seededModuleIds)} AS module_ids,`,
  `        ${sqlUuidArray(seededLessonIds)} AS lesson_ids,`,
  `        ${sqlUuidArray(seededBlockIds)} AS block_ids,`,
  `        ${sqlUuidArray(LEGACY_PHASE1_STUB_BLOCK_IDS)} AS legacy_stub_block_ids`,
  ')',
  'SELECT',
  "    '1_schema_prerequisites' AS check_group,",
  '    jsonb_build_object(',
  "        'has_is_admin_fn', to_regprocedure('public.is_admin()') IS NOT NULL,",
  "        'has_is_active_student_fn', to_regprocedure('public.is_active_student()') IS NOT NULL,",
  "        'has_set_updated_at_fn', to_regprocedure('public.set_updated_at()') IS NOT NULL,",
  "        'has_admin_stats_fn', to_regprocedure('public.get_admin_dashboard_stats()') IS NOT NULL,",
  "        'has_rate_limit_fn', to_regprocedure('public.check_and_record_rate_limit(text,text,integer,integer)') IS NOT NULL,",
  "        'has_m11_student_code_drafts', to_regclass('public.student_code_drafts') IS NOT NULL,",
  "        'has_m11_sql_exercise_attempts', to_regclass('public.sql_exercise_attempts') IS NOT NULL,",
  "        'has_m11_student_project_progress', to_regclass('public.student_project_progress') IS NOT NULL,",
  "        'has_m11_exercises_dataset_key', EXISTS (",
  '            SELECT 1 FROM information_schema.columns',
  "             WHERE table_schema = 'public' AND table_name = 'exercises' AND column_name = 'dataset_key'",
  '        ),',
  "        'has_m11_sqlite_worker_enum', EXISTS (",
  '            SELECT 1 FROM pg_enum e JOIN pg_type t ON t.oid = e.enumtypid',
  "             WHERE t.typname = 'exercise_execution_mode' AND e.enumlabel = 'sqlite_worker'",
  '        )',
  '    ) AS result',
  'UNION ALL',
  'SELECT',
  "    '2_user_and_progress_baseline',",
  '    jsonb_build_object(',
  "        'auth_users_count', (SELECT count(*)::int FROM auth.users),",
  "        'profiles_count', (SELECT count(*)::int FROM public.profiles),",
  "        'active_admins_count', (SELECT count(*)::int FROM public.user_roles WHERE revoked_at IS NULL AND role = 'admin'),",
  "        'active_student_roles_count', (SELECT count(*)::int FROM public.user_roles WHERE revoked_at IS NULL AND role = 'student'),",
  "        'applications_count', (SELECT count(*)::int FROM public.applications),",
  "        'enrollments_count', (SELECT count(*)::int FROM public.enrollments),",
  "        'lesson_progress_count', (SELECT count(*)::int FROM public.lesson_progress),",
  "        'completed_lessons_count', (SELECT count(*)::int FROM public.lesson_progress WHERE status = 'completed'),",
  "        'exercise_attempts_count', (SELECT count(*)::int FROM public.exercise_attempts),",
  "        'quiz_attempts_count', (SELECT count(*)::int FROM public.quiz_attempts),",
  "        'quiz_attempt_answers_count', (SELECT count(*)::int FROM public.quiz_attempt_answers),",
  "        'audit_logs_count', (SELECT count(*)::int FROM public.audit_logs)",
  '    )',
  'UNION ALL',
  'SELECT',
  "    '3_active_admins_and_settings',",
  '    jsonb_build_object(',
  "        'active_admins', (",
  '            SELECT coalesce(jsonb_agg(jsonb_build_object(',
  "                'email', p.email, 'account_status', p.account_status, 'role', ur.role",
  "            ) ORDER BY ur.granted_at ASC), '[]'::jsonb)",
  '              FROM public.user_roles ur',
  '              JOIN public.profiles p ON p.id = ur.user_id',
  "             WHERE ur.revoked_at IS NULL AND ur.role = 'admin'",
  '        ),',
  "        'platform_settings', (",
  '            SELECT to_jsonb(s)',
  '              FROM (SELECT academy_name, contact_email, registration_enabled, default_public_modules_count FROM public.platform_settings LIMIT 1) s',
  '        )',
  '    )',
  'UNION ALL',
  'SELECT',
  "    '4_curriculum_baseline',",
  '    jsonb_build_object(',
  "        'courses_count', (SELECT count(*)::int FROM public.courses),",
  "        'modules_count', (SELECT count(*)::int FROM public.modules),",
  "        'lessons_count', (SELECT count(*)::int FROM public.lessons),",
  "        'exercises_count', (SELECT count(*)::int FROM public.exercises),",
  "        'exercise_solutions_count', (SELECT count(*)::int FROM public.exercise_solutions),",
  "        'exercise_test_cases_count', (SELECT count(*)::int FROM public.exercise_test_cases),",
  "        'quizzes_count', (SELECT count(*)::int FROM public.quizzes),",
  "        'quiz_questions_count', (SELECT count(*)::int FROM public.quiz_questions),",
  "        'quiz_question_options_count', (SELECT count(*)::int FROM public.quiz_question_options),",
  "        'lesson_content_blocks_count', (SELECT count(*)::int FROM public.lesson_content_blocks),",
  "        'courses_and_modules', (",
  '            SELECT coalesce(jsonb_agg(to_jsonb(cm)), \'[]\'::jsonb)',
  '              FROM (',
  '                SELECT c.slug AS course_slug, c.estimated_duration_minutes, m.sort_order AS module_order,',
  '                       m.slug AS module_slug, m.is_public, m.status AS module_status, count(l.id)::int AS lesson_count',
  '                  FROM public.courses c',
  '                  LEFT JOIN public.modules m ON m.course_id = c.id',
  '                  LEFT JOIN public.lessons l ON l.module_id = m.id',
  '                 GROUP BY c.slug, c.estimated_duration_minutes, m.sort_order, m.slug, m.is_public, m.status',
  '                 ORDER BY c.slug, m.sort_order',
  '              ) cm',
  '        )',
  '    )',
  'UNION ALL',
  'SELECT',
  "    '5_custom_cms_content',",
  '    jsonb_build_object(',
  "        'custom_courses_count', (SELECT count(*)::int FROM public.courses, seeded_refs WHERE NOT (id = ANY(course_ids))),",
  "        'custom_modules_count', (SELECT count(*)::int FROM public.modules, seeded_refs WHERE NOT (id = ANY(module_ids))),",
  "        'custom_lessons_count', (SELECT count(*)::int FROM public.lessons, seeded_refs WHERE NOT (id = ANY(lesson_ids))),",
  "        'custom_blocks_inside_seeded_lessons_count', (",
  '            SELECT count(*)::int FROM public.lesson_content_blocks, seeded_refs',
  '             WHERE lesson_id = ANY(lesson_ids)',
  '               AND NOT (id = ANY(block_ids))',
  '               AND NOT (id = ANY(legacy_stub_block_ids))',
  '        ),',
  "        'legacy_phase1_stub_blocks_total_count', (",
  '            SELECT count(*)::int FROM public.lesson_content_blocks, seeded_refs',
  '             WHERE id = ANY(legacy_stub_block_ids)',
  '        ),',
  "        'legacy_phase1_stub_blocks_published_count', (",
  '            SELECT count(*)::int FROM public.lesson_content_blocks, seeded_refs',
  '             WHERE id = ANY(legacy_stub_block_ids) AND is_published = true',
  '        ),',
  "        'legacy_module3_needs_preshift', EXISTS (",
  '            SELECT 1 FROM public.modules',
  `             WHERE id = '${LEGACY_PHASE1_LOOPS_MODULE_ID}' AND sort_order = 3`,
  '        ),',
  "        'custom_modules_detail', (",
  '            SELECT coalesce(jsonb_agg(jsonb_build_object(',
  "                'course_slug', c.slug, 'module_id', m.id, 'module_slug', m.slug, 'sort_order', m.sort_order, 'status', m.status",
  "            ) ORDER BY c.slug, m.sort_order), '[]'::jsonb)",
  '              FROM public.modules m',
  '              JOIN public.courses c ON c.id = m.course_id',
  '              CROSS JOIN seeded_refs',
  '             WHERE NOT (m.id = ANY(module_ids))',
  '        ),',
  "        'custom_lessons_detail', (",
  '            SELECT coalesce(jsonb_agg(jsonb_build_object(',
  "                'module_slug', m.slug, 'lesson_id', l.id, 'lesson_slug', l.slug, 'sort_order', l.sort_order, 'status', l.status",
  "            ) ORDER BY m.slug, l.sort_order), '[]'::jsonb)",
  '              FROM public.lessons l',
  '              JOIN public.modules m ON m.id = l.module_id',
  '              CROSS JOIN seeded_refs',
  '             WHERE NOT (l.id = ANY(lesson_ids))',
  '        ),',
  "        'custom_blocks_detail', (",
  '            SELECT coalesce(jsonb_agg(jsonb_build_object(',
  "                'lesson_slug', l.slug, 'block_id', b.id, 'block_type', b.block_type, 'sort_order', b.sort_order, 'title', b.title",
  "            ) ORDER BY l.slug, b.sort_order), '[]'::jsonb)",
  '              FROM public.lesson_content_blocks b',
  '              JOIN public.lessons l ON l.id = b.lesson_id',
  '              CROSS JOIN seeded_refs',
  '             WHERE b.lesson_id = ANY(lesson_ids)',
  '               AND NOT (b.id = ANY(block_ids))',
  '               AND NOT (b.id = ANY(legacy_stub_block_ids))',
  '        )',
  '    );',
  '',
];

const preflightPath = path.join(outDir, '01_production_preflight_readonly.sql');
fs.writeFileSync(preflightPath, preflightLines.join('\n'), 'utf8');

// Ensure existing Phase 1 module '20000000-0000-4000-8000-000000000003' (sort_order = 4)
// also precedes new Module 3 ('20000000-0000-4000-8000-000000000005', sort_order = 3)
// inside VALUES as belt-and-suspenders defense alongside Guard 0a_2.
const orderedModulesForUpsert = [...seed.modules].sort((a, b) => {
  if (a.id === LEGACY_PHASE1_LOOPS_MODULE_ID && b.id === '20000000-0000-4000-8000-000000000005') {
    return -1;
  }
  if (b.id === LEGACY_PHASE1_LOOPS_MODULE_ID && a.id === '20000000-0000-4000-8000-000000000005') {
    return 1;
  }
  return 0;
});

// ============================================================================
// 2. GENERATE: 02_production_curriculum_upsert_m1_to_m12.sql (ATOMIC, ZERO-DELETE)
// ============================================================================
const upsertLines: string[] = [
  '-- ============================================================================',
  '-- KODERA ACADEMY — PRODUCTION CURRICULUM UPSERT (Modules 1–12 + SQL students_demo)',
  '-- Generated from server/content/initialSeed.ts',
  '-- ============================================================================',
  '-- SAFETY GUARANTEES:',
  '--   1. Single atomic transaction (BEGIN ... COMMIT): all-or-nothing.',
  '--   2. ZERO DELETE, ZERO TRUNCATE, ZERO DROP statements.',
  '--   3. ZERO modifications to auth.users, profiles, user_roles, applications,',
  '--      enrollments, lesson_progress, exercise_attempts, quiz_attempts,',
  '--      quiz_attempt_answers, platform_settings, or audit_logs.',
  '--   4. 100% IDEMPOTENT: safe to run multiple times with identical end state.',
  '--   5. Preserves existing Production modules.is_public, status, lessons.slug,',
  '--      and all Admin CMS custom courses, modules, lessons, and custom blocks.',
  '--   6. Pre-shifts Phase 1 Module 3 (loops) from sort_order 3 -> 4 before inserting',
  '--      new Module 3, and retires the 2 legacy Phase 1 stub blocks via is_published=false.',
  '-- PREREQUISITE:',
  '--   Run 01_production_preflight_readonly.sql AND Migration 0011 FIRST.',
  '-- ============================================================================',
  '',
  'BEGIN;',
  '',
  '-- Defer lesson_content_blocks (lesson_id, locale, sort_order) uniqueness until COMMIT',
  '-- so inserting new blocks mid-lesson shifts existing sort_orders cleanly with ZERO DELETEs.',
  'SET CONSTRAINTS public.uq_lesson_blocks_order DEFERRED;',
  '',
  '-- ----------------------------------------------------------------------------',
  '-- 0a. Admin CMS Custom Module Preservation Guard (idempotent)',
  '--     Any non-seeded Admin CMS module inside a seeded course shifts safely to',
  '--     sort_order >= 1000 so uq_modules_active_sort_order never collides with',
  '--     Modules 10-12. Subsequent runs match 0 rows (sort_order < 1000 is false).',
  '-- ----------------------------------------------------------------------------',
  'UPDATE public.modules',
  '   SET sort_order = sort_order + 1000',
  ` WHERE course_id = ANY(${sqlUuidArray(seededCourseIds)})`,
  `   AND NOT (id = ANY(${sqlUuidArray(seededModuleIds)}))`,
  '   AND sort_order < 1000;',
  '',
  '-- ----------------------------------------------------------------------------',
  '-- 0a_2. Phase 1 Legacy Module 3 -> 4 Pre-Shift Guard (idempotent)',
  `--       In Phase 1 seed (0b8c338), module '${LEGACY_PHASE1_LOOPS_MODULE_ID}'`,
  '--       (Dövrlər / for & while) occupied sort_order = 3. In the 12-module',
  '--       curriculum it moves to sort_order = 4 while new Module 3',
  "--       ('20000000-0000-4000-8000-000000000005') takes sort_order = 3.",
  '--       Because uq_modules_active_sort_order is a non-deferrable partial unique',
  '--       index, pre-shifting 3 -> 4 BEFORE INSERT prevents duplicate key errors.',
  '--       Subsequent runs match 0 rows (sort_order = 3 is false).',
  '-- ----------------------------------------------------------------------------',
  'UPDATE public.modules',
  '   SET sort_order = 4',
  ` WHERE id = '${LEGACY_PHASE1_LOOPS_MODULE_ID}'`,
  `   AND course_id = '${PYTHON_COURSE_ID}'`,
  '   AND sort_order = 3',
  '   AND NOT EXISTS (',
  '       SELECT 1 FROM public.modules m2',
  `        WHERE m2.course_id = '${PYTHON_COURSE_ID}'`,
  '          AND m2.sort_order = 4',
  "          AND m2.status <> 'archived'",
  '   );',
  '',
  '-- ----------------------------------------------------------------------------',
  '-- 0b. Admin CMS Custom Lesson Preservation Guard (idempotent)',
  '--     Any non-seeded Admin CMS lesson inside a seeded module shifts safely to',
  '--     sort_order >= 1000 so uq_lessons_active_sort_order never collides.',
  '--     Subsequent runs match 0 rows (sort_order < 1000 is false).',
  '-- ----------------------------------------------------------------------------',
  'UPDATE public.lessons',
  '   SET sort_order = sort_order + 1000',
  ` WHERE module_id = ANY(${sqlUuidArray(seededModuleIds)})`,
  `   AND NOT (id = ANY(${sqlUuidArray(seededLessonIds)}))`,
  '   AND sort_order < 1000;',
  '',
  '-- ----------------------------------------------------------------------------',
  '-- 0c_1. Phase 1 Legacy Stub Blocks Soft-Unpublish Guard (idempotent, ZERO DELETE)',
  '--       Retires the two 2-line Phase 1 placeholder blocks in lesson',
  "--       'for-dovru-giris' ('63000000-0000-4000-8000-000000000001' and",
  "--       '63000000-0000-4000-8000-000000000002') without deleting them:",
  '--       sets is_published = false and parks sort_order >= 20000 so they neither',
  '--       render as duplicate trailing blocks nor collide with uq_lesson_blocks_order.',
  '--       Subsequent runs match 0 rows.',
  '-- ----------------------------------------------------------------------------',
  'UPDATE public.lesson_content_blocks',
  '   SET is_published = false,',
  '       sort_order = CASE',
  '           WHEN sort_order < 20000 THEN sort_order + 20000',
  '           ELSE sort_order',
  '       END',
  ` WHERE id = ANY(${sqlUuidArray(LEGACY_PHASE1_STUB_BLOCK_IDS)})`,
  '   AND (is_published = true OR sort_order < 20000);',
  '',
  '-- ----------------------------------------------------------------------------',
  '-- 0c_2. Admin CMS Custom Block Preservation Guard (idempotent)',
  '--       Any genuine Admin CMS custom block inside a seeded lesson stays',
  '--       published and shifts safely to sort_order >= 10000.',
  '--       Subsequent runs match 0 rows (sort_order < 10000 is false).',
  '-- ----------------------------------------------------------------------------',
  'UPDATE public.lesson_content_blocks',
  '   SET sort_order = sort_order + 10000',
  ` WHERE lesson_id = ANY(${sqlUuidArray(seededLessonIds)})`,
  `   AND NOT (id = ANY(${sqlUuidArray(knownSeedAndLegacyBlockIds)}))`,
  '   AND sort_order < 10000;',
  '',
  '-- ----------------------------------------------------------------------------',
  '-- 1. Courses (preserves existing status, published_at, archived_at, cover_image_path)',
  '-- ----------------------------------------------------------------------------',
  'INSERT INTO public.courses (id, slug, locale, title, subtitle, description, learning_objectives, target_audience, programming_language, difficulty, estimated_duration_minutes, sort_order, status, published_at)',
  'VALUES',
  seed.courses
    .map(
      (c) =>
        `  (${sqlStr(c.id)}, ${sqlStr(c.slug)}, ${sqlStr(c.locale)}, ${sqlStr(c.title)}, ${sqlStr(c.subtitle)}, ${sqlStr(c.description)}, ${sqlJson(c.learning_objectives)}, ${sqlStr(c.target_audience)}, ${sqlStr(c.programming_language)}, ${sqlStr(c.difficulty)}, ${c.estimated_duration_minutes}, ${c.sort_order}, ${sqlStr(c.status)}, now())`,
    )
    .join(',\n'),
  'ON CONFLICT (id) DO UPDATE SET',
  '    title = EXCLUDED.title,',
  '    subtitle = EXCLUDED.subtitle,',
  '    description = EXCLUDED.description,',
  '    learning_objectives = EXCLUDED.learning_objectives,',
  '    target_audience = EXCLUDED.target_audience,',
  '    estimated_duration_minutes = EXCLUDED.estimated_duration_minutes,',
  '    sort_order = EXCLUDED.sort_order;',
  '',
  '-- ----------------------------------------------------------------------------',
  '-- 2. Modules (preserves existing Production is_public & status toggles)',
  '-- ----------------------------------------------------------------------------',
  'INSERT INTO public.modules (id, course_id, slug, title, description, sort_order, is_public, status)',
  'VALUES',
  orderedModulesForUpsert
    .map(
      (m) =>
        `  (${sqlStr(m.id)}, ${sqlStr(m.course_id)}, ${sqlStr(m.slug)}, ${sqlStr(m.title)}, ${sqlStr(m.description)}, ${m.sort_order}, ${m.is_public ? 'true' : 'false'}, ${sqlStr(m.status)})`,
    )
    .join(',\n'),
  'ON CONFLICT (id) DO UPDATE SET',
  '    title = EXCLUDED.title,',
  '    description = EXCLUDED.description,',
  '    sort_order = EXCLUDED.sort_order;',
  '',
  '-- ----------------------------------------------------------------------------',
  '-- 3. Lessons (preserves existing slugs/URLs, status, and published_at)',
  '-- ----------------------------------------------------------------------------',
  'INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)',
  'VALUES',
  seed.lessons
    .map(
      (l) =>
        `  (${sqlStr(l.id)}, ${sqlStr(l.module_id)}, ${sqlStr(l.slug)}, ${sqlStr(l.title)}, ${sqlStr(l.summary)}, ${l.estimated_minutes}, ${l.sort_order}, ${sqlStr(l.status)}, now())`,
    )
    .join(',\n'),
  'ON CONFLICT (id) DO UPDATE SET',
  '    title = EXCLUDED.title,',
  '    summary = EXCLUDED.summary,',
  '    estimated_minutes = EXCLUDED.estimated_minutes,',
  '    sort_order = EXCLUDED.sort_order;',
  '',
  '-- ----------------------------------------------------------------------------',
  '-- 4. Exercises, Reference Solutions & Visible/Hidden Test Cases',
  '-- ----------------------------------------------------------------------------',
  'INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, sort_order, status)',
  'VALUES',
];

const exSeqPerLesson = new Map<string, number>();
upsertLines.push(
  seed.exercises
    .map((ex) => {
      const nextSeq = (exSeqPerLesson.get(ex.lesson_id) ?? 0) + 1;
      exSeqPerLesson.set(ex.lesson_id, nextSeq);
      return `  (${sqlStr(ex.id)}, ${sqlStr(ex.lesson_id)}, ${sqlStr(ex.locale)}, ${sqlStr(ex.title)}, ${sqlStr(ex.instructions)}, ${sqlStr(ex.programming_language)}, ${sqlStr(ex.starter_code)}, ${sqlJson(ex.hints)}, ${sqlStr(ex.execution_mode)}, ${ex.time_limit_ms}, ${ex.max_output_chars}, ${nextSeq}, 'published')`;
    })
    .join(',\n'),
  'ON CONFLICT (id) DO UPDATE SET',
  '    title = EXCLUDED.title,',
  '    instructions = EXCLUDED.instructions,',
  '    programming_language = EXCLUDED.programming_language,',
  '    starter_code = EXCLUDED.starter_code,',
  '    hints = EXCLUDED.hints,',
  '    execution_mode = EXCLUDED.execution_mode,',
  '    time_limit_ms = EXCLUDED.time_limit_ms,',
  '    max_output_chars = EXCLUDED.max_output_chars,',
  '    sort_order = EXCLUDED.sort_order;',
  '',
  'INSERT INTO public.exercise_solutions (exercise_id, solution_code)',
  'VALUES',
  seed.exercises.map((ex) => `  (${sqlStr(ex.id)}, ${sqlStr(ex.solution_code)})`).join(',\n'),
  'ON CONFLICT (exercise_id) DO UPDATE SET',
  '    solution_code = EXCLUDED.solution_code;',
  '',
  'INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)',
  'VALUES',
  seededTestCases
    .map(
      (tc) =>
        `  (${sqlStr(tc.id)}, ${sqlStr(tc.exercise_id)}, ${sqlStr(tc.label)}, ${sqlStr(tc.stdin_input)}, ${sqlStr(tc.expected_stdout)}, ${sqlStr(tc.assertion_code)}, ${tc.is_hidden ? 'true' : 'false'}, ${tc.sort_order})`,
    )
    .join(',\n'),
  'ON CONFLICT (id) DO UPDATE SET',
  '    label = EXCLUDED.label,',
  '    stdin_input = EXCLUDED.stdin_input,',
  '    expected_stdout = EXCLUDED.expected_stdout,',
  '    assertion_code = EXCLUDED.assertion_code,',
  '    is_hidden = EXCLUDED.is_hidden,',
  '    sort_order = EXCLUDED.sort_order;',
  '',
  '-- ----------------------------------------------------------------------------',
  '-- 5. Quizzes, Questions & Options (preserves every existing UUID)',
  '-- ----------------------------------------------------------------------------',
  'INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)',
  'VALUES',
  seed.quizzes
    .map(
      (qz) =>
        `  (${sqlStr(qz.id)}, ${sqlStr(qz.lesson_id)}, ${sqlStr(qz.locale)}, ${sqlStr(qz.title)}, ${sqlStr(qz.description)}, ${qz.passing_score_percent}, ${qz.max_attempts ?? 'NULL'}, ${sqlStr(qz.status)})`,
    )
    .join(',\n'),
  'ON CONFLICT (id) DO UPDATE SET',
  '    title = EXCLUDED.title,',
  '    description = EXCLUDED.description,',
  '    passing_score_percent = EXCLUDED.passing_score_percent,',
  '    max_attempts = EXCLUDED.max_attempts;',
  '',
  'INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)',
  'VALUES',
  seededQuestions
    .map(
      (q) =>
        `  (${sqlStr(q.id)}, ${sqlStr(q.quiz_id)}, ${sqlStr(q.question_type)}, ${sqlStr(q.prompt)}, ${sqlStr(q.code_snippet)}, ${sqlStr(q.code_language)}, ${sqlStr(q.explanation)}, ${q.points}, ${q.sort_order})`,
    )
    .join(',\n'),
  'ON CONFLICT (id) DO UPDATE SET',
  '    question_type = EXCLUDED.question_type,',
  '    prompt = EXCLUDED.prompt,',
  '    code_snippet = EXCLUDED.code_snippet,',
  '    code_language = EXCLUDED.code_language,',
  '    explanation = EXCLUDED.explanation,',
  '    points = EXCLUDED.points,',
  '    sort_order = EXCLUDED.sort_order;',
  '',
  'INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)',
  'VALUES',
  seededOptions
    .map(
      (o) =>
        `  (${sqlStr(o.id)}, ${sqlStr(o.question_id)}, ${sqlStr(o.option_text)}, ${o.is_correct ? 'true' : 'false'}, ${o.sort_order})`,
    )
    .join(',\n'),
  'ON CONFLICT (id) DO UPDATE SET',
  '    option_text = EXCLUDED.option_text,',
  '    is_correct = EXCLUDED.is_correct,',
  '    sort_order = EXCLUDED.sort_order;',
  '',
  '-- ----------------------------------------------------------------------------',
  '-- 6. Ordered Lesson Content Blocks (DEFERRED uniqueness -> ZERO DELETEs)',
  '-- ----------------------------------------------------------------------------',
  'INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)',
  'VALUES',
  seed.blocks
    .map(
      (b) =>
        `  (${sqlStr(b.id)}, ${sqlStr(b.lesson_id)}, ${sqlStr(b.locale)}, ${sqlStr(b.block_type)}, ${b.sort_order}, ${sqlStr(b.title)}, ${sqlJson(b.content)}, ${sqlStr(b.exercise_id)}, ${sqlStr(b.quiz_id)}, ${b.is_published ? 'true' : 'false'})`,
    )
    .join(',\n'),
  'ON CONFLICT (id) DO UPDATE SET',
  '    block_type = EXCLUDED.block_type,',
  '    sort_order = EXCLUDED.sort_order,',
  '    title = EXCLUDED.title,',
  '    content = EXCLUDED.content,',
  '    exercise_id = EXCLUDED.exercise_id,',
  '    quiz_id = EXCLUDED.quiz_id,',
  '    is_published = EXCLUDED.is_published;',
  '',
  'COMMIT;',
  '',
  '-- ----------------------------------------------------------------------------',
  '-- 7. Post-Upsert Verification Summary (compare user/progress counts to Pre-Flight)',
  '-- ----------------------------------------------------------------------------',
  'SELECT',
  "    'post_upsert_summary' AS check_group,",
  '    (SELECT count(*)::int FROM auth.users) AS auth_users_count,',
  '    (SELECT count(*)::int FROM public.profiles) AS profiles_count,',
  '    (SELECT count(*)::int FROM public.enrollments) AS enrollments_count,',
  '    (SELECT count(*)::int FROM public.lesson_progress) AS lesson_progress_count,',
  '    (SELECT count(*)::int FROM public.exercise_attempts) AS exercise_attempts_count,',
  '    (SELECT count(*)::int FROM public.quiz_attempts) AS quiz_attempts_count,',
  '    (SELECT count(*)::int FROM public.quiz_attempt_answers) AS quiz_attempt_answers_count,',
  "    (SELECT estimated_duration_minutes FROM public.courses WHERE slug = 'python-esaslari') AS python_duration_minutes,",
  '    (SELECT count(*)::int FROM public.modules) AS total_modules,',
  '    (SELECT count(*)::int FROM public.lessons) AS total_lessons,',
  '    (SELECT count(*)::int FROM public.exercises) AS total_exercises,',
  '    (SELECT count(*)::int FROM public.exercise_test_cases) AS total_test_cases,',
  '    (SELECT count(*)::int FROM public.quizzes) AS total_quizzes,',
  '    (SELECT count(*)::int FROM public.quiz_questions) AS total_quiz_questions,',
  '    (SELECT count(*)::int FROM public.quiz_question_options) AS total_quiz_options,',
  '    (SELECT count(*)::int FROM public.lesson_content_blocks WHERE is_published = true) AS published_content_blocks,',
  `    (SELECT count(*)::int FROM public.lesson_content_blocks WHERE id = ANY(${sqlUuidArray(LEGACY_PHASE1_STUB_BLOCK_IDS)}) AND is_published = false) AS retired_legacy_stub_blocks,`,
  '    (SELECT count(*)::int FROM public.lesson_content_blocks) AS total_content_blocks,',
  `    (SELECT slug FROM public.modules WHERE course_id = '${PYTHON_COURSE_ID}' AND sort_order = 3 AND status <> 'archived') AS python_module_3_slug,`,
  `    (SELECT slug FROM public.modules WHERE course_id = '${PYTHON_COURSE_ID}' AND sort_order = 4 AND status <> 'archived') AS python_module_4_slug;`,
  '',
);

const upsertPath = path.join(outDir, '02_production_curriculum_upsert_m1_to_m12.sql');
fs.writeFileSync(upsertPath, upsertLines.join('\n'), 'utf8');

// ============================================================================
// 3. GENERATE: 03_production_post_rollout_verify_readonly.sql (100% READ-ONLY)
// ============================================================================
const pythonCourse = seed.courses.find((c) => c.id === PYTHON_COURSE_ID);
if (!pythonCourse) {
  throw new Error(`Python course (${PYTHON_COURSE_ID}) missing from initialSeed.`);
}

const postVerifyLines: string[] = [
  '-- ============================================================================',
  '-- KODERA ACADEMY — PRODUCTION POST-ROLLOUT VERIFICATION (100% READ-ONLY)',
  '-- Generated from server/content/initialSeed.ts',
  '-- SAFETY: Contains ONLY SELECT queries. Modifies ZERO rows and ZERO schema.',
  '-- Run AFTER Migration 0011 AND 02_production_curriculum_upsert_m1_to_m12.sql.',
  '-- ============================================================================',
  '',
  'WITH expected AS (',
  '    SELECT',
  `        ${seed.courses.length}::int AS min_courses,`,
  `        ${seed.modules.length}::int AS min_modules,`,
  `        ${seed.lessons.length}::int AS min_lessons,`,
  `        ${seed.exercises.length}::int AS min_exercises,`,
  `        ${seededTestCases.length}::int AS min_test_cases,`,
  `        ${seed.quizzes.length}::int AS min_quizzes,`,
  `        ${seededQuestions.length}::int AS min_quiz_questions,`,
  `        ${seededOptions.length}::int AS min_quiz_options,`,
  `        ${seed.blocks.length}::int AS min_published_blocks,`,
  `        ${pythonCourse.estimated_duration_minutes}::int AS expected_python_duration_minutes,`,
  `        ${sqlUuidArray(LEGACY_PHASE1_STUB_BLOCK_IDS)} AS legacy_stub_block_ids`,
  ')',
  'SELECT',
  "    '1_migration_0011_security_and_rls' AS check_group,",
  '    jsonb_build_object(',
  "        'tables_exist', (",
  "            to_regclass('public.student_code_drafts') IS NOT NULL",
  "            AND to_regclass('public.sql_exercise_attempts') IS NOT NULL",
  "            AND to_regclass('public.student_project_progress') IS NOT NULL",
  '        ),',
  "        'exercises_has_dataset_key', EXISTS (",
  '            SELECT 1 FROM information_schema.columns',
  "             WHERE table_schema = 'public' AND table_name = 'exercises' AND column_name = 'dataset_key'",
  '        ),',
  "        'sqlite_worker_enum_exists', EXISTS (",
  '            SELECT 1 FROM pg_enum e JOIN pg_type t ON t.oid = e.enumtypid',
  "             WHERE t.typname = 'exercise_execution_mode' AND e.enumlabel = 'sqlite_worker'",
  '        ),',
  "        'all_3_phase2_tables_force_rls', (",
  '            SELECT count(*)::int = 3',
  '              FROM pg_class c',
  '              JOIN pg_namespace n ON n.oid = c.relnamespace',
  "             WHERE n.nspname = 'public'",
  "               AND c.relname IN ('student_code_drafts', 'sql_exercise_attempts', 'student_project_progress')",
  '               AND c.relrowsecurity = true',
  '               AND c.relforcerowsecurity = true',
  '        ),',
  "        'anti_spoof_constraints_present', (",
  '            SELECT count(*)::int = 4',
  '              FROM pg_constraint',
  "             WHERE conrelid = 'public.student_project_progress'::regclass",
  "               AND conname IN (",
  "                   'chk_project_completed_requires_trusted_verification',",
  "                   'chk_project_client_reported_not_authoritative',",
  "                   'chk_project_server_sql_verified_flag',",
  "                   'chk_project_teacher_approved_requires_review'",
  '               )',
  '        ),',
  "        'authenticated_cannot_write_verified_tables', (",
  "            NOT has_table_privilege('authenticated', 'public.sql_exercise_attempts', 'INSERT')",
  "            AND NOT has_table_privilege('authenticated', 'public.sql_exercise_attempts', 'UPDATE')",
  "            AND NOT has_table_privilege('authenticated', 'public.sql_exercise_attempts', 'DELETE')",
  "            AND NOT has_table_privilege('authenticated', 'public.student_project_progress', 'INSERT')",
  "            AND NOT has_table_privilege('authenticated', 'public.student_project_progress', 'UPDATE')",
  "            AND NOT has_table_privilege('authenticated', 'public.student_project_progress', 'DELETE')",
  '        ),',
  "        'anon_has_zero_phase2_privileges', (",
  "            NOT has_table_privilege('anon', 'public.student_code_drafts', 'SELECT')",
  "            AND NOT has_table_privilege('anon', 'public.sql_exercise_attempts', 'SELECT')",
  "            AND NOT has_table_privilege('anon', 'public.student_project_progress', 'SELECT')",
  '        )',
  '    ) AS result',
  'UNION ALL',
  'SELECT',
  "    '2_curriculum_integrity_and_fixes',",
  '    jsonb_build_object(',
  "        'courses_ok', (SELECT count(*)::int FROM public.courses) >= (SELECT min_courses FROM expected),",
  "        'modules_ok', (SELECT count(*)::int FROM public.modules) >= (SELECT min_modules FROM expected),",
  "        'lessons_ok', (SELECT count(*)::int FROM public.lessons) >= (SELECT min_lessons FROM expected),",
  "        'exercises_ok', (SELECT count(*)::int FROM public.exercises) >= (SELECT min_exercises FROM expected),",
  "        'test_cases_ok', (SELECT count(*)::int FROM public.exercise_test_cases) >= (SELECT min_test_cases FROM expected),",
  "        'quizzes_ok', (SELECT count(*)::int FROM public.quizzes) >= (SELECT min_quizzes FROM expected),",
  "        'quiz_questions_ok', (SELECT count(*)::int FROM public.quiz_questions) >= (SELECT min_quiz_questions FROM expected),",
  "        'quiz_options_ok', (SELECT count(*)::int FROM public.quiz_question_options) >= (SELECT min_quiz_options FROM expected),",
  "        'published_blocks_ok', (SELECT count(*)::int FROM public.lesson_content_blocks WHERE is_published = true) >= (SELECT min_published_blocks FROM expected),",
  "        'python_duration_ok', (SELECT estimated_duration_minutes FROM public.courses WHERE id = '" +
    PYTHON_COURSE_ID +
    "') = (SELECT expected_python_duration_minutes FROM expected),",
  "        'python_module_3_slug', (SELECT slug FROM public.modules WHERE course_id = '" +
    PYTHON_COURSE_ID +
    "' AND sort_order = 3 AND status <> 'archived'),",
  "        'python_module_4_slug', (SELECT slug FROM public.modules WHERE course_id = '" +
    PYTHON_COURSE_ID +
    "' AND sort_order = 4 AND status <> 'archived'),",
  "        'legacy_module3_preshift_complete', NOT EXISTS (",
  "            SELECT 1 FROM public.modules WHERE id = '" + LEGACY_PHASE1_LOOPS_MODULE_ID + "' AND sort_order = 3",
  '        ),',
  "        'legacy_stub_blocks_published_count', (",
  '            SELECT count(*)::int FROM public.lesson_content_blocks, expected e',
  '             WHERE id = ANY(e.legacy_stub_block_ids) AND is_published = true',
  '        ),',
  "        'legacy_stub_blocks_retired_count', (",
  '            SELECT count(*)::int FROM public.lesson_content_blocks, expected e',
  '             WHERE id = ANY(e.legacy_stub_block_ids) AND is_published = false',
  '        ),',
  "        'counts', jsonb_build_object(",
  "            'courses', (SELECT count(*)::int FROM public.courses),",
  "            'modules', (SELECT count(*)::int FROM public.modules),",
  "            'lessons', (SELECT count(*)::int FROM public.lessons),",
  "            'exercises', (SELECT count(*)::int FROM public.exercises),",
  "            'test_cases', (SELECT count(*)::int FROM public.exercise_test_cases),",
  "            'quizzes', (SELECT count(*)::int FROM public.quizzes),",
  "            'quiz_questions', (SELECT count(*)::int FROM public.quiz_questions),",
  "            'quiz_options', (SELECT count(*)::int FROM public.quiz_question_options),",
  "            'published_blocks', (SELECT count(*)::int FROM public.lesson_content_blocks WHERE is_published = true),",
  "            'total_blocks', (SELECT count(*)::int FROM public.lesson_content_blocks)",
  '        )',
  '    )',
  'UNION ALL',
  'SELECT',
  "    '3_user_progress_and_fk_integrity',",
  '    jsonb_build_object(',
  "        'auth_users_count', (SELECT count(*)::int FROM auth.users),",
  "        'profiles_count', (SELECT count(*)::int FROM public.profiles),",
  "        'active_admins_count', (SELECT count(*)::int FROM public.user_roles WHERE revoked_at IS NULL AND role = 'admin'),",
  "        'active_student_roles_count', (SELECT count(*)::int FROM public.user_roles WHERE revoked_at IS NULL AND role = 'student'),",
  "        'enrollments_count', (SELECT count(*)::int FROM public.enrollments),",
  "        'lesson_progress_count', (SELECT count(*)::int FROM public.lesson_progress),",
  "        'completed_lessons_count', (SELECT count(*)::int FROM public.lesson_progress WHERE status = 'completed'),",
  "        'exercise_attempts_count', (SELECT count(*)::int FROM public.exercise_attempts),",
  "        'quiz_attempts_count', (SELECT count(*)::int FROM public.quiz_attempts),",
  "        'quiz_attempt_answers_count', (SELECT count(*)::int FROM public.quiz_attempt_answers),",
  "        'orphaned_lesson_progress', (SELECT count(*)::int FROM public.lesson_progress lp LEFT JOIN public.lessons l ON l.id = lp.lesson_id WHERE l.id IS NULL),",
  "        'orphaned_exercise_attempts', (SELECT count(*)::int FROM public.exercise_attempts ea LEFT JOIN public.exercises ex ON ex.id = ea.exercise_id WHERE ex.id IS NULL),",
  "        'orphaned_quiz_attempts', (SELECT count(*)::int FROM public.quiz_attempts qa LEFT JOIN public.quizzes q ON q.id = qa.quiz_id WHERE q.id IS NULL),",
  "        'orphaned_quiz_answer_questions', (SELECT count(*)::int FROM public.quiz_attempt_answers a LEFT JOIN public.quiz_questions qq ON qq.id = a.question_id WHERE qq.id IS NULL),",
  "        'orphaned_quiz_answer_options', (SELECT count(*)::int FROM public.quiz_attempt_answers a CROSS JOIN LATERAL unnest(a.selected_option_ids) AS opt_id LEFT JOIN public.quiz_question_options o ON o.id = opt_id WHERE o.id IS NULL),",
  "        'active_admin_emails', (",
  "            SELECT coalesce(jsonb_agg(p.email ORDER BY ur.granted_at ASC), '[]'::jsonb)",
  '              FROM public.user_roles ur',
  '              JOIN public.profiles p ON p.id = ur.user_id',
  "             WHERE ur.revoked_at IS NULL AND ur.role = 'admin'",
  '        )',
  '    );',
  '',
];

const postVerifyPath = path.join(outDir, '03_production_post_rollout_verify_readonly.sql');
fs.writeFileSync(postVerifyPath, postVerifyLines.join('\n'), 'utf8');

process.stdout.write(
  `Generated:\n  1. ${preflightPath} (${preflightLines.length} lines)\n  2. ${upsertPath} (${upsertLines.length} lines)\n  3. ${postVerifyPath} (${postVerifyLines.length} lines)\n`,
);
