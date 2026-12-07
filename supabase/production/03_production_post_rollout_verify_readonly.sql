-- ============================================================================
-- KODERA ACADEMY — PRODUCTION POST-ROLLOUT VERIFICATION (100% READ-ONLY)
-- Generated from server/content/initialSeed.ts
-- SAFETY: Contains ONLY SELECT queries. Modifies ZERO rows and ZERO schema.
-- Run AFTER Migration 0011 AND 02_production_curriculum_upsert_m1_to_m12.sql.
-- ============================================================================

WITH expected AS (
    SELECT
        2::int AS min_courses,
        13::int AS min_modules,
        50::int AS min_lessons,
        112::int AS min_exercises,
        349::int AS min_test_cases,
        49::int AS min_quizzes,
        268::int AS min_quiz_questions,
        974::int AS min_quiz_options,
        998::int AS min_published_blocks,
        1707::int AS expected_python_duration_minutes,
        ARRAY[
    '63000000-0000-4000-8000-000000000001', '63000000-0000-4000-8000-000000000002'
]::uuid[] AS legacy_stub_block_ids
)
SELECT
    '1_migration_0011_security_and_rls' AS check_group,
    jsonb_build_object(
        'tables_exist', (
            to_regclass('public.student_code_drafts') IS NOT NULL
            AND to_regclass('public.sql_exercise_attempts') IS NOT NULL
            AND to_regclass('public.student_project_progress') IS NOT NULL
        ),
        'exercises_has_dataset_key', EXISTS (
            SELECT 1 FROM information_schema.columns
             WHERE table_schema = 'public' AND table_name = 'exercises' AND column_name = 'dataset_key'
        ),
        'sqlite_worker_enum_exists', EXISTS (
            SELECT 1 FROM pg_enum e JOIN pg_type t ON t.oid = e.enumtypid
             WHERE t.typname = 'exercise_execution_mode' AND e.enumlabel = 'sqlite_worker'
        ),
        'all_3_phase2_tables_force_rls', (
            SELECT count(*)::int = 3
              FROM pg_class c
              JOIN pg_namespace n ON n.oid = c.relnamespace
             WHERE n.nspname = 'public'
               AND c.relname IN ('student_code_drafts', 'sql_exercise_attempts', 'student_project_progress')
               AND c.relrowsecurity = true
               AND c.relforcerowsecurity = true
        ),
        'anti_spoof_constraints_present', (
            SELECT count(*)::int = 4
              FROM pg_constraint
             WHERE conrelid = 'public.student_project_progress'::regclass
               AND conname IN (
                   'chk_project_completed_requires_trusted_verification',
                   'chk_project_client_reported_not_authoritative',
                   'chk_project_server_sql_verified_flag',
                   'chk_project_teacher_approved_requires_review'
               )
        ),
        'authenticated_cannot_write_verified_tables', (
            NOT has_table_privilege('authenticated', 'public.sql_exercise_attempts', 'INSERT')
            AND NOT has_table_privilege('authenticated', 'public.sql_exercise_attempts', 'UPDATE')
            AND NOT has_table_privilege('authenticated', 'public.sql_exercise_attempts', 'DELETE')
            AND NOT has_table_privilege('authenticated', 'public.student_project_progress', 'INSERT')
            AND NOT has_table_privilege('authenticated', 'public.student_project_progress', 'UPDATE')
            AND NOT has_table_privilege('authenticated', 'public.student_project_progress', 'DELETE')
        ),
        'anon_has_zero_phase2_privileges', (
            NOT has_table_privilege('anon', 'public.student_code_drafts', 'SELECT')
            AND NOT has_table_privilege('anon', 'public.sql_exercise_attempts', 'SELECT')
            AND NOT has_table_privilege('anon', 'public.student_project_progress', 'SELECT')
        )
    ) AS result
