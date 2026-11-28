-- ============================================================================
-- Kodera Academy — Migration 0009
-- Repair Server-Side `service_role` Table, Sequence & Function Grants After Migration 0007
-- and Lock Down `get_admin_dashboard_stats()` Execution Privileges
-- ============================================================================
--
-- ROOT CAUSE ANALYSIS:
--   Migration 0007 (line 585) executed:
--     REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC, anon, authenticated;
--   In Supabase PostgreSQL 15+ (with `sb_secret_...` API keys), `service_role`
--   has BYPASSRLS but is NOT a superuser or table owner; it previously inherited
--   DML privileges through PUBLIC. Revoking ALL from PUBLIC without explicitly
--   re-granting table & sequence privileges to `service_role` caused server-side
--   PostgREST queries using SUPABASE_SERVICE_ROLE_KEY to fail with:
--     ERROR 42501: permission denied for table <table_name>
--
-- SECURITY GUARANTEES:
--   1. Zero weakening of Row Level Security (RLS) policies.
--   2. Zero new privileges granted to PUBLIC, anon, or authenticated.
--   3. Principle of Least Privilege applied even to `service_role`:
--      - `audit_logs` receives ONLY `SELECT, INSERT` (no UPDATE/DELETE/TRUNCATE).
--      - `supported_locales` and `quiz_options_public` receive ONLY `SELECT`.
--      - Managed domain tables receive `SELECT, INSERT, UPDATE, DELETE` (no TRUNCATE).
--      - Student-only `submit_quiz_attempt` is NOT granted to `service_role`.
--      - `get_admin_dashboard_stats()` is immediately revoked from `authenticated`
--        (closing Migration 0008's over-broad grant; Migration 0010 replaces its body).
-- ============================================================================

-- 1. Schema & Sequence Usage for Server-Side `service_role`
GRANT USAGE ON SCHEMA public TO service_role;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO service_role;

-- 2. Append-Only Audit Log Privilege (Strictly SELECT + INSERT; immutable triggers remain active)
REVOKE UPDATE, DELETE, TRUNCATE ON public.audit_logs FROM service_role;
GRANT SELECT, INSERT ON public.audit_logs TO service_role;

-- 3. Read-Only Reference Table & Public Safe View
GRANT SELECT ON public.supported_locales TO service_role;
GRANT SELECT ON public.quiz_options_public TO service_role;

-- 4. Server-Managed Domain Tables (Accessed strictly via server API after JWT/RBAC + Zod validation)
GRANT SELECT, INSERT, UPDATE, DELETE ON
    public.profiles,
    public.user_roles,
    public.applications,
    public.application_notes,
    public.courses,
    public.modules,
    public.lessons,
    public.lesson_content_blocks,
    public.exercises,
    public.exercise_solutions,
    public.exercise_test_cases,
    public.quizzes,
    public.quiz_questions,
    public.quiz_question_options,
    public.enrollments,
    public.lesson_progress,
    public.exercise_attempts,
    public.quiz_attempts,
    public.quiz_attempt_answers,
    public.platform_settings,
    public.rate_limit_events
TO service_role;

-- 5. Ensure Required Helper & Server-Side RPC Functions Are Callable by `service_role`
GRANT EXECUTE ON FUNCTION public.is_admin() TO service_role;
GRANT EXECUTE ON FUNCTION public.is_active_student() TO service_role;
GRANT EXECUTE ON FUNCTION public.is_enrolled_in_course(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.can_access_module(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.can_access_lesson(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.can_write_learning_for_lesson(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.get_public_platform_settings() TO service_role;
GRANT EXECUTE ON FUNCTION public.get_course_curriculum_outline(text) TO service_role;
GRANT EXECUTE ON FUNCTION public.check_and_record_rate_limit(text, text, integer, integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.review_application_atomic(uuid, public.application_status, uuid, text, text) TO service_role;

-- 6. Immediately revoke `authenticated` EXECUTE on `get_admin_dashboard_stats()` from Migration 0008
--    so non-admin users cannot invoke it via PostgREST (Migration 0010 upgrades the function body).
REVOKE ALL ON FUNCTION public.get_admin_dashboard_stats() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_admin_dashboard_stats() TO service_role;
