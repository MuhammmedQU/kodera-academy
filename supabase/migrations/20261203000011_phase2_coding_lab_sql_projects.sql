-- ============================================================================
-- Kodera Academy — Migration 0011: Phase 2 Coding Lab, SQL Playground &
--                                  Project-Based Learning Persistence + RLS
--
-- STATUS: VERIFIED ON STAGING (dvweztlcosxpickghhoi) — READY FOR APPROVED PRODUCTION ROLLOUT.
--         DO NOT EXECUTE ON PRODUCTION WITHOUT EXPLICIT APPROVAL.
-- SAFETY: 100% additive DDL (zero DROP, zero TRUNCATE, zero destructive changes
--         to existing tables, rows, or existing RLS policies).
-- PREREQUISITE:
--   Migrations 0001–0010 applied (provides public.is_admin(),
--   public.is_active_student(), public.set_updated_at(), and service_role grants).
-- ============================================================================

-- 1. Additive enum value for browser SQLite exercises & new Phase 2 enums
ALTER TYPE public.exercise_execution_mode ADD VALUE IF NOT EXISTS 'sqlite_worker';

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'code_draft_scope') THEN
        CREATE TYPE public.code_draft_scope AS ENUM (
            'python_sandbox',
            'sql_playground',
            'lesson_exercise',
            'project'
        );
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'project_progress_status') THEN
        CREATE TYPE public.project_progress_status AS ENUM (
            'not_started',
            'in_progress',
            'submitted',
            'needs_revision',
            'completed'
        );
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'project_verification_source') THEN
        CREATE TYPE public.project_verification_source AS ENUM (
            'none',
            'client_reported',
            'server_sql_verified',
            'teacher_approved'
        );
    END IF;
END
$$;

-- 2. Optional fictional dataset key on lesson exercises (for future SQL lesson exercises)
ALTER TABLE public.exercises
    ADD COLUMN IF NOT EXISTS dataset_key text NULL;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
          FROM pg_constraint
         WHERE conname = 'chk_exercises_dataset_key_format'
           AND conrelid = 'public.exercises'::regclass
    ) THEN
        ALTER TABLE public.exercises
            ADD CONSTRAINT chk_exercises_dataset_key_format
            CHECK (dataset_key IS NULL OR dataset_key ~ '^[a-z0-9_]{2,64}$');
    END IF;
END
$$;

-- ============================================================================
-- 3. TABLE: public.student_code_drafts (Cross-device saved code drafts)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.student_code_drafts (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    scope_type public.code_draft_scope NOT NULL,
    scope_key  text NOT NULL CHECK (char_length(btrim(scope_key)) BETWEEN 1 AND 120),
    language   text NOT NULL CHECK (language IN ('python', 'sql')),
    code       text NOT NULL DEFAULT '' CHECK (char_length(code) <= 50000),
    stdin_text text NULL CHECK (stdin_text IS NULL OR char_length(stdin_text) <= 10000),
    dataset_id text NULL CHECK (dataset_id IS NULL OR dataset_id ~ '^[a-z0-9_]{2,64}$'),
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_student_code_drafts_scope UNIQUE (student_id, scope_type, scope_key)
);

CREATE INDEX IF NOT EXISTS idx_student_code_drafts_student_updated
    ON public.student_code_drafts (student_id, updated_at DESC);

DROP TRIGGER IF EXISTS trg_student_code_drafts_updated_at ON public.student_code_drafts;
CREATE TRIGGER trg_student_code_drafts_updated_at
    BEFORE UPDATE ON public.student_code_drafts
    FOR EACH ROW
    EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 4. TABLE: public.sql_exercise_attempts (Server-verified SQL Playground progress)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.sql_exercise_attempts (
    id                 uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id         uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    exercise_slug      text NOT NULL CHECK (exercise_slug ~ '^[a-z0-9-]{2,80}$'),
    dataset_id         text NOT NULL CHECK (dataset_id ~ '^[a-z0-9_]{2,64}$'),
    submitted_sql      text NOT NULL CHECK (char_length(submitted_sql) BETWEEN 1 AND 20000),
    status             public.attempt_status NOT NULL,
    is_passed          boolean NOT NULL DEFAULT false,
    server_verified    boolean NOT NULL DEFAULT true,
    rows_affected      integer NOT NULL DEFAULT 0 CHECK (rows_affected >= 0),
    error_message      text NULL CHECK (error_message IS NULL OR char_length(error_message) <= 4000),
    validation_summary text NULL CHECK (validation_summary IS NULL OR char_length(validation_summary) <= 2000),
    execution_time_ms  integer NULL CHECK (execution_time_ms IS NULL OR execution_time_ms >= 0),
    created_at         timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT chk_sql_exercise_attempts_passed_consistency CHECK (
        (is_passed = true AND status = 'passed')
        OR (is_passed = false AND status <> 'passed')
    )
);