UNION ALL
SELECT
    '2_curriculum_integrity_and_fixes',
    jsonb_build_object(
        'courses_ok', (SELECT count(*)::int FROM public.courses) >= (SELECT min_courses FROM expected),
        'modules_ok', (SELECT count(*)::int FROM public.modules) >= (SELECT min_modules FROM expected),
        'lessons_ok', (SELECT count(*)::int FROM public.lessons) >= (SELECT min_lessons FROM expected),
        'exercises_ok', (SELECT count(*)::int FROM public.exercises) >= (SELECT min_exercises FROM expected),
        'test_cases_ok', (SELECT count(*)::int FROM public.exercise_test_cases) >= (SELECT min_test_cases FROM expected),
        'quizzes_ok', (SELECT count(*)::int FROM public.quizzes) >= (SELECT min_quizzes FROM expected),
        'quiz_questions_ok', (SELECT count(*)::int FROM public.quiz_questions) >= (SELECT min_quiz_questions FROM expected),
        'quiz_options_ok', (SELECT count(*)::int FROM public.quiz_question_options) >= (SELECT min_quiz_options FROM expected),
        'published_blocks_ok', (SELECT count(*)::int FROM public.lesson_content_blocks WHERE is_published = true) >= (SELECT min_published_blocks FROM expected),
        'python_duration_ok', (SELECT estimated_duration_minutes FROM public.courses WHERE id = '10000000-0000-4000-8000-000000000001') = (SELECT expected_python_duration_minutes FROM expected),
        'python_module_3_slug', (SELECT slug FROM public.modules WHERE course_id = '10000000-0000-4000-8000-000000000001' AND sort_order = 3 AND status <> 'archived'),
        'python_module_4_slug', (SELECT slug FROM public.modules WHERE course_id = '10000000-0000-4000-8000-000000000001' AND sort_order = 4 AND status <> 'archived'),
        'legacy_module3_preshift_complete', NOT EXISTS (
            SELECT 1 FROM public.modules WHERE id = '20000000-0000-4000-8000-000000000003' AND sort_order = 3
        ),
        'legacy_stub_blocks_published_count', (
            SELECT count(*)::int FROM public.lesson_content_blocks, expected e
             WHERE id = ANY(e.legacy_stub_block_ids) AND is_published = true
        ),
        'legacy_stub_blocks_retired_count', (
            SELECT count(*)::int FROM public.lesson_content_blocks, expected e
             WHERE id = ANY(e.legacy_stub_block_ids) AND is_published = false
        ),
        'counts', jsonb_build_object(
            'courses', (SELECT count(*)::int FROM public.courses),
            'modules', (SELECT count(*)::int FROM public.modules),
            'lessons', (SELECT count(*)::int FROM public.lessons),
            'exercises', (SELECT count(*)::int FROM public.exercises),
            'test_cases', (SELECT count(*)::int FROM public.exercise_test_cases),
            'quizzes', (SELECT count(*)::int FROM public.quizzes),
            'quiz_questions', (SELECT count(*)::int FROM public.quiz_questions),
            'quiz_options', (SELECT count(*)::int FROM public.quiz_question_options),
            'published_blocks', (SELECT count(*)::int FROM public.lesson_content_blocks WHERE is_published = true),
            'total_blocks', (SELECT count(*)::int FROM public.lesson_content_blocks)
        )
    )
UNION ALL
SELECT
    '3_user_progress_and_fk_integrity',
    jsonb_build_object(
        'auth_users_count', (SELECT count(*)::int FROM auth.users),
        'profiles_count', (SELECT count(*)::int FROM public.profiles),
        'active_admins_count', (SELECT count(*)::int FROM public.user_roles WHERE revoked_at IS NULL AND role = 'admin'),
        'active_student_roles_count', (SELECT count(*)::int FROM public.user_roles WHERE revoked_at IS NULL AND role = 'student'),
        'enrollments_count', (SELECT count(*)::int FROM public.enrollments),
        'lesson_progress_count', (SELECT count(*)::int FROM public.lesson_progress),
        'completed_lessons_count', (SELECT count(*)::int FROM public.lesson_progress WHERE status = 'completed'),
        'exercise_attempts_count', (SELECT count(*)::int FROM public.exercise_attempts),
        'quiz_attempts_count', (SELECT count(*)::int FROM public.quiz_attempts),
        'quiz_attempt_answers_count', (SELECT count(*)::int FROM public.quiz_attempt_answers),
        'orphaned_lesson_progress', (SELECT count(*)::int FROM public.lesson_progress lp LEFT JOIN public.lessons l ON l.id = lp.lesson_id WHERE l.id IS NULL),
        'orphaned_exercise_attempts', (SELECT count(*)::int FROM public.exercise_attempts ea LEFT JOIN public.exercises ex ON ex.id = ea.exercise_id WHERE ex.id IS NULL),
        'orphaned_quiz_attempts', (SELECT count(*)::int FROM public.quiz_attempts qa LEFT JOIN public.quizzes q ON q.id = qa.quiz_id WHERE q.id IS NULL),
        'orphaned_quiz_answer_questions', (SELECT count(*)::int FROM public.quiz_attempt_answers a LEFT JOIN public.quiz_questions qq ON qq.id = a.question_id WHERE qq.id IS NULL),
        'orphaned_quiz_answer_options', (SELECT count(*)::int FROM public.quiz_attempt_answers a CROSS JOIN LATERAL unnest(a.selected_option_ids) AS opt_id LEFT JOIN public.quiz_question_options o ON o.id = opt_id WHERE o.id IS NULL),
        'active_admin_emails', (
            SELECT coalesce(jsonb_agg(p.email ORDER BY ur.granted_at ASC), '[]'::jsonb)
              FROM public.user_roles ur
              JOIN public.profiles p ON p.id = ur.user_id
             WHERE ur.revoked_at IS NULL AND ur.role = 'admin'
        )
    );
