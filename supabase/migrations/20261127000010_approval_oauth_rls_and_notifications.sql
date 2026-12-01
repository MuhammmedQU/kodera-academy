-- ============================================================================
-- Kodera Academy — Migration 0010
-- Admin Approval Hardening, Google OAuth Profile/Application Provisioning,
-- Student Progress RLS Strict Approval Gate, Hardened Admin Stats & Reapply RPC
--
-- PREREQUISITE:
--   Apply `20261126000009_repair_service_role_grants_and_stats.sql` first so
--   server-side `service_role` table, sequence, and function privileges are restored
--   without duplicating grants across migrations.
-- ============================================================================

-- 1. Harden public.is_active_student() to strictly require an APPROVED application
--    in addition to account_status = 'active', active 'student' role, and non-admin.
CREATE OR REPLACE FUNCTION public.is_active_student()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT NOT public.is_admin()
       AND EXISTS (
           SELECT 1
             FROM public.profiles p
             JOIN public.user_roles ur ON ur.user_id = p.id
            WHERE p.id = auth.uid()
              AND p.account_status = 'active'
              AND ur.role = 'student'
              AND ur.revoked_at IS NULL
              AND EXISTS (
                  SELECT 1
                    FROM public.applications a
                   WHERE a.user_id = p.id
                     AND a.status = 'approved'
              )
       );
$$;


REVOKE ALL ON FUNCTION public.is_active_student() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_active_student() TO anon, authenticated, service_role;

-- 2. Harden RLS policies on student learning/progress tables and profile updates so
--    PENDING, REJECTED, and SUSPENDED users cannot read student tables or update profiles.
DROP POLICY IF EXISTS "enrollments_select_own_or_admin" ON public.enrollments;
CREATE POLICY "enrollments_select_own_or_admin"
    ON public.enrollments
    FOR SELECT
    TO authenticated
    USING (
        (student_id = (SELECT auth.uid()) AND public.is_active_student())
        OR public.is_admin()
    );

DROP POLICY IF EXISTS "lesson_progress_select_own_or_admin" ON public.lesson_progress;
CREATE POLICY "lesson_progress_select_own_or_admin"
    ON public.lesson_progress
    FOR SELECT
    TO authenticated
    USING (
        (student_id = (SELECT auth.uid()) AND public.is_active_student())
        OR public.is_admin()
    );

DROP POLICY IF EXISTS "exercise_attempts_select_own_or_admin" ON public.exercise_attempts;
CREATE POLICY "exercise_attempts_select_own_or_admin"
    ON public.exercise_attempts
    FOR SELECT
    TO authenticated
    USING (
        (student_id = (SELECT auth.uid()) AND public.is_active_student())
        OR public.is_admin()
    );

DROP POLICY IF EXISTS "quiz_attempts_select_own_or_admin" ON public.quiz_attempts;
CREATE POLICY "quiz_attempts_select_own_or_admin"
    ON public.quiz_attempts
    FOR SELECT
    TO authenticated
    USING (
        (student_id = (SELECT auth.uid()) AND public.is_active_student())
        OR public.is_admin()
    );

DROP POLICY IF EXISTS "quiz_attempt_answers_select_own_or_admin" ON public.quiz_attempt_answers;
CREATE POLICY "quiz_attempt_answers_select_own_or_admin"
    ON public.quiz_attempt_answers
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1
              FROM public.quiz_attempts qa
             WHERE qa.id = quiz_attempt_answers.attempt_id
               AND (
                   (qa.student_id = (SELECT auth.uid()) AND public.is_active_student())
                   OR public.is_admin()
               )
        )
    );

DROP POLICY IF EXISTS "profiles_update_own_safe_fields" ON public.profiles;
CREATE POLICY "profiles_update_own_safe_fields"
    ON public.profiles
    FOR UPDATE
    TO authenticated
    USING (
        id = (SELECT auth.uid())
        AND (public.is_active_student() OR public.is_admin())
    )
    WITH CHECK (
        id = (SELECT auth.uid())
        AND (public.is_active_student() OR public.is_admin())
    );