CREATE INDEX IF NOT EXISTS idx_sql_exercise_attempts_student_created
    ON public.sql_exercise_attempts (student_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_sql_exercise_attempts_student_slug_passed
    ON public.sql_exercise_attempts (student_id, exercise_slug, is_passed);

-- ============================================================================
-- 5. TABLE: public.student_project_progress (Drafts, submissions & teacher reviews)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.student_project_progress (
    id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id       uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    project_slug     text NOT NULL CHECK (project_slug ~ '^[a-z0-9-]{2,80}$'),
    validation_mode  text NOT NULL CHECK (validation_mode IN ('auto_tests', 'hybrid', 'teacher_review')),
    status           public.project_progress_status NOT NULL DEFAULT 'not_started',
    saved_code       text NOT NULL DEFAULT '' CHECK (char_length(saved_code) <= 50000),
    submitted_code   text NULL CHECK (submitted_code IS NULL OR char_length(submitted_code) <= 50000),
    checked_steps    jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(checked_steps) = 'array'),
    repo_url         text NULL CHECK (
        repo_url IS NULL
        OR (
            repo_url ~ '^https://[A-Za-z0-9.-]+(:[0-9]{1,5})?(/[^\s<>"]*)?$'
            AND char_length(repo_url) <= 500
        )
    ),
    student_notes    text NULL CHECK (student_notes IS NULL OR char_length(student_notes) <= 4000),
    passed_tests     integer NOT NULL DEFAULT 0 CHECK (passed_tests >= 0),
    total_tests      integer NOT NULL DEFAULT 0 CHECK (total_tests >= 0 AND passed_tests <= total_tests),
    last_test_status    public.attempt_status NULL,
    test_evidence       jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(test_evidence) = 'array'),
    verification_source public.project_verification_source NOT NULL DEFAULT 'none',
    server_verified     boolean NOT NULL DEFAULT false,
    last_run_at         timestamptz NULL,
    submitted_at        timestamptz NULL,
    teacher_feedback    text NULL CHECK (teacher_feedback IS NULL OR char_length(teacher_feedback) <= 4000),
    reviewed_by         uuid NULL REFERENCES public.profiles(id) ON DELETE SET NULL,
    reviewed_at         timestamptz NULL,
    completed_at        timestamptz NULL,
    created_at          timestamptz NOT NULL DEFAULT now(),
    updated_at          timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_student_project_progress_student_slug UNIQUE (student_id, project_slug),
    CONSTRAINT chk_project_completed_consistency CHECK (
        (status = 'completed' AND completed_at IS NOT NULL)
        OR (status <> 'completed' AND completed_at IS NULL)
    ),
    -- SECURITY: Pure browser/client-reported test results can NEVER produce authoritative
    -- server_verified=true or status='completed'. Completion requires either explicit teacher
    -- approval OR genuine server-side isolated SQLite WASM validation.
    CONSTRAINT chk_project_completed_requires_trusted_verification CHECK (
        status <> 'completed'
        OR (
            verification_source = 'teacher_approved'
            AND reviewed_at IS NOT NULL
            AND teacher_feedback IS NOT NULL
            AND char_length(btrim(teacher_feedback)) > 0
        )
        OR (
            verification_source = 'server_sql_verified'
            AND server_verified = true
        )
    ),
    CONSTRAINT chk_project_client_reported_not_authoritative CHECK (
        verification_source <> 'client_reported'
        OR (server_verified = false AND status <> 'completed')
    ),
    CONSTRAINT chk_project_server_sql_verified_flag CHECK (
        verification_source <> 'server_sql_verified'
        OR server_verified = true
    ),
    CONSTRAINT chk_project_teacher_approved_requires_review CHECK (
        verification_source <> 'teacher_approved'
        OR (
            status = 'completed'
            AND reviewed_at IS NOT NULL
            AND teacher_feedback IS NOT NULL
            AND char_length(btrim(teacher_feedback)) > 0
        )
    ),
    CONSTRAINT chk_project_revision_feedback_required CHECK (
        status <> 'needs_revision'
        OR (teacher_feedback IS NOT NULL AND char_length(btrim(teacher_feedback)) > 0)
    )
);