-- 3. Enforce strict HTTPS-only format on profiles.avatar_url and upgrade handle_new_user()
--    to support both email signup and Google OAuth metadata safely.
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
          FROM pg_constraint
         WHERE conname = 'chk_profiles_avatar_url_https'
           AND conrelid = 'public.profiles'::regclass
    ) THEN
        ALTER TABLE public.profiles
            ADD CONSTRAINT chk_profiles_avatar_url_https
            CHECK (
                avatar_url IS NULL
                OR (
                    avatar_url ~ '^https://[A-Za-z0-9.-]+(:[0-9]{1,5})?(/[^\s<>"]*)?$'
                    AND char_length(avatar_url) <= 500
                )
            );
    END IF;
END $$;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    v_email          text;
    v_raw_name       text;
    v_full_name      text;
    v_phone          text;
    v_learning_goals text;
    v_avatar_url     text;
    v_locale         text;
BEGIN
    v_email := lower(btrim(coalesce(NEW.email, '')));

    v_raw_name := coalesce(
        nullif(btrim(NEW.raw_user_meta_data ->> 'full_name'), ''),
        nullif(btrim(concat_ws(' ', NEW.raw_user_meta_data ->> 'first_name', NEW.raw_user_meta_data ->> 'last_name')), ''),
        nullif(btrim(NEW.raw_user_meta_data ->> 'name'), ''),
        nullif(btrim(concat_ws(' ', NEW.raw_user_meta_data ->> 'given_name', NEW.raw_user_meta_data ->> 'family_name')), ''),
        nullif(split_part(v_email, '@', 1), ''),
        'İstifadəçi'
    );
    v_raw_name := regexp_replace(v_raw_name, '[\x00-\x1F\x7F]', '', 'g');
    v_full_name := btrim(left(btrim(v_raw_name), 120));

    IF char_length(v_full_name) < 2 THEN
        v_full_name := 'İstifadəçi';
    END IF;

    v_phone := nullif(btrim(coalesce(NEW.raw_user_meta_data ->> 'phone', '')), '');
    IF v_phone IS NOT NULL AND v_phone !~ '^\+?[0-9\s\-()]{7,25}$' THEN
        v_phone := NULL;
    END IF;

    v_learning_goals := nullif(
        btrim(
            left(
                regexp_replace(
                    btrim(coalesce(NEW.raw_user_meta_data ->> 'learning_goals', '')),
                    '[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]',
                    '',
                    'g'
                ),
                1000
            )
        ),
        ''
    );

    v_avatar_url := nullif(
        btrim(
            left(
                coalesce(
                    NEW.raw_user_meta_data ->> 'avatar_url',
                    NEW.raw_user_meta_data ->> 'picture',
                    ''
                ),
                500
            )
        ),
        ''
    );
    IF v_avatar_url IS NOT NULL
       AND (
           v_avatar_url !~ '^https://[A-Za-z0-9.-]+(:[0-9]{1,5})?(/[^\s<>"]*)?$'
           OR v_avatar_url ~ '[\x00-\x1F\x7F]'
       )
    THEN
        v_avatar_url := NULL;
    END IF;

    v_locale := coalesce(nullif(btrim(NEW.raw_user_meta_data ->> 'preferred_locale'), ''), 'az');
    IF NOT EXISTS (SELECT 1 FROM public.supported_locales WHERE code = v_locale AND is_active = true) THEN
        v_locale := 'az';
    END IF;

    INSERT INTO public.profiles (
        id,
        email,
        full_name,
        phone,
        learning_goals,
        avatar_url,
        preferred_locale,
        account_status
    )
    VALUES (
        NEW.id,
        v_email,
        v_full_name,
        v_phone,
        v_learning_goals,
        v_avatar_url,
        v_locale,
        'pending'
    )
    ON CONFLICT (id) DO UPDATE
        SET email = EXCLUDED.email,
            avatar_url = coalesce(public.profiles.avatar_url, EXCLUDED.avatar_url),
            updated_at = now();

    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'student')
    ON CONFLICT (user_id, role) WHERE revoked_at IS NULL DO NOTHING;

    IF NOT EXISTS (
        SELECT 1
          FROM public.applications a
         WHERE a.user_id = NEW.id
           AND a.status IN ('pending', 'approved')
    ) THEN
        INSERT INTO public.applications (
            user_id,
            status,
            submitted_at
        )
        VALUES (
            NEW.id,
            'pending',
            now()
        );
    END IF;

    RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated, service_role;
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'supabase_auth_admin') THEN
        GRANT EXECUTE ON FUNCTION public.handle_new_user() TO supabase_auth_admin;
    END IF;