CREATE INDEX IF NOT EXISTS idx_student_project_progress_student_updated
    ON public.student_project_progress (student_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_student_project_progress_review_queue
    ON public.student_project_progress (status, submitted_at DESC)
    WHERE status IN ('submitted', 'needs_revision');

CREATE INDEX IF NOT EXISTS idx_student_project_progress_slug_status
    ON public.student_project_progress (project_slug, status);

CREATE INDEX IF NOT EXISTS idx_student_project_progress_verification_status
    ON public.student_project_progress (verification_source, status);

DROP TRIGGER IF EXISTS trg_student_project_progress_updated_at ON public.student_project_progress;
CREATE TRIGGER trg_student_project_progress_updated_at
    BEFORE UPDATE ON public.student_project_progress
    FOR EACH ROW
    EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 6. ROW LEVEL SECURITY (RLS) & LEAST-PRIVILEGE GRANTS
--    Security model:
--    - Students can read ONLY their own rows and ONLY when public.is_active_student().
--    - Admins can read all rows when public.is_admin().
--    - Direct PostgREST INSERT/UPDATE/DELETE on `sql_exercise_attempts` and
--      `student_project_progress` are intentionally DENIED to `authenticated` so
--      students cannot spoof passed attempts, completion status, or teacher_feedback
--      bypassing server-side API validation. Writes go exclusively through hardened
--      backend API routes using `service_role`.
-- ============================================================================

ALTER TABLE public.student_code_drafts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_code_drafts FORCE ROW LEVEL SECURITY;

ALTER TABLE public.sql_exercise_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sql_exercise_attempts FORCE ROW LEVEL SECURITY;

ALTER TABLE public.student_project_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_project_progress FORCE ROW LEVEL SECURITY;

-- student_code_drafts policies
DROP POLICY IF EXISTS "student_code_drafts_select_own_or_admin" ON public.student_code_drafts;
CREATE POLICY "student_code_drafts_select_own_or_admin"
    ON public.student_code_drafts
    FOR SELECT
    TO authenticated
    USING (
        (student_id = (SELECT auth.uid()) AND public.is_active_student())
        OR public.is_admin()
    );

DROP POLICY IF EXISTS "student_code_drafts_insert_own" ON public.student_code_drafts;
CREATE POLICY "student_code_drafts_insert_own"
    ON public.student_code_drafts
    FOR INSERT
    TO authenticated
    WITH CHECK (
        student_id = (SELECT auth.uid())
        AND public.is_active_student()
    );

DROP POLICY IF EXISTS "student_code_drafts_update_own" ON public.student_code_drafts;
CREATE POLICY "student_code_drafts_update_own"
    ON public.student_code_drafts
    FOR UPDATE
    TO authenticated
    USING (
        student_id = (SELECT auth.uid())
        AND public.is_active_student()
    )
    WITH CHECK (
        student_id = (SELECT auth.uid())
        AND public.is_active_student()
    );

DROP POLICY IF EXISTS "student_code_drafts_delete_own" ON public.student_code_drafts;
CREATE POLICY "student_code_drafts_delete_own"
    ON public.student_code_drafts
    FOR DELETE
    TO authenticated
    USING (
        student_id = (SELECT auth.uid())
        AND public.is_active_student()
    );

-- sql_exercise_attempts policies (read own/admin only; writes strictly via server API)
DROP POLICY IF EXISTS "sql_exercise_attempts_select_own_or_admin" ON public.sql_exercise_attempts;
CREATE POLICY "sql_exercise_attempts_select_own_or_admin"
    ON public.sql_exercise_attempts
    FOR SELECT
    TO authenticated
    USING (
        (student_id = (SELECT auth.uid()) AND public.is_active_student())
        OR public.is_admin()
    );

-- student_project_progress policies (read own/admin only; writes strictly via server API)
DROP POLICY IF EXISTS "student_project_progress_select_own_or_admin" ON public.student_project_progress;
CREATE POLICY "student_project_progress_select_own_or_admin"
    ON public.student_project_progress
    FOR SELECT
    TO authenticated
    USING (
        (student_id = (SELECT auth.uid()) AND public.is_active_student())
        OR public.is_admin()
    );

-- Explicit least-privilege table grants
REVOKE ALL ON TABLE public.student_code_drafts FROM PUBLIC, anon;
REVOKE ALL ON TABLE public.sql_exercise_attempts FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.student_project_progress FROM PUBLIC, anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.student_code_drafts TO authenticated;
GRANT SELECT ON TABLE public.sql_exercise_attempts TO authenticated;
GRANT SELECT ON TABLE public.student_project_progress TO authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.student_code_drafts TO service_role;
GRANT SELECT, INSERT ON TABLE public.sql_exercise_attempts TO service_role;
GRANT SELECT, INSERT, UPDATE ON TABLE public.student_project_progress TO service_role;