END $$;

-- 4. Atomic Reapply Function for Rejected Students (Backend `service_role` ONLY)
--    SECURITY NOTE:
--      Never check `current_user` inside a `SECURITY DEFINER` function (where `current_user`
--      resolves to the function owner). Instead:
--        1. `REVOKE ALL ... FROM PUBLIC, anon, authenticated` blocks direct client RPC calls
--           at the PostgreSQL privilege layer before entering `SECURITY DEFINER`.
--        2. `GRANT EXECUTE ... TO service_role` permits only the server-side API (which first
--           verifies the user's JWT, blocks admins, enforces rate limits, and passes `user.profile.id`).
--        3. Defense-in-depth inside the function verifies PostgREST JWT `role = 'service_role'`
--           whenever invoked through PostgREST (`v_jwt_role <> ''` or `auth.uid() IS NOT NULL`).
CREATE OR REPLACE FUNCTION public.reapply_application_atomic(
    p_user_id        uuid,
    p_phone          text DEFAULT NULL,
    p_learning_goals text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    v_claims_raw    text := nullif(current_setting('request.jwt.claims', true), '');
    v_jwt_role      text := '';
    v_profile       public.profiles%ROWTYPE;
    v_updated_prof  public.profiles%ROWTYPE;
    v_new_app       public.applications%ROWTYPE;
    v_clean_phone   text := nullif(btrim(coalesce(p_phone, '')), '');
    v_clean_goals   text := nullif(
        btrim(
            left(
                regexp_replace(
                    btrim(coalesce(p_learning_goals, '')),
                    '[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]',
                    '',
                    'g'
                ),
                1000
            )
        ),
        ''
    );
BEGIN
    IF v_claims_raw IS NOT NULL THEN
        BEGIN
            v_jwt_role := coalesce((v_claims_raw::jsonb ->> 'role'), '');
        EXCEPTION WHEN others THEN
            v_jwt_role := '';
        END;
    END IF;
    IF v_jwt_role = '' THEN
        v_jwt_role := coalesce(nullif(current_setting('request.jwt.claim.role', true), ''), '');
    END IF;

    -- Defense-in-depth PostgREST caller check: only `service_role` may invoke via API.
    -- Direct SQL Editor superuser maintenance has `v_jwt_role = ''` and `auth.uid() IS NULL`
    -- while non-owners lack PostgreSQL EXECUTE privilege.
    IF (v_jwt_role <> '' AND v_jwt_role <> 'service_role')
       OR (auth.uid() IS NOT NULL AND auth.uid() IS DISTINCT FROM p_user_id)
    THEN
        RAISE EXCEPTION 'Forbidden: service_role authorization required' USING ERRCODE = '42501';
    END IF;

    IF p_user_id IS NULL THEN
        RAISE EXCEPTION 'User ID is required' USING ERRCODE = '22023';
    END IF;

    IF v_clean_phone IS NOT NULL AND v_clean_phone !~ '^\+?[0-9\s\-()]{7,25}$' THEN
        RAISE EXCEPTION 'Invalid phone format' USING ERRCODE = '22023';
    END IF;

    SELECT *
      INTO v_profile
      FROM public.profiles
     WHERE id = p_user_id
       FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Profile not found: %', p_user_id USING ERRCODE = 'P0002';
    END IF;

    IF EXISTS (
        SELECT 1
          FROM public.user_roles ur
         WHERE ur.user_id = p_user_id
           AND ur.role = 'admin'
           AND ur.revoked_at IS NULL
    ) THEN
        RAISE EXCEPTION 'Administrator accounts cannot submit student applications' USING ERRCODE = '42501';
    END IF;

    IF v_profile.account_status = 'active' THEN
        RAISE EXCEPTION 'Account is already active' USING ERRCODE = '23505';
    END IF;

    IF v_profile.account_status IN ('suspended', 'archived') THEN
        RAISE EXCEPTION 'Suspended or archived accounts cannot reapply' USING ERRCODE = '42501';
    END IF;

    IF EXISTS (
        SELECT 1
          FROM public.applications a
         WHERE a.user_id = p_user_id
           AND a.status IN ('pending', 'approved')
    ) THEN
        RAISE EXCEPTION 'An active or pending application already exists for this user' USING ERRCODE = '23505';
    END IF;

    UPDATE public.profiles
       SET account_status = 'pending',
           phone = coalesce(v_clean_phone, phone),
           learning_goals = coalesce(v_clean_goals, learning_goals),
           updated_at = now()
     WHERE id = p_user_id
    RETURNING * INTO v_updated_prof;

    INSERT INTO public.applications (
        user_id,
        status,
        submitted_at
    )
    VALUES (
        p_user_id,
        'pending',
        now()
    )
    RETURNING * INTO v_new_app;

    INSERT INTO public.audit_logs (
        actor_id,
        actor_role,
        action,
        entity_type,
        entity_id,
        metadata
    )
    VALUES (
        p_user_id,
        'system',
        'application.reapply',
        'application',
        v_new_app.id,
        jsonb_build_object(
            'reference_code', v_new_app.reference_code,
            'previous_account_status', v_profile.account_status
        )
    );

    RETURN jsonb_build_object(
        'application', to_jsonb(v_new_app),
        'profile', to_jsonb(v_updated_prof)
    );
END;
$$;

REVOKE ALL ON FUNCTION public.reapply_application_atomic(uuid, text, text)
    FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.reapply_application_atomic(uuid, text, text)
    TO service_role;

-- 5. Hardened `get_admin_dashboard_stats()` (Backend `service_role` + Strict Admin Verification)
--    Aligns `active_students` with `is_active_student()` (`account_status = 'active'` AND `a.status = 'approved'`)
--    and removes the `current_user` SECURITY DEFINER pitfall.
CREATE OR REPLACE FUNCTION public.get_admin_dashboard_stats()
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    v_claims_raw             text := nullif(current_setting('request.jwt.claims', true), '');
    v_jwt_role               text := '';
    v_total_registered_users integer := 0;
    v_pending_applications   integer := 0;
    v_approved_applications  integer := 0;
    v_rejected_applications  integer := 0;
    v_active_students        integer := 0;
    v_suspended_accounts     integer := 0;
    v_active_enrollments     integer := 0;
    v_completed_enrollments  integer := 0;
    v_revoked_enrollments    integer := 0;
    v_published_courses      integer := 0;
    v_draft_courses          integer := 0;
    v_total_courses          integer := 0;
    v_total_modules          integer := 0;
    v_published_lessons      integer := 0;
    v_total_lessons          integer := 0;
    v_completed_lessons      integer := 0;
BEGIN
    IF v_claims_raw IS NOT NULL THEN
        BEGIN
            v_jwt_role := coalesce((v_claims_raw::jsonb ->> 'role'), '');
        EXCEPTION WHEN others THEN
            v_jwt_role := '';
        END;
    END IF;
    IF v_jwt_role = '' THEN
        v_jwt_role := coalesce(nullif(current_setting('request.jwt.claim.role', true), ''), '');
    END IF;

    -- Defense-in-depth authorization guard (never relies on `current_user` inside SECURITY DEFINER):
    IF (v_jwt_role <> '' AND v_jwt_role <> 'service_role' AND NOT public.is_admin())
       OR (v_jwt_role = '' AND auth.uid() IS NOT NULL AND NOT public.is_admin())
    THEN
        RAISE EXCEPTION 'Forbidden: admin authorization required' USING ERRCODE = '42501';
    END IF;

    SELECT count(*)::integer
      INTO v_total_registered_users
      FROM public.profiles p
     WHERE p.account_status <> 'archived'
       AND NOT EXISTS (
           SELECT 1
             FROM public.user_roles ur
            WHERE ur.user_id = p.id
              AND ur.role = 'admin'
              AND ur.revoked_at IS NULL
       );

    SELECT
        count(*) FILTER (WHERE a.status = 'pending')::integer,
        count(*) FILTER (WHERE a.status = 'approved')::integer,
        count(*) FILTER (WHERE a.status = 'rejected')::integer
      INTO v_pending_applications, v_approved_applications, v_rejected_applications
      FROM public.applications a
      JOIN public.profiles p ON p.id = a.user_id
     WHERE NOT EXISTS (
         SELECT 1
           FROM public.user_roles ur
          WHERE ur.user_id = p.id
            AND ur.role = 'admin'
            AND ur.revoked_at IS NULL
     );

    SELECT
        count(*) FILTER (
            WHERE p.account_status = 'active'
              AND EXISTS (
                  SELECT 1
                    FROM public.applications a
                   WHERE a.user_id = p.id
                     AND a.status = 'approved'
              )
        )::integer,
        count(*) FILTER (WHERE p.account_status = 'suspended')::integer
      INTO v_active_students, v_suspended_accounts
      FROM public.profiles p
     WHERE EXISTS (
         SELECT 1
           FROM public.user_roles ur
          WHERE ur.user_id = p.id
            AND ur.role = 'student'
            AND ur.revoked_at IS NULL
     )
       AND NOT EXISTS (
         SELECT 1
           FROM public.user_roles ur2
          WHERE ur2.user_id = p.id
            AND ur2.role = 'admin'
            AND ur2.revoked_at IS NULL
     );

    SELECT
        count(*) FILTER (WHERE status = 'active')::integer,
        count(*) FILTER (WHERE status = 'completed')::integer,
        count(*) FILTER (WHERE status = 'revoked')::integer
      INTO v_active_enrollments, v_completed_enrollments, v_revoked_enrollments
      FROM public.enrollments;

    SELECT
        count(*) FILTER (WHERE is_published = true)::integer,
        count(*) FILTER (WHERE status = 'draft')::integer,
        count(*) FILTER (WHERE status <> 'archived')::integer
      INTO v_published_courses, v_draft_courses, v_total_courses
      FROM public.courses;

    SELECT count(*)::integer
      INTO v_total_modules
      FROM public.modules
     WHERE status <> 'archived';

    SELECT
        count(*) FILTER (WHERE is_published = true)::integer,
        count(*) FILTER (WHERE status <> 'archived')::integer
      INTO v_published_lessons, v_total_lessons
      FROM public.lessons;

    SELECT count(*)::integer
      INTO v_completed_lessons
      FROM public.lesson_progress
     WHERE status = 'completed';

    RETURN jsonb_build_object(
        'total_registered_users', v_total_registered_users,
        'pending_applications', v_pending_applications,
        'approved_applications', v_approved_applications,
        'rejected_applications', v_rejected_applications,
        'active_students', v_active_students,
        'suspended_accounts', v_suspended_accounts,
        'suspended_students', v_suspended_accounts,
        'active_enrollments', v_active_enrollments,
        'completed_enrollments', v_completed_enrollments,
        'revoked_enrollments', v_revoked_enrollments,
        'published_courses', v_published_courses,
        'draft_courses', v_draft_courses,
        'total_courses', v_total_courses,
        'total_modules', v_total_modules,
        'published_lessons', v_published_lessons,
        'total_lessons', v_total_lessons,
        'completed_lessons', v_completed_lessons
    );
END;
$$;

REVOKE ALL ON FUNCTION public.get_admin_dashboard_stats()
    FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_admin_dashboard_stats()
    TO service_role;

-- 6. Harden `review_application_atomic()` so ONLY `pending` applications of non-admin,
--    non-suspended/non-archived users can be reviewed (prevents historical review corruption
--    and suspension bypass), with strict PostgREST `service_role` verification.
CREATE OR REPLACE FUNCTION public.review_application_atomic(
    p_application_id   uuid,
    p_decision         public.application_status,
    p_reviewed_by      uuid,
    p_rejection_reason text DEFAULT NULL,
    p_internal_note    text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    v_claims_raw text := nullif(current_setting('request.jwt.claims', true), '');
    v_jwt_role   text := '';
    v_existing   public.applications%ROWTYPE;
    v_target_prf public.profiles%ROWTYPE;
    v_app        public.applications%ROWTYPE;
    v_profile    public.profiles%ROWTYPE;
    v_now        timestamptz := now();
BEGIN
    IF v_claims_raw IS NOT NULL THEN
        BEGIN
            v_jwt_role := coalesce((v_claims_raw::jsonb ->> 'role'), '');
        EXCEPTION WHEN others THEN
            v_jwt_role := '';
        END;
    END IF;
    IF v_jwt_role = '' THEN
        v_jwt_role := coalesce(nullif(current_setting('request.jwt.claim.role', true), ''), '');
    END IF;

    IF (v_jwt_role <> '' AND v_jwt_role <> 'service_role')
       OR (v_jwt_role = '' AND auth.uid() IS NOT NULL)
    THEN
        RAISE EXCEPTION 'Forbidden: service_role authorization required' USING ERRCODE = '42501';
    END IF;

    IF p_decision NOT IN ('approved', 'rejected') THEN
        RAISE EXCEPTION 'Invalid application decision' USING ERRCODE = '22023';
    END IF;

    SELECT *
      INTO v_existing
      FROM public.applications
     WHERE id = p_application_id
       FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Application not found' USING ERRCODE = 'P0002';
    END IF;

    IF v_existing.status <> 'pending' THEN
        RAISE EXCEPTION 'Yalnız gözləmədə (pending) olan müraciətlər təsdiq və ya rədd edilə bilər.'
            USING ERRCODE = 'P0001';
    END IF;

    SELECT *
      INTO v_target_prf
      FROM public.profiles
     WHERE id = v_existing.user_id
       FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Applicant profile not found' USING ERRCODE = 'P0002';
    END IF;

    IF EXISTS (
        SELECT 1
          FROM public.user_roles ur
         WHERE ur.user_id = v_existing.user_id
           AND ur.role = 'admin'
           AND ur.revoked_at IS NULL
    ) THEN
        RAISE EXCEPTION 'Administrator accounts cannot be modified via application review'
            USING ERRCODE = '42501';
    END IF;

    IF v_target_prf.account_status IN ('suspended', 'archived') THEN
        RAISE EXCEPTION 'Suspended or archived accounts cannot be modified via application review'
            USING ERRCODE = '42501';
    END IF;

    UPDATE public.applications
       SET status = p_decision,
           reviewed_by = p_reviewed_by,
           reviewed_at = v_now,
           rejection_reason = CASE WHEN p_decision = 'rejected' THEN p_rejection_reason ELSE NULL END
     WHERE id = p_application_id
    RETURNING * INTO v_app;

    UPDATE public.profiles
       SET account_status = CASE
               WHEN p_decision = 'approved' THEN 'active'::public.account_status
               ELSE 'rejected'::public.account_status
           END
     WHERE id = v_app.user_id
    RETURNING * INTO v_profile;

    IF p_internal_note IS NOT NULL AND char_length(btrim(p_internal_note)) > 0 THEN
        INSERT INTO public.application_notes (application_id, author_id, note)
        VALUES (p_application_id, p_reviewed_by, btrim(p_internal_note));
    END IF;

    RETURN jsonb_build_object(
        'application', to_jsonb(v_app),
        'profile', to_jsonb(v_profile)
    );
END;
$$;

REVOKE ALL ON FUNCTION public.review_application_atomic(uuid, public.application_status, uuid, text, text)
    FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.review_application_atomic(uuid, public.application_status, uuid, text, text)
    TO service_role;

-- 7. Keep `lesson_progress.course_id` synchronized when an admin moves a lesson to another module/course.
CREATE OR REPLACE FUNCTION public.sync_lesson_progress_on_lesson_move()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    v_new_course_id uuid;
BEGIN
    IF NEW.module_id IS DISTINCT FROM OLD.module_id THEN
        SELECT m.course_id
          INTO v_new_course_id
          FROM public.modules m
         WHERE m.id = NEW.module_id;

        IF v_new_course_id IS NOT NULL THEN
            UPDATE public.lesson_progress
               SET course_id = v_new_course_id
             WHERE lesson_id = NEW.id
               AND course_id IS DISTINCT FROM v_new_course_id;
        END IF;
    END IF;
    RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.sync_lesson_progress_on_lesson_move()
    FROM PUBLIC, anon, authenticated, service_role;

DROP TRIGGER IF EXISTS trg_lessons_sync_progress_course ON public.lessons;
CREATE TRIGGER trg_lessons_sync_progress_course
    AFTER UPDATE OF module_id ON public.lessons
    FOR EACH ROW
    EXECUTE FUNCTION public.sync_lesson_progress_on_lesson_move();
