import crypto from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getProjectBySlug } from '../../src/shared/content/projects/index.js';
import { SQL_PRACTICE_EXERCISES } from '../../src/features/sql-runner/sqlExercises.js';
import type {
  AdminApplicationView,
  AdminCourseHierarchyOption,
  AdminDashboardStats,
  AdminLessonEditorPayload,
  AdminPlatformSettings,
  AdminProjectSubmissionView,
  AdminQuiz,
  AdminRecentApplicationSummary,
  AdminRecentStudentSummary,
  AdminStudentDetailView,
  AdminStudentView,
  AppRole,
  Application,
  ApplicationNote,
  AuditLogEntry,
  AuthSessionUser,
  Course,
  CurriculumOutlineModule,
  Enrollment,
  ExerciseAttemptSummary,
  ExerciseTestCase,
  LessonContentBlock,
  LessonItem,
  LessonProgressRecord,
  LessonViewPayload,
  ModuleItem,
  Profile,
  ProjectTestEvidenceItem,
  PublicExercise,
  PublicPlatformSettings,
  PublicQuiz,
  QuizAttemptResult,
  QuizAttemptSummary,
  SqlExerciseAttemptRecord,
  StudentCodeDraft,
  StudentCourseWithProgress,
  StudentProgressOverview,
  StudentProjectProgressRow,
  StudentSqlExercisesSummary,
} from '../../src/shared/types/domain.js';
import { HttpError, sanitizeIpForDb } from './http.js';
import {
  gradeSqlExerciseOnServer,
  validateProjectSubmissionOnServer,
} from './phase2Validator.js';
import type { AuditContext, AuditLogFilter, KoderaRepository } from './repository.js';
import {
  buildStudentCoursesWithProgress,
  buildStudentProgressOverview,
  type LearningPlanExerciseInput,
  type LearningPlanLessonInput,
  type LearningPlanModuleInput,
  type LearningPlanQuizInput,
} from './studentLearningPlan.js';
import type {
  AdminProjectReviewInput,
  ApplicationReviewInput,
  CodeDraftUpsertInput,
  ContentBlockUpsertInput,
  CourseUpsertInput,
  ExerciseAttemptCreateInput,
  ExercisePatchInput,
  ExerciseUpsertInput,
  LessonProgressUpdateInput,
  LessonUpsertInput,
  MediaUploadInput,
  ModuleUpsertInput,
  PlatformSettingsUpdateInput,
  ProfileUpdateInput,
  ProjectDraftSaveInput,
  ProjectSubmitInput,
  QuizPatchInput,
  QuizSubmitInput,
  QuizUpsertInput,
  ReapplyInput,
  RegisterInput,
  SqlExerciseAttemptSubmitInput,
} from './types.js';

function unwrap<T>(v: T | T[] | null | undefined): T | null {
  return Array.isArray(v) ? (v[0] ?? null) : (v ?? null);
}

function isMissingPhase2RelationError(
  error: { message?: string; code?: string } | null | undefined,
): boolean {
  if (!error) return false;
  const code = (error.code ?? '').toUpperCase();
  return code === '42P01' || code === 'PGRST205';
}

function assertPhase2TableReady(
  error: { message?: string; code?: string } | null | undefined,
): void {
  if (isMissingPhase2RelationError(error)) {
    throw new HttpError(
      503,
      'MIGRATION_0011_REQUIRED',
      'Phase 2 verilənlər bazası cədvəlləri hələ yaradılmayıb. Zəhmət olmasa Supabase-də 0011 miqrasiyasını icra edin.',
    );
  }
}

function normalizeProjectRow(raw: Record<string, unknown>): StudentProjectProgressRow {
  const checkedSteps = Array.isArray(raw.checked_steps)
    ? raw.checked_steps.filter((n): n is number => typeof n === 'number' && Number.isInteger(n))
    : [];
  const testEvidence = Array.isArray(raw.test_evidence)
    ? (raw.test_evidence as ProjectTestEvidenceItem[])
    : [];
  const rawSource = raw.verification_source;
  const verificationSource =
    rawSource === 'client_reported' ||
    rawSource === 'server_sql_verified' ||
    rawSource === 'teacher_approved'
      ? rawSource
      : 'none';
  return {
    ...(raw as unknown as StudentProjectProgressRow),
    checked_steps: checkedSteps,
    test_evidence: testEvidence,
    verification_source: verificationSource,
  };
}

function isServiceRoleTablePrivilegeError(
  error: { message?: string; code?: string } | null | undefined,
): boolean {
  const msg = (error?.message ?? '').toLowerCase();
  return Boolean(
    error?.code === '42501' &&
      (msg.includes('permission denied for table') ||
        msg.includes('permission denied for function') ||
        msg.includes('permission denied for schema') ||
        msg.includes('permission denied for sequence') ||
        msg.includes('permission denied for view')),
  );
}

function classifySupabaseUpstreamError(
  error: { message?: string; code?: string; details?: string; status?: number } | null | undefined,
): HttpError | null {
  if (!error) return null;
  const code = (error.code ?? '').toUpperCase();
  const combined = `${error.message ?? ''} ${error.details ?? ''}`.toLowerCase();

  if (
    error.status === 0 ||
    combined.includes('fetch failed') ||
    combined.includes('failed to fetch') ||
    combined.includes('enotfound') ||
    combined.includes('econnrefused') ||
    combined.includes('connecttimeouterror') ||
    combined.includes('und_err_connect_timeout') ||
    combined.includes('invalid header') ||
    combined.includes('invalid character') ||
    combined.includes('invalid url')
  ) {
    let reason = 'FETCH_FAILED';
    if (combined.includes('enotfound')) reason = 'DNS_ENOTFOUND';
    else if (combined.includes('connecttimeouterror') || combined.includes('und_err_connect_timeout') || combined.includes('etimedout')) reason = 'CONNECT_TIMEOUT';
    else if (combined.includes('invalid header') || combined.includes('invalid character')) reason = 'INVALID_HEADER_CHARS';
    else if (combined.includes('invalid url')) reason = 'INVALID_URL';
    else if (combined.includes('econnrefused')) reason = 'CONN_REFUSED';
    else if (combined.includes('cert') || combined.includes('tls') || combined.includes('ssl')) reason = 'TLS_ERROR';

    return new HttpError(
      503,
      'SUPABASE_CONNECTION_FAILED',
      'Supabase serverinə qoşulmaq mümkün olmadı. Serverdəki SUPABASE_URL ünvanının dəqiqliyini (https://<project-ref>.supabase.co) və Supabase layihəsinin aktiv olduğunu yoxlayın.',
      { reason },
    );
  }

  if (
    code === 'UNAUTHORIZED_INVALID_API_KEY' ||
    code === 'UNAUTHORIZED_MISSING_API_KEY' ||
    combined.includes('invalid api key') ||
    combined.includes('no api key found') ||
    combined.includes('forbidden use of secret api key') ||
    combined.includes('unrecognized supabase api key')
  ) {
    return new HttpError(
      500,
      'SUPABASE_API_KEY_INVALID',
      'Serverdəki Supabase API açarı (SUPABASE_SERVICE_ROLE_KEY / SUPABASE_ANON_KEY) etibarsızdır və ya SUPABASE_URL layihəsinə uyğun deyil.',
      { reason: 'HTTP_401_INVALID_API_KEY' },
    );
  }

  if (code === '42P01' || code === '42883' || code === 'PGRST205' || code === 'PGRST202') {
    return new HttpError(
      500,
      'DB_SCHEMA_MISSING',
      'Supabase verilənlər bazasında lazımi cədvəl və ya funksiyalar tapılmadı. Supabase SQL Editor-da miqrasiyaların (0001–0010) və ilkin kurs toxumunun icra edildiyini yoxlayın.',
      { reason: `PGRST_SCHEMA_${code}` },
    );
  }

  return null;
}

function throwMappedSupabaseAuthError(
  error: { message?: string; code?: string; name?: string; status?: number },
  mode: 'student' | 'admin',
): never {
  const upstream = classifySupabaseUpstreamError(error);
  if (upstream) {
    console.error('[Kodera Supabase Auth Upstream Error]', error.code, error.status, error.message);
    throw upstream;
  }

  const code = (error.code ?? '').toLowerCase();
  const msg = (error.message ?? '').toLowerCase();
  const name = (error.name ?? '').toLowerCase();

  if (name.includes('retryablefetch')) {
    console.error('[Kodera Supabase Auth Network Error]', error.name, error.message);
    throw new HttpError(
      503,
      'SUPABASE_CONNECTION_FAILED',
      'Supabase Auth servisinə qoşulmaq mümkün olmadı. Serverdəki SUPABASE_URL ünvanının dəqiqliyini və Supabase layihəsinin aktiv olduğunu yoxlayın.',
    );
  }

  if (
    code === 'over_request_rate_limit' ||
    error.status === 429 ||
    msg.includes('too many requests') ||
    msg.includes('rate limit')
  ) {
    throw new HttpError(
      429,
      'RATE_LIMIT_EXCEEDED',
      mode === 'admin'
        ? 'Çox sayda administrator giriş cəhdi edildi. Bir az sonra yenidən yoxlayın.'
        : 'Çox sayda giriş cəhdi edildi. Bir az sonra yenidən yoxlayın.',
    );
  }

  if (code === 'user_banned' || msg.includes('banned')) {
    throw new HttpError(403, 'ACCOUNT_BANNED', 'Bu hesabın girişi müvəqqəti məhdudlaşdırılıb.');
  }

  if (mode === 'admin' && (code === 'email_not_confirmed' || msg.includes('email not confirmed'))) {
    throw new HttpError(
      403,
      'EMAIL_NOT_CONFIRMED',
      'Administrator email ünvanı hələ təsdiqlənməyib. Supabase Authentication bölməsində email təsdiqini tamamlayın.',
    );
  }

  throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email və ya şifrə yanlışdır.');
}

function assertNoDbError(
  error: { message: string; code?: string; details?: string } | null,
  fallback: string,
): void {
  if (!error) return;
  if (error.code === '23505') {
    throw new HttpError(409, 'DUPLICATE_RECORD', 'Bu məlumat artıq mövcuddur (təkrarlanan slug və ya sıra nömrəsi).');
  }
  if (error.code === '42501') {
    if (isServiceRoleTablePrivilegeError(error)) {
      console.error(
        '[Kodera DB Privilege Error]',
        error.message,
        '-> Execute supabase/migrations/20261126000009_repair_service_role_grants_and_stats.sql in Supabase SQL Editor.',
      );
      throw new HttpError(
        500,
        'DB_SERVICE_ROLE_PRIVILEGE_MISSING',
        'Verilənlər bazasında yazma icazəsi yenilənməyib. Administrator tərəfindən verilənlər bazası miqrasiyaları icra edilməlidir.',
      );
    }
    throw new HttpError(403, 'FORBIDDEN', 'Bu əməliyyat üçün icazəniz yoxdur.');
  }
  if (error.code === 'PGRST116' || error.code === 'P0002') {
    throw new HttpError(404, 'NOT_FOUND', 'Axtarılan məlumat tapılmadı.');
  }
  if (error.code === 'P0001') {
    const msg = error.message.toLowerCase();
    if (msg.includes('rate limit')) {
      throw new HttpError(429, 'RATE_LIMIT_EXCEEDED', 'Çox tez-tez sorğu göndərirsiniz.');
    }
    if (msg.includes('maximum quiz attempts')) {
      throw new HttpError(400, 'MAX_ATTEMPTS_REACHED', 'Bu quiz üçün maksimum cəhd limitinə çatmısınız.');
    }
    if (msg.includes('pending') || msg.includes('gözləmədə')) {
      throw new HttpError(409, 'APPLICATION_ALREADY_REVIEWED', error.message);
    }
    throw new HttpError(400, 'OPERATION_NOT_ALLOWED', fallback);
  }
  if (error.code === '23503') {
    throw new HttpError(
      409,
      'REFERENTIAL_CONSTRAINT',
      'Bu obyektə bağlı alt məlumatlar (modullar, dərslər və ya təyinatlar) olduğu üçün silinə bilməz.',
    );
  }
  if (
    error.code === '22P02' ||
    error.code === '22023' ||
    error.code === '23514' ||
    error.code === '22007' ||
    error.code === '22008'
  ) {
    throw new HttpError(400, 'INVALID_INPUT', 'Göndərilən məlumatlar və ya ID formatı düzgün deyil.');
  }

  const upstream = classifySupabaseUpstreamError(error);
  if (upstream) {
    console.error('[Kodera Supabase Upstream Error]', error.code, error.message, error.details);
    throw upstream;
  }

  // Never leak raw PostgreSQL / PostgREST messages to HTTP clients
  console.error('[Kodera DB Error]', error.code, error.message, error.details);
  throw new HttpError(500, 'DATABASE_ERROR', fallback);
}

interface OutlineRpcRow {
  module_id: string;
  module_slug: string;
  module_title: string;
  module_sort_order: number;
  is_public: boolean;
  can_access: boolean;
  lesson_id: string | null;
  lesson_slug: string | null;
  lesson_title: string | null;
  lesson_sort_order: number | null;
  estimated_minutes: number | null;
}

/**
 * Production & Staging repository backed by Supabase PostgreSQL, Auth & Storage.
 * - Uses user-scoped RLS clients (`authenticated` / `anon`) for reads where appropriate (defense-in-depth).
 * - Uses `SUPABASE_SERVICE_ROLE_KEY` strictly on the server for validated administrative & learning writes.
 */
export class SupabaseRepository implements KoderaRepository {
  private admin: SupabaseClient;
  private supabaseUrl: string;
  private serviceRoleKey: string;
  private anonKey: string | null;
  private appUrl: string;

  constructor(config: {
    supabaseUrl: string;
    serviceRoleKey: string;
    anonKey?: string;
    appUrl: string;
  }) {
    this.supabaseUrl = config.supabaseUrl;
    this.serviceRoleKey = config.serviceRoleKey;
    this.anonKey = config.anonKey ?? null;
    this.appUrl = config.appUrl;

    this.admin = createClient(config.supabaseUrl, config.serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }

  /** Fresh ephemeral anon client per auth/public operation so no GoTrue session state persists across requests. */
  private createEphemeralAnonClient(): SupabaseClient {
    return createClient(this.supabaseUrl, this.anonKey ?? this.serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }

  private userScopedClient(accessToken: string): SupabaseClient {
    return createClient(this.supabaseUrl, this.anonKey ?? this.serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: `Bearer ${accessToken}` } },
    });
  }

  /** Returns user-scoped RLS client when JWT is present, otherwise server admin client. */
  private readClient(accessToken?: string): SupabaseClient {
    return accessToken ? this.userScopedClient(accessToken) : this.admin;
  }

  /** Returns user-scoped RLS client when JWT is present, otherwise ephemeral anon client. */
  private publicOrUserReadClient(accessToken?: string): SupabaseClient {
    return accessToken ? this.userScopedClient(accessToken) : this.createEphemeralAnonClient();
  }

  private async writeAudit(
    audit: AuditContext,
    action: string,
    entityType: string,
    entityId: string | null,
    metadata: Record<string, unknown> = {},
  ): Promise<void> {
    const safeIp = sanitizeIpForDb(audit.ipAddress);
    const { error } = await this.admin.from('audit_logs').insert({
      actor_id: audit.actorId,
      actor_role: audit.actorRole,
      action,
      entity_type: entityType,
      entity_id: entityId,
      metadata,
      ip_address: safeIp,
      user_agent: audit.userAgent ? audit.userAgent.slice(0, 500) : null,
    });
    if (error) {
      console.error('[Kodera Audit Write Error]', action, entityType, error.code, error.message);
    }
  }

  async checkRateLimit(
    bucketKey: string,
    action: string,
    windowSeconds: number,
    maxRequests: number,
  ): Promise<boolean> {
    const safeBucket = bucketKey.trim().slice(0, 200);
    const safeAction = action.trim().slice(0, 60);
    const { data, error } = await this.admin.rpc('check_and_record_rate_limit', {
      p_bucket_key: safeBucket,
      p_action: safeAction,
      p_window_seconds: windowSeconds,
      p_max_requests: maxRequests,
    });
    if (error) {
      console.error('[RateLimit RPC Error]', error.code, error.message);
      return true;
    }
    return Boolean(data);
  }

  async resolveUserByToken(token: string): Promise<AuthSessionUser | null> {
    const { data: authData, error: authErr } = await this.admin.auth.getUser(token);
    if (authErr) {
      const upstream = classifySupabaseUpstreamError(authErr);
      if (upstream) {
        console.error('[Kodera resolveUserByToken Upstream Error]', authErr.code, authErr.status, authErr.message);
        throw upstream;
      }
      return null;
    }
    if (!authData.user) return null;

    const authUser = authData.user;
    const userId = authUser.id;
    const scoped = this.userScopedClient(token);
    const [profileRes, rolesRes, appsRes] = await Promise.all([
      scoped.from('profiles').select('*').eq('id', userId).maybeSingle(),
      scoped.from('user_roles').select('role').eq('user_id', userId).is('revoked_at', null),
      scoped
        .from('applications')
        .select('*')
        .eq('user_id', userId)
        .order('submitted_at', { ascending: false }),
    ]);

    if (profileRes.error) {
      console.error('[Kodera resolveUserByToken Error]', profileRes.error.code, profileRes.error.message);
      assertNoDbError(profileRes.error, 'İstifadəçi profili oxunmadı.');
    }

    let profile = (profileRes.data as Profile | null) ?? null;
    let roles = ((rolesRes.data ?? []) as Array<{ role: AppRole }>).map((r) => r.role);
    let applicationHistory = ((appsRes.data ?? []) as Application[]);

    // Auto-provision profile, student role, and PENDING application for OAuth users ONLY if genuinely missing
    if (!profile && authUser.email) {
      const settings = await this.getPublicSettings();
      if (!settings.registration_enabled) {
        return null;
      }

      const stripCtl = (val: string, keepNewline = false) => {
        let out = '';
        for (let i = 0; i < val.length; i++) {
          const code = val.charCodeAt(i);
          if (keepNewline && (code === 9 || code === 10 || code === 13)) {
            out += val[i];
          } else if (code >= 32 && code !== 127) {
            out += val[i];
          }
        }
        return out;
      };

      const meta = (authUser.user_metadata ?? {}) as Record<string, unknown>;
      const candidateName = stripCtl(
        (typeof meta.full_name === 'string' && meta.full_name.trim()) ||
          [
            typeof meta.first_name === 'string' ? meta.first_name.trim() : '',
            typeof meta.last_name === 'string' ? meta.last_name.trim() : '',
          ]
            .filter(Boolean)
            .join(' ')
            .trim() ||
          (typeof meta.name === 'string' && meta.name.trim()) ||
          authUser.email.split('@')[0] ||
          'İstifadəçi',
      )
        .trim()
        .slice(0, 120);
      const safeFullName = candidateName.length >= 2 ? candidateName : 'İstifadəçi';

      const rawAvatar =
        (typeof meta.avatar_url === 'string' && meta.avatar_url.trim()) ||
        (typeof meta.picture === 'string' && meta.picture.trim()) ||
        null;
      const safeAvatarUrl =
        rawAvatar &&
        rawAvatar.length <= 500 &&
        /^https:\/\/[A-Za-z0-9.-]+(:[0-9]{1,5})?(\/[^\s<>"]*)?$/.test(rawAvatar) &&
        stripCtl(rawAvatar) === rawAvatar
          ? rawAvatar
          : null;

      const rawPhone =
        typeof meta.phone === 'string' && meta.phone.trim() ? meta.phone.trim() : null;
      const safePhone =
        rawPhone && /^\+?[0-9\s\-()]{7,25}$/.test(rawPhone) ? rawPhone : null;

      const learningGoals =
        typeof meta.learning_goals === 'string' && meta.learning_goals.trim()
          ? stripCtl(meta.learning_goals, true).trim().slice(0, 1000) || null
          : null;

      const { data: createdProf, error: insertProfErr } = await this.admin
        .from('profiles')
        .insert({
          id: userId,
          email: authUser.email.toLowerCase().trim(),
          full_name: safeFullName,
          phone: safePhone,
          learning_goals: learningGoals,
          avatar_url: safeAvatarUrl,
          account_status: 'pending',
        })
        .select('*')
        .maybeSingle();

      if (createdProf) {
        profile = createdProf as Profile;
      } else if (insertProfErr?.code === '23505') {
        const { data: existingProf } = await this.admin
          .from('profiles')
          .select('*')
          .eq('id', userId)
          .maybeSingle();
        if (existingProf) profile = existingProf as Profile;
      }
    }

    if (!profile) return null;

    if (roles.length === 0) {
      const { data: adminRoles } = await this.admin
        .from('user_roles')
        .select('role')
        .eq('user_id', userId)
        .is('revoked_at', null);
      const existingRoles = ((adminRoles ?? []) as Array<{ role: AppRole }>).map((r) => r.role);
      if (existingRoles.length > 0) {
        roles = existingRoles;
      } else {
        await this.admin.from('user_roles').insert({ user_id: userId, role: 'student' });
        roles = ['student'];
      }
    }

    const isAdmin = roles.includes('admin') && profile.account_status === 'active';

    if (!isAdmin && applicationHistory.length === 0) {
      const { data: existingAdminApps } = await this.admin
        .from('applications')
        .select('*')
        .eq('user_id', userId)
        .order('submitted_at', { ascending: false });

      if (existingAdminApps && existingAdminApps.length > 0) {
        applicationHistory = existingAdminApps as Application[];
      } else {
        const { data: createdApp } = await this.admin
          .from('applications')
          .insert({
            user_id: userId,
            status: 'pending',
            submitted_at: new Date().toISOString(),
          })
          .select('*')
          .maybeSingle();
        if (createdApp) {
          applicationHistory = [createdApp as Application];
        }
      }
    }

    const approvedApp = applicationHistory.find((a) => a.status === 'approved');
    const application = approvedApp ?? applicationHistory[0] ?? null;
    const isApplicationApproved = application?.status === 'approved';

    // Enforce strict invariant: a non-admin student without an APPROVED application
    // cannot evaluate as active even if profile.account_status drifted.
    if (!isAdmin && profile.account_status === 'active' && !isApplicationApproved) {
      profile = {
        ...profile,
        account_status: application?.status === 'rejected' ? 'rejected' : 'pending',
      };
    }

    const isActiveStudent =
      !isAdmin &&
      roles.includes('student') &&
      profile.account_status === 'active' &&
      isApplicationApproved;

    return {
      profile,
      roles,
      isAdmin,
      isActiveStudent,
      application,
      application_history: applicationHistory,
    };
  }

  async registerStudent(
    input: RegisterInput,
    meta?: { ipAddress: string; userAgent: string },
  ): Promise<{
    access_token?: string;
    requires_email_verification: boolean;
    reference_code: string;
    user?: AuthSessionUser;
  }> {
    const settings = await this.getPublicSettings();
    if (!settings.registration_enabled) {
      throw new HttpError(403, 'REGISTRATION_CLOSED', 'Hazırda yeni qeydiyyat bağlıdır.');
    }

    const normalizedEmail = input.email.trim().toLowerCase();
    const userMetadata = {
      full_name: input.full_name,
      first_name: input.first_name ?? null,
      last_name: input.last_name ?? null,
      phone: input.phone ?? null,
      learning_goals: input.learning_goals ?? null,
    };

    const ephemeralAnon = this.createEphemeralAnonClient();
    let userId: string | undefined;
    let accessToken: string | undefined;

    // Admin-approval registration mode: create Auth user via service_role with email_confirm: true
    // so Supabase does NOT gate the user on an email confirmation link before showing their
    // PENDING application status. Account access remains strictly PENDING until admin approval.
    const adminAuth = (this.admin.auth as unknown as {
      admin?: {
        createUser?: (args: {
          email: string;
          password: string;
          email_confirm: boolean;
          user_metadata: Record<string, unknown>;
        }) => Promise<{ data?: { user?: { id: string } | null }; error?: { message: string; status?: number } | null }>;
      };
    }).admin;

    if (adminAuth && typeof adminAuth.createUser === 'function') {
      const { data: createdData, error: createErr } = await adminAuth.createUser({
        email: normalizedEmail,
        password: input.password,
        email_confirm: true,
        user_metadata: userMetadata,
      });

      if (createErr) {
        const lower = createErr.message.toLowerCase();
        if (
          lower.includes('already registered') ||
          lower.includes('already been registered') ||
          lower.includes('already exists') ||
          lower.includes('duplicate')
        ) {
          throw new HttpError(409, 'EMAIL_EXISTS', 'Bu email ünvanı artıq qeydiyyatdadır.');
        }
        if (lower.includes('rate limit') || createErr.status === 429) {
          throw new HttpError(
            429,
            'RATE_LIMIT_EXCEEDED',
            'Çox sayda qeydiyyat sorğusu göndərildi. Bir az sonra cəhd edin.',
          );
        }
        console.error('[Kodera AdminCreateUser Error]', createErr.status, createErr.message);
        throw new HttpError(
          400,
          'REGISTRATION_FAILED',
          'Qeydiyyat zamanı xəta baş verdi. Məlumatları yoxlayıb yenidən cəhd edin.',
        );
      }

      userId = createdData?.user?.id;

      const signInFn = (ephemeralAnon.auth as unknown as {
        signInWithPassword?: (args: { email: string; password: string }) => Promise<{
          data?: { session?: { access_token?: string } | null };
          error?: unknown;
        }>;
      }).signInWithPassword;

      if (typeof signInFn === 'function') {
        const { data: signInData } = await signInFn.call(ephemeralAnon.auth, {
          email: normalizedEmail,
          password: input.password,
        });
        accessToken = signInData?.session?.access_token;
      }

      // Only run fallback direct upserts if the handle_new_user() trigger did not provision rows
      if (userId && accessToken) {
        const scopedCheck = this.userScopedClient(accessToken);
        const { data: profCheck } = await scopedCheck
          .from('profiles')
          .select('id')
          .eq('id', userId)
          .maybeSingle();
        if (!profCheck) {
          await this.admin
            .from('profiles')
            .upsert(
              {
                id: userId,
                email: normalizedEmail,
                full_name: input.full_name,
                phone: input.phone ?? null,
                learning_goals: input.learning_goals ?? null,
                account_status: 'pending',
              },
              { onConflict: 'id' },
            );
          const { data: existingRole } = await this.admin
            .from('user_roles')
            .select('id')
            .eq('user_id', userId)
            .eq('role', 'student')
            .is('revoked_at', null)
            .maybeSingle();
          if (!existingRole) {
            await this.admin.from('user_roles').insert({ user_id: userId, role: 'student' });
          }
          await this.admin.from('applications').insert({
            user_id: userId,
            status: 'pending',
            submitted_at: new Date().toISOString(),
          });
        }
      }
    } else {
      const { data, error } = await ephemeralAnon.auth.signUp({
        email: normalizedEmail,
        password: input.password,
        options: {
          emailRedirectTo: `${this.appUrl}/application-status`,
          data: userMetadata,
        },
      });

      if (error) {
        const lower = error.message.toLowerCase();
        if (lower.includes('already registered') || lower.includes('already been registered')) {
          throw new HttpError(409, 'EMAIL_EXISTS', 'Bu email ünvanı artıq qeydiyyatdadır.');
        }
        if (lower.includes('rate limit') || error.status === 429) {
          throw new HttpError(
            429,
            'RATE_LIMIT_EXCEEDED',
            'Çox sayda qeydiyyat sorğusu göndərildi. Bir az sonra cəhd edin.',
          );
        }
        console.error('[Kodera SignUp Error]', error.status, error.message);
        throw new HttpError(
          400,
          'REGISTRATION_FAILED',
          'Qeydiyyat zamanı xəta baş verdi. Məlumatları yoxlayıb yenidən cəhd edin.',
        );
      }

      userId = data.user?.id;
      accessToken = data.session?.access_token;
    }

    let refCode = '';
    const sessionUser = accessToken
      ? (await this.resolveUserByToken(accessToken)) ?? undefined
      : undefined;

    if (sessionUser?.application?.reference_code) {
      refCode = sessionUser.application.reference_code;
    } else if (userId) {
      const { data: appRow } = await this.admin
        .from('applications')
        .select('id, reference_code, submitted_at')
        .eq('user_id', userId)
        .order('submitted_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      const row = appRow as { id?: string; reference_code?: string; submitted_at?: string } | null;
      if (row?.reference_code) {
        refCode = row.reference_code;
      }
    }

    if (userId) {
      await this.writeAudit(
        {
          actorId: userId,
          actorRole: 'system',
          ipAddress: meta?.ipAddress ?? null,
          userAgent: meta?.userAgent ?? null,
        },
        'application.submitted',
        'application',
        sessionUser?.application?.id ?? userId,
        {
          email: normalizedEmail,
          reference_code: refCode,
        },
      );
    }

    return {
      access_token: accessToken,
      requires_email_verification: false,
      reference_code: refCode,
      user: sessionUser,
    };
  }

  async reapplyApplication(
    userId: string,
    input: ReapplyInput,
    meta: { ipAddress: string; userAgent: string },
  ): Promise<{
    reference_code: string;
    user: AuthSessionUser;
  }> {
    const settings = await this.getPublicSettings();
    if (!settings.registration_enabled) {
      throw new HttpError(
        403,
        'REGISTRATION_CLOSED',
        'Hazırda yeni qeydiyyat müraciətlərinin qəbulu müvəqqəti dayandırılıb.',
      );
    }

    const rpcRes = await this.admin.rpc('reapply_application_atomic', {
      p_user_id: userId,
      p_phone: input.phone ?? null,
      p_learning_goals: input.learning_goals ?? null,
    });

    if (!rpcRes.error && rpcRes.data && typeof rpcRes.data === 'object') {
      const parsedRpc = rpcRes.data as { application: Application; profile: Profile };
      const { data: fullHistory } = await this.admin
        .from('applications')
        .select('*')
        .eq('user_id', userId)
        .order('submitted_at', { ascending: false });
      return {
        reference_code: parsedRpc.application.reference_code,
        user: {
          profile: parsedRpc.profile,
          roles: ['student'],
          isAdmin: false,
          isActiveStudent: false,
          application: parsedRpc.application,
          application_history:
            fullHistory && fullHistory.length > 0
              ? (fullHistory as Application[])
              : [parsedRpc.application],
        },
      };
    }
    if (rpcRes.error && rpcRes.error.code && rpcRes.error.code !== 'PGRST202') {
      if (rpcRes.error.code === '23505') {
        const msg = (rpcRes.error.message ?? '').toLowerCase();
        if (msg.includes('already active')) {
          throw new HttpError(409, 'ALREADY_APPROVED', 'Hesabınız artıq təsdiqlənib.');
        }
        throw new HttpError(
          409,
          'APPLICATION_ALREADY_ACTIVE',
          'Hazırda gözləmədə olan və ya təsdiqlənmiş müraciətiniz mövcuddur.',
        );
      }
      assertNoDbError(rpcRes.error, 'Yeni müraciət yaradılmadı.');
    }

    const [profRes, roleRes] = await Promise.all([
      this.admin.from('profiles').select('*').eq('id', userId).maybeSingle(),
      this.admin.from('user_roles').select('role').eq('user_id', userId).is('revoked_at', null),
    ]);
    assertNoDbError(profRes.error, 'Profil yoxlanmadı.');
    assertNoDbError(roleRes.error, 'İstifadəçi rolu yoxlanmadı.');
    const profileRow = profRes.data;
    if (!profileRow) {
      throw new HttpError(404, 'PROFILE_NOT_FOUND', 'İstifadəçi profili tapılmadı.');
    }
    if (((roleRes.data ?? []) as Array<{ role: AppRole }>).some((r) => r.role === 'admin')) {
      throw new HttpError(403, 'ADMIN_CANNOT_REAPPLY', 'Administrator hesabı müraciət göndərə bilməz.');
    }

    const prof = profileRow as Profile;
    if (prof.account_status === 'active') {
      throw new HttpError(409, 'ALREADY_APPROVED', 'Hesabınız artıq təsdiqlənib.');
    }
    if (prof.account_status === 'suspended' || prof.account_status === 'archived') {
      throw new HttpError(403, 'ACCOUNT_RESTRICTED', 'Dayandırılmış hesab yenidən müraciət edə bilməz.');
    }

    const { data: activeApps } = await this.admin
      .from('applications')
      .select('id, status')
      .eq('user_id', userId)
      .in('status', ['pending', 'approved']);

    if (activeApps && activeApps.length > 0) {
      throw new HttpError(
        409,
        'APPLICATION_ALREADY_ACTIVE',
        'Hazırda gözləmədə olan və ya təsdiqlənmiş müraciətiniz mövcuddur.',
      );
    }

    const now = new Date().toISOString();
    const updatedPhone = input.phone ?? prof.phone;
    const updatedGoals = input.learning_goals ?? prof.learning_goals;

    const { data: updatedProf, error: updProfErr } = await this.admin
      .from('profiles')
      .update({
        account_status: 'pending',
        phone: updatedPhone,
        learning_goals: updatedGoals,
        updated_at: now,
      })
      .eq('id', userId)
      .select('*')
      .single();
    assertNoDbError(updProfErr, 'Profil statusu yenilənmədi.');

    const { data: newApp, error: newAppErr } = await this.admin
      .from('applications')
      .insert({
        user_id: userId,
        status: 'pending',
        submitted_at: now,
      })
      .select('*')
      .single();
    assertNoDbError(newAppErr, 'Yeni müraciət yaradılmadı.');

    const createdApp = newApp as Application;
    await this.writeAudit(
      {
        actorId: userId,
        actorRole: 'system',
        ipAddress: meta.ipAddress,
        userAgent: meta.userAgent,
      },
      'application.reapply',
      'application',
      createdApp.id,
      {
        reference_code: createdApp.reference_code,
        previous_account_status: prof.account_status,
      },
    );

    const { data: allApps } = await this.admin
      .from('applications')
      .select('*')
      .eq('user_id', userId)
      .order('submitted_at', { ascending: false });

    const history = ((allApps ?? [createdApp]) as Application[]);
    return {
      reference_code: createdApp.reference_code,
      user: {
        profile: updatedProf as Profile,
        roles: ['student'],
        isAdmin: false,
        isActiveStudent: false,
        application: createdApp,
        application_history: history,
      },
    };
  }

  async reconcileStudentLogin(
    email: string,
    password: string,
  ): Promise<{ reconciled: boolean; user: AuthSessionUser }> {
    const normalizedEmail = email.trim().toLowerCase();
    const ephemeralAnon = this.createEphemeralAnonClient();

    // SECURITY: Always verify password with Supabase Auth FIRST.
    // GoTrue only returns `email_not_confirmed` AFTER confirming the password hash matches,
    // preventing unauthenticated callers from mutating `email_confirmed_at` with wrong passwords.
    let { data: signInData, error: signInErr } = await ephemeralAnon.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });

    if (signInErr) {
      const errCode = (signInErr.code ?? '').toLowerCase();
      const errMsg = (signInErr.message ?? '').toLowerCase();
      const isEmailUnconfirmed =
        errCode === 'email_not_confirmed' || errMsg.includes('email not confirmed');

      if (!isEmailUnconfirmed) {
        throwMappedSupabaseAuthError(signInErr, 'student');
      }

      // Password is valid; look up profile by indexed email (O(1), no 2,000-user scan) and exclude admins
      const { data: profRow, error: profLookupErr } = await this.admin
        .from('profiles')
        .select('id')
        .eq('email', normalizedEmail)
        .maybeSingle();
      assertNoDbError(profLookupErr, 'İstifadəçi profili yoxlanmadı.');

      const targetId = (profRow as { id?: string } | null)?.id;
      if (!targetId) {
        throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email və ya şifrə yanlışdır.');
      }

      const { data: roleRows, error: roleLookupErr } = await this.admin
        .from('user_roles')
        .select('role')
        .eq('user_id', targetId)
        .is('revoked_at', null);
      assertNoDbError(roleLookupErr, 'İstifadəçi rolu yoxlanmadı.');

      if (((roleRows ?? []) as Array<{ role: AppRole }>).some((r) => r.role === 'admin')) {
        throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email və ya şifrə yanlışdır.');
      }

      const adminAuth = this.admin.auth?.admin;
      if (adminAuth && typeof adminAuth.updateUserById === 'function') {
        const { error: confirmErr } = await adminAuth.updateUserById(targetId, {
          email_confirm: true,
        });
        if (confirmErr) {
          console.error('[Kodera Reconcile Confirm Error]', confirmErr.message);
          throwMappedSupabaseAuthError(confirmErr, 'student');
        }
      }

      const retryRes = await ephemeralAnon.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });
      signInData = retryRes.data;
      signInErr = retryRes.error;
    }

    if (signInErr) {
      throwMappedSupabaseAuthError(signInErr, 'student');
    }
    if (!signInData.session?.access_token) {
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email və ya şifrə yanlışdır.');
    }

    const accessToken = signInData.session.access_token;
    const resolved = await this.resolveUserByToken(accessToken);
    await ephemeralAnon.auth.signOut().catch(() => {});

    if (!resolved || resolved.isAdmin) {
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email və ya şifrə yanlışdır.');
    }

    return {
      reconciled: true,
      user: resolved,
    };
  }

  async loginWithPassword(
    email: string,
    password: string,
    mode: 'student' | 'admin',
  ): Promise<{ access_token: string; user: AuthSessionUser }> {
    const normalizedEmail = email.trim().toLowerCase();
    const ephemeralAnon = this.createEphemeralAnonClient();

    let { data: signInData, error: signInErr } = await ephemeralAnon.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });

    if (signInErr && mode === 'student') {
      const errCode = (signInErr.code ?? '').toLowerCase();
      const errMsg = (signInErr.message ?? '').toLowerCase();
      const isEmailUnconfirmed =
        errCode === 'email_not_confirmed' || errMsg.includes('email not confirmed');

      if (isEmailUnconfirmed) {
        await this.reconcileStudentLogin(normalizedEmail, password);
        const retryRes = await ephemeralAnon.auth.signInWithPassword({
          email: normalizedEmail,
          password,
        });
        signInData = retryRes.data;
        signInErr = retryRes.error;
      }
    }

    if (signInErr) {
      throwMappedSupabaseAuthError(signInErr, mode);
    }
    if (!signInData.session?.access_token) {
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email və ya şifrə yanlışdır.');
    }

    const accessToken = signInData.session.access_token;
    const resolved = await this.resolveUserByToken(accessToken);
    if (!resolved) {
      throw new HttpError(
        500,
        'PROFILE_MISSING',
        mode === 'admin'
          ? 'Supabase Auth girişi uğurlu oldu, lakin public.profiles cədvəlində administrator profili tapılmadı (promote_first_admin.sql skriptini yoxlayın).'
          : 'Hesab profili tapılmadı.',
      );
    }

    if (mode === 'student' && resolved.isAdmin) {
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email və ya şifrə yanlışdır.');
    }
    if (mode === 'admin' && (!resolved.isAdmin || resolved.profile.account_status !== 'active')) {
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email və ya şifrə yanlışdır.');
    }

    return {
      access_token: accessToken,
      user: resolved,
    };
  }

  async requestPasswordReset(email: string): Promise<void> {
    const ephemeralAnon = this.createEphemeralAnonClient();
    const { error } = await ephemeralAnon.auth.resetPasswordForEmail(email, {
      redirectTo: `${this.appUrl}/reset-password`,
    });
    if (error) {
      console.error('[Kodera PasswordReset Error]', error.status, error.message);
    }
  }

  async resendVerificationEmail(email: string): Promise<void> {
    const ephemeralAnon = this.createEphemeralAnonClient();
    const { error } = await ephemeralAnon.auth.resend({
      type: 'signup',
      email,
      options: { emailRedirectTo: `${this.appUrl}/login?verified=1` },
    });
    if (error) {
      console.error('[Kodera ResendVerification Error]', error.status, error.message);
    }
  }

  async getPublicSettings(): Promise<PublicPlatformSettings> {
    const primaryClient = this.anonKey ? this.createEphemeralAnonClient() : this.admin;
    let { data, error } = await primaryClient.rpc('get_public_platform_settings');
    if (error && this.anonKey) {
      ({ data, error } = await this.admin.rpc('get_public_platform_settings'));
    }
    assertNoDbError(error, 'Platforma tənzimləmələri oxunmadı.');
    const row = (Array.isArray(data) ? data[0] : data) as PublicPlatformSettings | undefined;
    if (!row) {
      throw new HttpError(500, 'SETTINGS_MISSING', 'Platforma tənzimləmələri tapılmadı.');
    }
    return {
      ...row,
      email_sender_name: row.email_sender_name ?? 'Kodera Academy',
      website_domain: row.website_domain ?? null,
    };
  }

  private async enrichCoursesWithCounts(
    courses: Course[],
    publishedOnly: boolean,
    accessToken?: string,
  ): Promise<Course[]> {
    if (courses.length === 0) return [];

    if (publishedOnly && !accessToken) {
      // Use SECURITY DEFINER curriculum outline RPC per published course so total module/lesson counts
      // include restricted published modules accurately even for anonymous visitors.
      const enriched = await Promise.all(
        courses.map(async (c) => {
          const { data, error } = await this.createEphemeralAnonClient().rpc(
            'get_course_curriculum_outline',
            { p_course_slug: c.slug },
          );
          if (error || !Array.isArray(data)) {
            return c;
          }
          const rows = data as OutlineRpcRow[];
          const modMap = new Map<string, { is_public: boolean; firstSlug: string | null }>();
          let lessonCount = 0;
          for (const r of rows) {
            if (!modMap.has(r.module_id)) {
              modMap.set(r.module_id, { is_public: r.is_public, firstSlug: null });
            }
            if (r.lesson_id) {
              lessonCount += 1;
              const entry = modMap.get(r.module_id)!;
              if (r.is_public && !entry.firstSlug && r.lesson_slug) {
                entry.firstSlug = r.lesson_slug;
              }
            }
          }
          let firstPublicSlug: string | null = null;
          for (const m of modMap.values()) {
            if (m.is_public && m.firstSlug) {
              firstPublicSlug = m.firstSlug;
              break;
            }
          }
          return {
            ...c,
            public_module_count: Array.from(modMap.values()).filter((m) => m.is_public).length,
            total_module_count: modMap.size,
            total_lesson_count: lessonCount,
            first_public_lesson_slug: firstPublicSlug,
          };
        }),
      );
      return enriched;
    }

    const courseIds = courses.map((c) => c.id);
    const client = this.readClient(accessToken);

    const modQuery = client
      .from('modules')
      .select('id, course_id, is_public, is_published, status, sort_order')
      .in('course_id', courseIds)
      .neq('status', 'archived')
      .order('sort_order', { ascending: true });
    if (publishedOnly) modQuery.eq('is_published', true);

    const { data: modRows, error: modErr } = await modQuery;
    assertNoDbError(modErr, 'Kurs modulları yüklənmədi.');

    const mods = (modRows ?? []) as Array<{
      id: string;
      course_id: string;
      is_public: boolean;
      is_published: boolean;
      sort_order: number;
    }>;
    const modIds = mods.map((m) => m.id);

    let lessons: Array<{
      id: string;
      module_id: string;
      slug: string;
      is_published: boolean;
      sort_order: number;
    }> = [];
    if (modIds.length > 0) {
      const lesQuery = client
        .from('lessons')
        .select('id, module_id, slug, is_published, status, sort_order')
        .in('module_id', modIds)
        .neq('status', 'archived')
        .order('sort_order', { ascending: true });
      if (publishedOnly) lesQuery.eq('is_published', true);
      const { data: lessonRows, error: lesErr } = await lesQuery;
      assertNoDbError(lesErr, 'Kurs dərsləri yüklənmədi.');
      lessons = (lessonRows ?? []) as typeof lessons;
    }

    return courses.map((c) => {
      const cMods = mods.filter((m) => m.course_id === c.id);
      const cModIds = new Set(cMods.map((m) => m.id));
      const cLessons = lessons.filter((l) => cModIds.has(l.module_id));
      const publicPublishedMods = cMods.filter((m) => m.is_public && m.is_published);
      let firstPublicLessonSlug: string | null = null;
      for (const pm of publicPublishedMods) {
        const firstLes = cLessons.find((l) => l.module_id === pm.id && l.is_published);
        if (firstLes) {
          firstPublicLessonSlug = firstLes.slug;
          break;
        }
      }
      return {
        ...c,
        public_module_count: cMods.filter((m) => m.is_public).length,
        total_module_count: cMods.length,
        total_lesson_count: cLessons.length,
        first_public_lesson_slug: firstPublicLessonSlug,
      };
    });
  }

  async listPublishedCourses(): Promise<Course[]> {
    const primaryClient = this.anonKey ? this.createEphemeralAnonClient() : this.admin;
    let { data, error } = await primaryClient
      .from('courses')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true });
    if (error?.code === '42501' && this.anonKey) {
      ({ data, error } = await this.admin
        .from('courses')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true }));
    }
    assertNoDbError(error, 'Kurslar yüklənmədi.');
    return this.enrichCoursesWithCounts((data ?? []) as Course[], true);
  }

  private async checkEnrolled(
    viewer: AuthSessionUser | null,
    courseId: string,
    accessToken?: string,
  ): Promise<boolean> {
    if (!viewer || !viewer.isActiveStudent) return false;
    const client = this.readClient(accessToken);
    const { data, error } = await client
      .from('enrollments')
      .select('id')
      .eq('student_id', viewer.profile.id)
      .eq('course_id', courseId)
      .in('status', ['active', 'completed'])
      .maybeSingle();
    assertNoDbError(error, 'Kurs təyinatı yoxlanmadı.');
    return Boolean(data);
  }

  async getCourseBySlug(slug: string, viewer: AuthSessionUser | null, accessToken?: string) {
    const client = this.publicOrUserReadClient(accessToken);
    const query = client.from('courses').select('*').eq('slug', slug);
    if (!viewer?.isAdmin) {
      query.eq('is_published', true);
    }
    const { data: courseRow, error } = await query.maybeSingle();
    assertNoDbError(error, 'Kurs tapılmadı.');
    if (!courseRow) return null;
    const course = courseRow as Course;

    const isEnrolled = await this.checkEnrolled(viewer, course.id, accessToken);

    // Admins have full direct RLS SELECT on all draft/published modules & lessons
    if (viewer?.isAdmin && accessToken) {
      const scoped = this.userScopedClient(accessToken);
      const { data: modData, error: modErr } = await scoped
        .from('modules')
        .select('*')
        .eq('course_id', course.id)
        .neq('status', 'archived')
        .order('sort_order', { ascending: true });
      assertNoDbError(modErr, 'Modullar yüklənmədi.');
      const mods = (modData ?? []) as ModuleItem[];
      const modIds = mods.map((m) => m.id);
      let lessons: LessonItem[] = [];
      if (modIds.length > 0) {
        const { data: lessonData, error: lesErr } = await scoped
          .from('lessons')
          .select('*')
          .in('module_id', modIds)
          .neq('status', 'archived')
          .order('sort_order', { ascending: true });
        assertNoDbError(lesErr, 'Dərslər yüklənmədi.');
        lessons = (lessonData ?? []) as LessonItem[];
      }

      const outline: CurriculumOutlineModule[] = mods.map((m) => ({
        id: m.id,
        slug: m.slug,
        title: m.title,
        description: m.description,
        sort_order: m.sort_order,
        is_public: m.is_public,
        can_access: true,
        lessons: lessons
          .filter((l) => l.module_id === m.id)
          .map((l) => ({
            id: l.id,
            slug: l.slug,
            title: l.title,
            sort_order: l.sort_order,
            estimated_minutes: l.estimated_minutes,
          })),
      }));

      const firstPublicMod = mods.find((m) => m.is_public && m.is_published);
      const firstPublicLesson = firstPublicMod
        ? lessons.find((l) => l.module_id === firstPublicMod.id && l.is_published)
        : undefined;

      return {
        course: {
          ...course,
          public_module_count: mods.filter((m) => m.is_public).length,
          total_module_count: mods.length,
          total_lesson_count: lessons.length,
          first_public_lesson_slug: firstPublicLesson?.slug ?? null,
        },
        outline,
        is_enrolled: false,
      };
    }

    // Public visitors & students: use SECURITY DEFINER curriculum outline RPC + accessible module descriptions
    const accessibleModsQuery = client
      .from('modules')
      .select('id, description')
      .eq('course_id', course.id)
      .eq('is_published', true);
    if (!viewer?.isAdmin && !isEnrolled) {
      accessibleModsQuery.eq('is_public', true);
    }

    const [outlineRpcRes, accessibleModsRes, progRes] = await Promise.all([
      client.rpc('get_course_curriculum_outline', { p_course_slug: slug }),
      accessibleModsQuery,
      viewer && viewer.isActiveStudent && accessToken
        ? this.userScopedClient(accessToken)
            .from('lesson_progress')
            .select('lesson_id, status')
            .eq('student_id', viewer.profile.id)
            .eq('course_id', course.id)
        : Promise.resolve({ data: [], error: null }),
    ]);

    assertNoDbError(outlineRpcRes.error, 'Kurs proqramı yüklənmədi.');
    assertNoDbError(progRes.error, 'Dərs irəliləyişi yüklənmədi.');

    const descMap = new Map<string, string | null>();
    for (const m of (accessibleModsRes.data ?? []) as Array<{ id: string; description: string | null }>) {
      descMap.set(m.id, m.description);
    }

    const progressMap = new Map<string, LessonProgressRecord['status']>();
    for (const r of (progRes.data ?? []) as Array<{
      lesson_id: string;
      status: LessonProgressRecord['status'];
    }>) {
      progressMap.set(r.lesson_id, r.status);
    }

    const outlineMap = new Map<string, CurriculumOutlineModule>();
    let totalLessons = 0;
    for (const row of (outlineRpcRes.data ?? []) as OutlineRpcRow[]) {
      let modEntry = outlineMap.get(row.module_id);
      const canAccess = Boolean(row.can_access || row.is_public || isEnrolled);
      if (!modEntry) {
        modEntry = {
          id: row.module_id,
          slug: row.module_slug,
          title: row.module_title,
          description: descMap.get(row.module_id) ?? null,
          sort_order: row.module_sort_order,
          is_public: row.is_public,
          can_access: canAccess,
          lessons: [],
        };
        outlineMap.set(row.module_id, modEntry);
      }
      if (row.lesson_id && row.lesson_title !== null) {
        totalLessons += 1;
        modEntry.lessons.push({
          id: row.lesson_id,
          slug: canAccess ? row.lesson_slug : null,
          title: row.lesson_title,
          sort_order: row.lesson_sort_order ?? 0,
          estimated_minutes: row.estimated_minutes ?? 10,
          progress_status: progressMap.get(row.lesson_id),
        });
      }
    }

    const outline = Array.from(outlineMap.values()).sort((a, b) => a.sort_order - b.sort_order);
    const firstPublicMod = outline.find((m) => m.is_public);
    const firstPublicLesson = firstPublicMod?.lessons.find((l) => Boolean(l.slug));

    return {
      course: {
        ...course,
        public_module_count: outline.filter((m) => m.is_public).length,
        total_module_count: outline.length,
        total_lesson_count: totalLessons,
        first_public_lesson_slug: firstPublicLesson?.slug ?? null,
      },
      outline,
      is_enrolled: isEnrolled,
    };
  }

  async getLessonView(
    courseSlug: string,
    lessonSlug: string,
    viewer: AuthSessionUser | null,
    accessToken?: string,
  ) {
    const courseRes = await this.getCourseBySlug(courseSlug, viewer, accessToken);
    if (!courseRes) return { status: 'not_found' as const };

    const { course, outline, is_enrolled } = courseRes;
    const client = this.publicOrUserReadClient(accessToken);

    // Check if the requested lesson is in an accessible module first
    const flatOutline: Array<{
      mod: CurriculumOutlineModule;
      les: CurriculumOutlineModule['lessons'][number];
    }> = [];
    for (const m of outline) {
      for (const l of m.lessons) {
        flatOutline.push({ mod: m, les: l });
      }
    }

    const matchedAccessibleIdx = flatOutline.findIndex((o) => o.les.slug === lessonSlug);
    if (matchedAccessibleIdx === -1) {
      // If not found among accessible lesson slugs, check via admin client if it's a restricted lesson slug
      const { data: restrictedCheck, error: restErr } = await this.admin
        .from('lessons')
        .select('slug, is_published, modules!inner(title, is_published, is_public, course_id)')
        .eq('slug', lessonSlug)
        .eq('modules.course_id', course.id)
        .maybeSingle();

      if (!restErr && restrictedCheck) {
        const modRel = unwrap(
          (restrictedCheck as { modules?: { title: string; is_published: boolean; is_public: boolean } | Array<{ title: string; is_published: boolean; is_public: boolean }> }).modules,
        );
        if (modRel && !modRel.is_public && modRel.is_published) {
          return { status: 'forbidden' as const, course, moduleTitle: modRel.title };
        }
      } else if (isServiceRoleTablePrivilegeError(restErr) && outline.some((m) => !m.can_access)) {
        // Fallback check if a restricted module exists and service_role table grant hasn't been applied yet:
        // Note: Curriculum links never link to restricted slugs (slug is null), so direct URL visits to
        // restricted slugs in published courses with locked modules are safely checked.
        const lockedMod = outline.find((m) => !m.can_access);
        if (lockedMod && slugLooksRestrictedInSeed(courseSlug, lessonSlug)) {
          return { status: 'forbidden' as const, course, moduleTitle: lockedMod.title };
        }
      }
      return { status: 'not_found' as const };
    }

    const targetItem = flatOutline[matchedAccessibleIdx]!;
    if (!targetItem.mod.can_access && !viewer?.isAdmin) {
      return { status: 'forbidden' as const, course, moduleTitle: targetItem.mod.title };
    }

    const [modRowRes, lesRowRes, blockRes] = await Promise.all([
      (() => {
        const q = client.from('modules').select('*').eq('id', targetItem.mod.id);
        if (!viewer?.isAdmin) q.eq('is_published', true);
        return q.maybeSingle();
      })(),
      (() => {
        const q = client.from('lessons').select('*').eq('id', targetItem.les.id);
        if (!viewer?.isAdmin) q.eq('is_published', true);
        return q.maybeSingle();
      })(),
      (() => {
        const q = client
          .from('lesson_content_blocks')
          .select('*')
          .eq('lesson_id', targetItem.les.id)
          .eq('locale', course.locale)
          .order('sort_order', { ascending: true });
        if (!viewer?.isAdmin) q.eq('is_published', true);
        return q;
      })(),
    ]);

    assertNoDbError(modRowRes.error, 'Modul yüklənmədi.');
    assertNoDbError(lesRowRes.error, 'Dərs yüklənmədi.');
    assertNoDbError(blockRes.error, 'Dərs kontenti yüklənmədi.');
    if (!modRowRes.data || !lesRowRes.data) return { status: 'not_found' as const };

    const currentModule = modRowRes.data as ModuleItem;
    const currentLesson = lesRowRes.data as LessonItem;
    const rawBlocks = (blockRes.data ?? []) as LessonContentBlock[];

    const exerciseIds = rawBlocks.map((b) => b.exercise_id).filter((x): x is string => Boolean(x));
    const quizIds = rawBlocks.map((b) => b.quiz_id).filter((x): x is string => Boolean(x));

    const exerciseMap = new Map<string, PublicExercise>();
    if (exerciseIds.length > 0) {
      const exQuery = client
        .from('exercises')
        .select(
          'id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars',
        )
        .in('id', exerciseIds);
      if (!viewer?.isAdmin) exQuery.eq('is_published', true);

      const [exRes, tcRes] = await Promise.all([
        exQuery,
        client
          .from('exercise_test_cases')
          .select('id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order')
          .in('exercise_id', exerciseIds)
          .eq('is_hidden', false)
          .order('sort_order', { ascending: true }),
      ]);
      assertNoDbError(exRes.error, 'Məşqlər yüklənmədi.');
      assertNoDbError(tcRes.error, 'Məşq testləri yüklənmədi.');
      const tcs = (tcRes.data ?? []) as ExerciseTestCase[];
      for (const ex of (exRes.data ?? []) as Array<Omit<PublicExercise, 'test_cases'>>) {
        exerciseMap.set(ex.id, {
          ...ex,
          test_cases: tcs.filter((t) => t.exercise_id === ex.id),
        });
      }
    }

    const quizMap = new Map<string, PublicQuiz>();
    if (quizIds.length > 0) {
      const qzQuery = client
        .from('quizzes')
        .select('id, lesson_id, locale, title, description, passing_score_percent, max_attempts')
        .in('id', quizIds);
      if (!viewer?.isAdmin) qzQuery.eq('is_published', true);

      const [qzRes, qRes] = await Promise.all([
        qzQuery,
        client
          .from('quiz_questions')
          .select('id, quiz_id, question_type, prompt, code_snippet, code_language, points, sort_order')
          .in('quiz_id', quizIds)
          .order('sort_order', { ascending: true }),
      ]);
      assertNoDbError(qzRes.error, 'Quizlər yüklənmədi.');
      assertNoDbError(qRes.error, 'Quiz sualları yüklənmədi.');
      const qs = (qRes.data ?? []) as Array<Omit<PublicQuiz['questions'][number], 'options'>>;
      const qIds = qs.map((q) => q.id);
      let opts: PublicQuiz['questions'][number]['options'] = [];
      if (qIds.length > 0) {
        const { data: optRows, error: optErr } = await client
          .from('quiz_question_options')
          .select('id, question_id, option_text, sort_order')
          .in('question_id', qIds)
          .order('sort_order', { ascending: true });
        assertNoDbError(optErr, 'Quiz variantları yüklənmədi.');
        opts = (optRows ?? []) as PublicQuiz['questions'][number]['options'];
      }

      for (const qz of (qzRes.data ?? []) as Array<Omit<PublicQuiz, 'questions'>>) {
        quizMap.set(qz.id, {
          ...qz,
          questions: qs
            .filter((q) => q.quiz_id === qz.id)
            .map((q) => ({
              ...q,
              options: opts.filter((o) => o.question_id === q.id),
            })),
        });
      }
    }

    const blocks: LessonContentBlock[] = rawBlocks
      .map((b) => ({
        ...b,
        exercise: b.exercise_id ? exerciseMap.get(b.exercise_id) : undefined,
        quiz: b.quiz_id ? quizMap.get(b.quiz_id) : undefined,
      }))
      .filter((b) => {
        if (viewer?.isAdmin) return true;
        if (b.block_type === 'exercise' && !b.exercise) return false;
        if (b.block_type === 'quiz' && !b.quiz) return false;
        return true;
      });

    const prevItem = matchedAccessibleIdx > 0 ? flatOutline[matchedAccessibleIdx - 1]! : null;
    const nextItem =
      matchedAccessibleIdx + 1 < flatOutline.length ? flatOutline[matchedAccessibleIdx + 1]! : null;
    const publicLessons = flatOutline.filter((o) => o.mod.is_public);
    const lastPublic = publicLessons[publicLessons.length - 1];

    let progressStatus: LessonViewPayload['progress_status'] = 'not_started';
    const previousQuizAttempts: Record<string, QuizAttemptSummary[]> = {};
    const previousExerciseAttempts: Record<string, ExerciseAttemptSummary[]> = {};

    if (viewer && viewer.isActiveStudent && accessToken) {
      const scoped = this.userScopedClient(accessToken);
      const { data: prog, error: progErr } = await scoped
        .from('lesson_progress')
        .select('status')
        .eq('student_id', viewer.profile.id)
        .eq('lesson_id', currentLesson.id)
        .maybeSingle();
      assertNoDbError(progErr, 'İrəliləyiş oxunmadı.');
      if (prog) progressStatus = (prog as { status: LessonViewPayload['progress_status'] }).status;

      if (quizIds.length > 0) {
        const { data: qa, error: qaErr } = await scoped
          .from('quiz_attempts')
          .select('*')
          .eq('student_id', viewer.profile.id)
          .in('quiz_id', quizIds)
          .order('submitted_at', { ascending: false });
        assertNoDbError(qaErr, 'Quiz cəhdləri oxunmadı.');
        for (const row of (qa ?? []) as QuizAttemptSummary[]) {
          const list = previousQuizAttempts[row.quiz_id] ?? [];
          list.push(row);
          previousQuizAttempts[row.quiz_id] = list;
        }
      }

      if (exerciseIds.length > 0) {
        const { data: ea, error: eaErr } = await scoped
          .from('exercise_attempts')
          .select('*')
          .eq('student_id', viewer.profile.id)
          .in('exercise_id', exerciseIds)
          .order('created_at', { ascending: false });
        assertNoDbError(eaErr, 'Məşq cəhdləri oxunmadı.');
        for (const row of (ea ?? []) as ExerciseAttemptSummary[]) {
          const list = previousExerciseAttempts[row.exercise_id] ?? [];
          list.push(row);
          previousExerciseAttempts[row.exercise_id] = list;
        }
      }
    }

    const prevLocked = prevItem ? !prevItem.mod.can_access : false;
    const nextLocked = nextItem ? !nextItem.mod.can_access : false;

    return {
      status: 'ok' as const,
      payload: {
        course,
        module: currentModule,
        lesson: currentLesson,
        blocks,
        prev_lesson: prevItem
          ? {
              slug: prevLocked ? null : prevItem.les.slug,
              title: prevItem.les.title,
              is_locked: prevLocked,
            }
          : null,
        next_lesson: nextItem
          ? {
              slug: nextLocked ? null : nextItem.les.slug,
              title: nextItem.les.title,
              is_locked: nextLocked,
            }
          : null,
        is_last_public_lesson: Boolean(
          !is_enrolled && lastPublic && lastPublic.les.id === currentLesson.id,
        ),
        is_enrolled,
        progress_status: progressStatus,
        previous_quiz_attempts: previousQuizAttempts,
        previous_exercise_attempts: previousExerciseAttempts,
      },
    };
  }

  private async loadStudentEnrollmentScope(studentId: string, accessToken?: string) {
    const client = this.readClient(accessToken);
    const { data: enrRows, error } = await client
      .from('enrollments')
      .select('*, courses(*)')
      .eq('student_id', studentId)
      .in('status', ['active', 'completed'])
      .order('assigned_at', { ascending: true });
    assertNoDbError(error, 'Təyin olunmuş kurslar yüklənmədi.');

    const rows = (enrRows ?? []) as Array<Enrollment & { courses: Course | Course[] | null }>;
    const enrolledCourses: Array<{ enrollment: Enrollment; course: Course }> = [];
    for (const row of rows) {
      const course = unwrap(row.courses);
      if (!course || !course.is_published) continue;
      const { courses: _omitCourse, ...cleanEnrollment } = row;
      void _omitCourse;
      enrolledCourses.push({ enrollment: cleanEnrollment, course });
    }

    const courseIds = enrolledCourses.map((ec) => ec.course.id);
    if (courseIds.length === 0) {
      return {
        client,
        enrolledCourses,
        modules: [] as LearningPlanModuleInput[],
        lessons: [] as LearningPlanLessonInput[],
        progressRecords: [] as LessonProgressRecord[],
      };
    }

    const [modRes, progRes] = await Promise.all([
      client
        .from('modules')
        .select('id, course_id, title, sort_order')
        .in('course_id', courseIds)
        .eq('is_published', true)
        .order('sort_order', { ascending: true }),
      client
        .from('lesson_progress')
        .select('*')
        .eq('student_id', studentId)
        .in('course_id', courseIds),
    ]);
    assertNoDbError(modRes.error, 'Kurs modulları yüklənmədi.');
    assertNoDbError(progRes.error, 'Dərs irəliləyişi yüklənmədi.');

    const modules = (modRes.data ?? []) as LearningPlanModuleInput[];
    const modIds = modules.map((m) => m.id);

    let lessons: LearningPlanLessonInput[] = [];
    if (modIds.length > 0) {
      const { data: lesRows, error: lesErr } = await client
        .from('lessons')
        .select('id, module_id, slug, title, sort_order, estimated_minutes')
        .in('module_id', modIds)
        .eq('is_published', true)
        .order('sort_order', { ascending: true });
      assertNoDbError(lesErr, 'Kurs dərsləri yüklənmədi.');
      lessons = (lesRows ?? []) as LearningPlanLessonInput[];
    }

    return {
      client,
      enrolledCourses,
      modules,
      lessons,
      progressRecords: (progRes.data ?? []) as LessonProgressRecord[],
    };
  }

  async listStudentCourses(
    studentId: string,
    accessToken?: string,
  ): Promise<StudentCourseWithProgress[]> {
    const scope = await this.loadStudentEnrollmentScope(studentId, accessToken);
    return buildStudentCoursesWithProgress(scope);
  }

  async getStudentProgressOverview(
    studentId: string,
    accessToken?: string,
  ): Promise<StudentProgressOverview> {
    const scope = await this.loadStudentEnrollmentScope(studentId, accessToken);
    const { client, lessons } = scope;
    const lessonIds = lessons.map((l) => l.id);

    const [
      quizzesRes,
      exercisesRes,
      quizAttemptsRes,
      exerciseAttemptsRes,
      draftsRes,
      sqlAttemptsRes,
      projectsRes,
    ] = await Promise.all([
      lessonIds.length > 0
        ? client
            .from('quizzes')
            .select('id, lesson_id, title, passing_score_percent')
            .in('lesson_id', lessonIds)
            .eq('is_published', true)
        : Promise.resolve({ data: [], error: null }),
      lessonIds.length > 0
        ? client
            .from('exercises')
            .select('id, lesson_id, title, programming_language')
            .in('lesson_id', lessonIds)
            .eq('is_published', true)
        : Promise.resolve({ data: [], error: null }),
      client
        .from('quiz_attempts')
        .select('*, quizzes(title)')
        .eq('student_id', studentId)
        .order('submitted_at', { ascending: false })
        .limit(100),
      client
        .from('exercise_attempts')
        .select('*, exercises(title)')
        .eq('student_id', studentId)
        .order('created_at', { ascending: false })
        .limit(150),
      client
        .from('student_code_drafts')
        .select('*')
        .eq('student_id', studentId)
        .order('updated_at', { ascending: false })
        .limit(30),
      client
        .from('sql_exercise_attempts')
        .select('*')
        .eq('student_id', studentId)
        .order('created_at', { ascending: false })
        .limit(100),
      client
        .from('student_project_progress')
        .select('*')
        .eq('student_id', studentId)
        .order('updated_at', { ascending: false })
        .limit(50),
    ]);

    assertNoDbError(quizzesRes.error, 'Kurs quizləri yüklənmədi.');
    assertNoDbError(exercisesRes.error, 'Kurs məşqləri yüklənmədi.');
    assertNoDbError(quizAttemptsRes.error, 'Quiz cəhdləri yüklənmədi.');
    assertNoDbError(exerciseAttemptsRes.error, 'Məşq cəhdləri yüklənmədi.');

    if (draftsRes.error && !isMissingPhase2RelationError(draftsRes.error)) {
      assertNoDbError(draftsRes.error, 'Kod qaralamaları yüklənmədi.');
    }
    if (sqlAttemptsRes.error && !isMissingPhase2RelationError(sqlAttemptsRes.error)) {
      assertNoDbError(sqlAttemptsRes.error, 'SQL məşq cəhdləri yüklənmədi.');
    }
    if (projectsRes.error && !isMissingPhase2RelationError(projectsRes.error)) {
      assertNoDbError(projectsRes.error, 'Layihə irəliləyişi yüklənmədi.');
    }

    const codeDrafts = draftsRes.error ? [] : ((draftsRes.data ?? []) as StudentCodeDraft[]);
    const sqlExerciseAttempts = sqlAttemptsRes.error
      ? []
      : ((sqlAttemptsRes.data ?? []) as SqlExerciseAttemptRecord[]);
    const projectProgress = projectsRes.error
      ? []
      : ((projectsRes.data ?? []) as Record<string, unknown>[]).map(normalizeProjectRow);

    const quizAttempts = ((quizAttemptsRes.data ?? []) as unknown as Array<
      QuizAttemptSummary & { quizzes: { title: string } | Array<{ title: string }> | null }
    >).map(({ quizzes, ...rest }) => ({
      ...rest,
      quiz_title: unwrap(quizzes)?.title,
    }));

    const exerciseAttempts = ((exerciseAttemptsRes.data ?? []) as unknown as Array<
      ExerciseAttemptSummary & { exercises: { title: string } | Array<{ title: string }> | null }
    >).map(({ exercises, ...rest }) => ({
      ...rest,
      exercise_title: unwrap(exercises)?.title,
    }));

    return buildStudentProgressOverview({
      enrolledCourses: scope.enrolledCourses,
      modules: scope.modules,
      lessons: scope.lessons,
      progressRecords: scope.progressRecords,
      quizzes: (quizzesRes.data ?? []) as LearningPlanQuizInput[],
      exercises: (exercisesRes.data ?? []) as LearningPlanExerciseInput[],
      quizAttempts,
      exerciseAttempts,
      codeDrafts,
      sqlExerciseAttempts,
      projectProgress,
    });
  }

  private async verifyEnrolledLessonAccess(
    studentId: string,
    lessonId: string,
    accessToken?: string,
  ): Promise<{ courseId: string }> {
    const { data: les, error: lesErr } = await this.admin
      .from('lessons')
      .select('id, is_published, modules(id, is_published, course_id, courses(id, is_published))')
      .eq('id', lessonId)
      .eq('is_published', true)
      .maybeSingle();

    let resolvedCourseId: string | undefined;
    if (!lesErr) {
      const mod = unwrap(
        (les as {
          modules?:
            | {
                is_published?: boolean;
                course_id?: string;
                courses?: { is_published?: boolean } | Array<{ is_published?: boolean }> | null;
              }
            | Array<{
                is_published?: boolean;
                course_id?: string;
                courses?: { is_published?: boolean } | Array<{ is_published?: boolean }> | null;
              }>
            | null;
        } | null)?.modules,
      );
      const crs = unwrap(mod?.courses);
      resolvedCourseId = mod?.is_published && crs?.is_published ? mod.course_id : undefined;
    } else if (isServiceRoleTablePrivilegeError(lesErr) && accessToken) {
      // Fallback to RLS-scoped user read if service_role grants migration hasn't been executed yet
      const scoped = this.userScopedClient(accessToken);
      const { data: scopedLes, error: scopedErr } = await scoped
        .from('lessons')
        .select('id, is_published, modules(id, is_published, course_id, courses(id, is_published))')
        .eq('id', lessonId)
        .eq('is_published', true)
        .maybeSingle();
      assertNoDbError(scopedErr, 'Dərs yoxlanmadı.');
      const mod = unwrap(
        (scopedLes as {
          modules?:
            | {
                is_published?: boolean;
                course_id?: string;
                courses?: { is_published?: boolean } | Array<{ is_published?: boolean }> | null;
              }
            | Array<{
                is_published?: boolean;
                course_id?: string;
                courses?: { is_published?: boolean } | Array<{ is_published?: boolean }> | null;
              }>
            | null;
        } | null)?.modules,
      );
      const crs = unwrap(mod?.courses);
      resolvedCourseId = mod?.is_published && crs?.is_published ? mod.course_id : undefined;
    } else {
      assertNoDbError(lesErr, 'Dərs yoxlanmadı.');
    }

    if (!resolvedCourseId) throw new HttpError(404, 'LESSON_NOT_FOUND', 'Dərs tapılmadı.');

    const reader = this.readClient(accessToken);
    const { data: enr, error: enrErr } = await reader
      .from('enrollments')
      .select('id')
      .eq('student_id', studentId)
      .eq('course_id', resolvedCourseId)
      .in('status', ['active', 'completed'])
      .maybeSingle();
    assertNoDbError(enrErr, 'Kurs təyinatı yoxlanmadı.');
    if (!enr) {
      throw new HttpError(403, 'COURSE_NOT_ASSIGNED', 'Bu kurs hesabınıza təyin olunmayıb.');
    }

    return { courseId: resolvedCourseId };
  }

  async recordLessonVisit(
    studentId: string,
    lessonId: string,
    accessToken?: string,
  ): Promise<LessonProgressRecord> {
    const { courseId } = await this.verifyEnrolledLessonAccess(studentId, lessonId, accessToken);
    // Migration 0007 intentionally restricts direct PostgREST INSERT/UPDATE on lesson_progress
    // from `authenticated` so learning writes flow strictly through rate-limited server APIs
    // (service_role) after JWT + active-student + enrollment verification above.
    const writer = this.admin;
    const now = new Date().toISOString();

    const { data: existing, error: existingErr } = await writer
      .from('lesson_progress')
      .select('*')
      .eq('student_id', studentId)
      .eq('lesson_id', lessonId)
      .maybeSingle();
    assertNoDbError(existingErr, 'Mövcud dərs irəliləyişi yoxlanmadı.');

    const current = existing as LessonProgressRecord | null;
    if (current && current.status !== 'not_started') {
      // Preserve completed status & completed_at; refresh last_accessed_at for cross-device resume
      const { data: updated, error: updErr } = await writer
        .from('lesson_progress')
        .update({ last_accessed_at: now })
        .eq('student_id', studentId)
        .eq('lesson_id', lessonId)
        .select('*')
        .single();
      assertNoDbError(updErr, 'Dərs ziyarət vaxtı yenilənmədi.');
      return updated as LessonProgressRecord;
    }

    const { data, error } = await writer
      .from('lesson_progress')
      .upsert(
        {
          student_id: studentId,
          course_id: courseId,
          lesson_id: lessonId,
          status: 'in_progress',
          completed_at: null,
          last_accessed_at: now,
        },
        { onConflict: 'student_id,lesson_id' },
      )
      .select('*')
      .single();
    assertNoDbError(error, 'Dərs ziyarəti qeyd edilmədi.');
    return data as LessonProgressRecord;
  }

  async upsertLessonProgress(
    studentId: string,
    lessonId: string,
    input: LessonProgressUpdateInput,
    accessToken?: string,
  ): Promise<LessonProgressRecord> {
    const { courseId } = await this.verifyEnrolledLessonAccess(studentId, lessonId, accessToken);
    // Learning writes go through rate-limited server API (service_role) per Migration 0007/0009.
    const writer = this.admin;
    const now = new Date().toISOString();

    let completedAt: string | null = input.status === 'completed' ? now : null;
    if (input.status === 'completed') {
      const { data: existing } = await writer
        .from('lesson_progress')
        .select('completed_at')
        .eq('student_id', studentId)
        .eq('lesson_id', lessonId)
        .maybeSingle();
      const existingCompletedAt = (existing as { completed_at?: string | null } | null)?.completed_at;
      if (existingCompletedAt) {
        completedAt = existingCompletedAt;
      }
    }

    const { data, error } = await writer
      .from('lesson_progress')
      .upsert(
        {
          student_id: studentId,
          course_id: courseId,
          lesson_id: lessonId,
          status: input.status,
          completed_at: completedAt,
          last_accessed_at: now,
        },
        { onConflict: 'student_id,lesson_id' },
      )
      .select('*')
      .single();
    assertNoDbError(error, 'İrəliləyiş yadda saxlanmadı.');
    return data as LessonProgressRecord;
  }

  async recordExerciseAttempt(
    studentId: string,
    exerciseId: string,
    input: ExerciseAttemptCreateInput,
  ): Promise<ExerciseAttemptSummary> {
    const { data: ex, error: exErr } = await this.admin
      .from('exercises')
      .select(
        'id, is_published, lessons(id, is_published, modules(id, is_published, course_id, courses(id, is_published)))',
      )
      .eq('id', exerciseId)
      .eq('is_published', true)
      .maybeSingle();
    assertNoDbError(exErr, 'Məşq yoxlanmadı.');

    const les = unwrap(
      (ex as {
        lessons?:
          | {
              is_published?: boolean;
              modules?:
                | {
                    is_published?: boolean;
                    course_id?: string;
                    courses?: { is_published?: boolean } | Array<{ is_published?: boolean }> | null;
                  }
                | Array<{
                    is_published?: boolean;
                    course_id?: string;
                    courses?: { is_published?: boolean } | Array<{ is_published?: boolean }> | null;
                  }>
                | null;
            }
          | Array<{
              is_published?: boolean;
              modules?:
                | {
                    is_published?: boolean;
                    course_id?: string;
                    courses?: { is_published?: boolean } | Array<{ is_published?: boolean }> | null;
                  }
                | Array<{
                    is_published?: boolean;
                    course_id?: string;
                    courses?: { is_published?: boolean } | Array<{ is_published?: boolean }> | null;
                  }>
                | null;
            }>
          | null;
      } | null)?.lessons,
    );
    const mod = unwrap(les?.modules);
    const crs = unwrap(mod?.courses);
    const courseId =
      les?.is_published && mod?.is_published && crs?.is_published ? mod.course_id : undefined;
    if (!courseId) throw new HttpError(404, 'EXERCISE_NOT_FOUND', 'Məşq tapılmadı.');

    const { data: enr, error: enrErr } = await this.admin
      .from('enrollments')
      .select('id')
      .eq('student_id', studentId)
      .eq('course_id', courseId)
      .in('status', ['active', 'completed'])
      .maybeSingle();
    assertNoDbError(enrErr, 'Kurs təyinatı yoxlanmadı.');
    if (!enr) throw new HttpError(403, 'COURSE_NOT_ASSIGNED', 'Bu kurs hesabınıza təyin olunmayıb.');

    const { count: visibleTestCount, error: countErr } = await this.admin
      .from('exercise_test_cases')
      .select('id', { count: 'exact', head: true })
      .eq('exercise_id', exerciseId)
      .eq('is_hidden', false);
    assertNoDbError(countErr, 'Məşq test sayı yoxlanmadı.');
    const maxTests = visibleTestCount ?? 0;
    const boundedTotal = maxTests > 0 ? maxTests : input.total_tests;
    const boundedPassed = Math.min(input.passed_tests, boundedTotal);
    const verifiedStatus =
      input.status === 'passed' && maxTests > 0 && boundedPassed < maxTests
        ? 'failed'
        : input.status;

    const { data, error } = await this.admin
      .from('exercise_attempts')
      .insert({
        student_id: studentId,
        exercise_id: exerciseId,
        submitted_code: input.submitted_code,
        status: verifiedStatus,
        passed_tests: boundedPassed,
        total_tests: boundedTotal,
        stdout: input.stdout ?? null,
        stderr: input.stderr ?? null,
        execution_time_ms: input.execution_time_ms ?? null,
        test_results: input.test_results,
      })
      .select('*')
      .single();
    assertNoDbError(error, 'Məşq cəhdi yadda saxlanmadı.');
    return data as ExerciseAttemptSummary;
  }

  async submitQuizAttempt(
    _studentId: string,
    quizId: string,
    input: QuizSubmitInput,
    accessToken?: string,
  ): Promise<QuizAttemptResult> {
    if (!accessToken) {
      throw new HttpError(401, 'UNAUTHORIZED', 'Sessiya tokeni tələb olunur.');
    }
    const client = this.userScopedClient(accessToken);
    const { data, error } = await client.rpc('submit_quiz_attempt', {
      p_quiz_id: quizId,
      p_answers: input.answers,
    });
    assertNoDbError(error, 'Quiz göndərilmədi.');
    return data as QuizAttemptResult;
  }

  async updateOwnProfile(
    studentId: string,
    input: ProfileUpdateInput,
    accessToken?: string,
  ): Promise<Profile> {
    const client = accessToken ? this.userScopedClient(accessToken) : this.admin;
    const { data, error } = await client
      .from('profiles')
      .update({
        full_name: input.full_name,
        phone: input.phone ?? null,
        learning_goals: input.learning_goals ?? null,
        ...(input.preferred_locale ? { preferred_locale: input.preferred_locale } : {}),
      })
      .eq('id', studentId)
      .select('*')
      .single();
    assertNoDbError(error, 'Profil yenilənmədi.');
    return data as Profile;
  }

  // --- Phase 2 Stage 5: Cross-Device Code Drafts, Server-Validated SQL Exercises & Projects ---
  async listStudentCodeDrafts(
    studentId: string,
    accessToken?: string,
  ): Promise<StudentCodeDraft[]> {
    const client = this.readClient(accessToken);
    const { data, error } = await client
      .from('student_code_drafts')
      .select('*')
      .eq('student_id', studentId)
      .order('updated_at', { ascending: false })
      .limit(50);
    if (isMissingPhase2RelationError(error)) return [];
    assertNoDbError(error, 'Kod qaralamaları yüklənmədi.');
    return (data ?? []) as StudentCodeDraft[];
  }

  async upsertStudentCodeDraft(
    studentId: string,
    input: CodeDraftUpsertInput,
    accessToken?: string,
  ): Promise<StudentCodeDraft> {
    const client = accessToken ? this.userScopedClient(accessToken) : this.admin;
    const { data, error } = await client
      .from('student_code_drafts')
      .upsert(
        {
          student_id: studentId,
          scope_type: input.scope_type,
          scope_key: input.scope_key,
          language: input.language,
          code: input.code,
          stdin_text: input.stdin_text ?? null,
          dataset_id: input.dataset_id ?? null,
        },
        { onConflict: 'student_id,scope_type,scope_key' },
      )
      .select('*')
      .single();
    assertPhase2TableReady(error);
    assertNoDbError(error, 'Kod qaralaması yadda saxlanmadı.');
    return data as StudentCodeDraft;
  }

  async getStudentSqlExercisesSummary(
    studentId: string,
    accessToken?: string,
  ): Promise<StudentSqlExercisesSummary> {
    const client = this.readClient(accessToken);
    const { data, error } = await client
      .from('sql_exercise_attempts')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false })
      .limit(100);
    if (isMissingPhase2RelationError(error)) {
      return {
        solved_exercise_ids: [],
        total_exercises: SQL_PRACTICE_EXERCISES.length,
        recent_attempts: [],
      };
    }
    assertNoDbError(error, 'SQL məşq nəticələri yüklənmədi.');
    const attempts = (data ?? []) as SqlExerciseAttemptRecord[];
    const solvedIds = Array.from(
      new Set(attempts.filter((a) => a.is_passed && a.server_verified).map((a) => a.exercise_slug)),
    );
    return {
      solved_exercise_ids: solvedIds,
      total_exercises: SQL_PRACTICE_EXERCISES.length,
      recent_attempts: attempts.slice(0, 30),
    };
  }

  async submitSqlExerciseAttempt(
    studentId: string,
    exerciseId: string,
    input: SqlExerciseAttemptSubmitInput,
  ): Promise<SqlExerciseAttemptRecord> {
    const graded = await gradeSqlExerciseOnServer(exerciseId, input.submitted_sql);
    const isPassed = graded.outcome.status === 'passed' && Boolean(graded.outcome.validation?.passed);
    const { data, error } = await this.admin
      .from('sql_exercise_attempts')
      .insert({
        student_id: studentId,
        exercise_slug: graded.exerciseSlug,
        dataset_id: graded.datasetId,
        submitted_sql: input.submitted_sql,
        status: isPassed ? 'passed' : graded.outcome.status === 'passed' ? 'failed' : graded.outcome.status,
        is_passed: isPassed,
        server_verified: true,
        rows_affected: Math.max(0, Math.trunc(graded.outcome.validation?.rowsAffected ?? 0)),
        error_message: graded.outcome.error ?? null,
        validation_summary: graded.outcome.validation?.summary ?? graded.outcome.error ?? null,
        execution_time_ms: Math.max(0, Math.round(graded.outcome.executionTimeMs)),
      })
      .select('*')
      .single();
    assertPhase2TableReady(error);
    assertNoDbError(error, 'SQL məşq cəhdi yadda saxlanmadı.');
    return data as SqlExerciseAttemptRecord;
  }

  async listStudentProjects(
    studentId: string,
    accessToken?: string,
  ): Promise<StudentProjectProgressRow[]> {
    const client = this.readClient(accessToken);
    const { data, error } = await client
      .from('student_project_progress')
      .select('*')
      .eq('student_id', studentId)
      .order('updated_at', { ascending: false })
      .limit(50);
    if (isMissingPhase2RelationError(error)) return [];
    assertNoDbError(error, 'Layihə irəliləyişləri yüklənmədi.');
    return ((data ?? []) as Record<string, unknown>[]).map(normalizeProjectRow);
  }

  async getStudentProject(
    studentId: string,
    projectSlug: string,
    accessToken?: string,
  ): Promise<StudentProjectProgressRow | null> {
    const def = getProjectBySlug(projectSlug);
    if (!def) {
      throw new HttpError(404, 'PROJECT_NOT_FOUND', 'Layihə tapılmadı.');
    }
    const client = this.readClient(accessToken);
    const { data, error } = await client
      .from('student_project_progress')
      .select('*')
      .eq('student_id', studentId)
      .eq('project_slug', def.slug)
      .maybeSingle();
    if (isMissingPhase2RelationError(error)) return null;
    assertNoDbError(error, 'Layihə məlumatı yüklənmədi.');
    return data ? normalizeProjectRow(data as Record<string, unknown>) : null;
  }

  async saveStudentProjectDraft(
    studentId: string,
    projectSlug: string,
    input: ProjectDraftSaveInput,
  ): Promise<StudentProjectProgressRow> {
    const def = getProjectBySlug(projectSlug);
    if (!def) {
      throw new HttpError(404, 'PROJECT_NOT_FOUND', 'Layihə tapılmadı.');
    }

    const { data: existingRaw, error: fetchErr } = await this.admin
      .from('student_project_progress')
      .select('*')
      .eq('student_id', studentId)
      .eq('project_slug', def.slug)
      .maybeSingle();
    assertPhase2TableReady(fetchErr);
    assertNoDbError(fetchErr, 'Layihə qaralaması oxunmadı.');

    const existing = existingRaw
      ? normalizeProjectRow(existingRaw as Record<string, unknown>)
      : null;

    const sanitizedSteps = Array.from(
      new Set(
        (input.checked_steps ?? existing?.checked_steps ?? []).filter(
          (idx) => Number.isInteger(idx) && idx >= 0 && idx < def.steps.length,
        ),
      ),
    ).sort((a, b) => a - b);

    const nextStatus =
      existing && existing.status !== 'not_started' ? existing.status : 'in_progress';

    if (existing) {
      const { data, error } = await this.admin
        .from('student_project_progress')
        .update({
          status: nextStatus,
          saved_code: input.saved_code,
          checked_steps: sanitizedSteps,
          repo_url: input.repo_url !== undefined ? input.repo_url : existing.repo_url,
          student_notes:
            input.student_notes !== undefined ? input.student_notes : existing.student_notes,
        })
        .eq('id', existing.id)
        .eq('student_id', studentId)
        .select('*')
        .single();
      assertNoDbError(error, 'Layihə qaralaması yenilənmədi.');
      return normalizeProjectRow(data as Record<string, unknown>);
    }

    const { data, error } = await this.admin
      .from('student_project_progress')
      .insert({
        student_id: studentId,
        project_slug: def.slug,
        validation_mode: def.validationMode,
        status: 'in_progress',
        verification_source: 'none',
        saved_code: input.saved_code,
        checked_steps: sanitizedSteps,
        repo_url: input.repo_url ?? null,
        student_notes: input.student_notes ?? null,
      })
      .select('*')
      .single();
    assertNoDbError(error, 'Layihə qaralaması yadda saxlanmadı.');
    return normalizeProjectRow(data as Record<string, unknown>);
  }

  async submitStudentProject(
    studentId: string,
    projectSlug: string,
    input: ProjectSubmitInput,
  ): Promise<StudentProjectProgressRow> {
    const def = getProjectBySlug(projectSlug);
    if (!def) {
      throw new HttpError(404, 'PROJECT_NOT_FOUND', 'Layihə tapılmadı.');
    }

    const validated = await validateProjectSubmissionOnServer(def, input);
    const now = new Date().toISOString();

    const { data: existingRaw, error: fetchErr } = await this.admin
      .from('student_project_progress')
      .select('*')
      .eq('student_id', studentId)
      .eq('project_slug', def.slug)
      .maybeSingle();
    assertPhase2TableReady(fetchErr);
    assertNoDbError(fetchErr, 'Layihə statusu oxunmadı.');

    const existing = existingRaw
      ? normalizeProjectRow(existingRaw as Record<string, unknown>)
      : null;

    const sanitizedSteps = Array.from(
      new Set(
        (input.checked_steps ?? existing?.checked_steps ?? []).filter(
          (idx) => Number.isInteger(idx) && idx >= 0 && idx < def.steps.length,
        ),
      ),
    ).sort((a, b) => a - b);

    const payload = {
      student_id: studentId,
      project_slug: def.slug,
      validation_mode: def.validationMode,
      status: validated.status,
      saved_code: input.submitted_code,
      submitted_code: input.submitted_code,
      checked_steps: sanitizedSteps,
      repo_url: input.repo_url !== undefined ? input.repo_url : (existing?.repo_url ?? null),
      student_notes:
        input.student_notes !== undefined ? input.student_notes : (existing?.student_notes ?? null),
      passed_tests: validated.passedTests,
      total_tests: validated.totalTests,
      last_test_status: validated.lastTestStatus,
      test_evidence: validated.verifiedEvidence,
      verification_source: validated.verificationSource,
      server_verified: validated.serverVerified,
      last_run_at: now,
      submitted_at: now,
      completed_at: validated.completedAt,
    };

    const { data, error } = await this.admin
      .from('student_project_progress')
      .upsert(payload, { onConflict: 'student_id,project_slug' })
      .select('*')
      .single();
    assertPhase2TableReady(error);
    assertNoDbError(error, 'Layihə təslim edilmədi.');
    return normalizeProjectRow(data as Record<string, unknown>);
  }

  async listAdminProjectSubmissions(
    filter?: {
      status?: string;
      projectSlug?: string;
      validationMode?: string;
      search?: string;
    },
    accessToken?: string,
  ): Promise<AdminProjectSubmissionView[]> {
    const client = this.readClient(accessToken);
    let q = client
      .from('student_project_progress')
      .select('*')
      .order('submitted_at', { ascending: false, nullsFirst: false })
      .order('updated_at', { ascending: false })
      .limit(200);

    if (filter?.status && filter.status !== 'all') {
      q = q.eq('status', filter.status);
    } else {
      q = q.in('status', ['submitted', 'needs_revision', 'completed']);
    }
    if (filter?.projectSlug && filter.projectSlug !== 'all') {
      q = q.eq('project_slug', filter.projectSlug);
    }
    if (filter?.validationMode && filter.validationMode !== 'all') {
      q = q.eq('validation_mode', filter.validationMode);
    }

    const { data, error } = await q;
    if (isMissingPhase2RelationError(error)) return [];
    assertNoDbError(error, 'Layihə göndərişləri yüklənmədi.');

    const rows = ((data ?? []) as Record<string, unknown>[]).map(normalizeProjectRow);
    const profileIds = Array.from(
      new Set(
        rows
          .flatMap((r) => [r.student_id, r.reviewed_by])
          .filter((id): id is string => Boolean(id)),
      ),
    );

    const profileMap = new Map<string, Profile>();
    if (profileIds.length > 0) {
      const { data: profRows, error: profErr } = await client
        .from('profiles')
        .select('id, full_name, email, account_status')
        .in('id', profileIds);
      assertNoDbError(profErr, 'Tələbə məlumatları yüklənmədi.');
      for (const p of (profRows ?? []) as Profile[]) {
        profileMap.set(p.id, p);
      }
    }

    const search = filter?.search?.trim().toLowerCase();
    const views: AdminProjectSubmissionView[] = [];
    for (const row of rows) {
      const student = profileMap.get(row.student_id);
      const def = getProjectBySlug(row.project_slug);
      if (!student || !def) continue;
      if (search) {
        const hay = `${student.full_name} ${student.email} ${def.title} ${def.slug}`.toLowerCase();
        if (!hay.includes(search)) continue;
      }
      const reviewer = row.reviewed_by ? profileMap.get(row.reviewed_by) : null;
      views.push({
        submission: row,
        student: {
          id: student.id,
          full_name: student.full_name,
          email: student.email,
          account_status: student.account_status,
        },
        project: {
          slug: def.slug,
          title: def.title,
          difficulty: def.difficulty,
          language: def.language,
          validation_mode: def.validationMode,
        },
        reviewer_name: reviewer?.full_name ?? null,
      });
    }

    return views.sort((a, b) => {
      if (a.submission.status === 'submitted' && b.submission.status !== 'submitted') return -1;
      if (b.submission.status === 'submitted' && a.submission.status !== 'submitted') return 1;
      const aTime = a.submission.submitted_at ?? a.submission.updated_at;
      const bTime = b.submission.submitted_at ?? b.submission.updated_at;
      return bTime.localeCompare(aTime);
    });
  }

  async reviewStudentProjectSubmission(
    submissionId: string,
    input: AdminProjectReviewInput,
    audit: AuditContext,
  ): Promise<AdminProjectSubmissionView> {
    const { data: existingRaw, error: fetchErr } = await this.admin
      .from('student_project_progress')
      .select('*')
      .eq('id', submissionId)
      .maybeSingle();
    assertPhase2TableReady(fetchErr);
    assertNoDbError(fetchErr, 'Layihə göndərişi oxunmadı.');
    if (!existingRaw) {
      throw new HttpError(404, 'PROJECT_SUBMISSION_NOT_FOUND', 'Layihə göndərişi tapılmadı.');
    }

    const existing = normalizeProjectRow(existingRaw as Record<string, unknown>);
    if (
      !existing.submitted_at &&
      existing.status !== 'submitted' &&
      existing.status !== 'needs_revision' &&
      existing.status !== 'completed'
    ) {
      throw new HttpError(
        400,
        'PROJECT_NOT_SUBMITTED',
        'Yalnız tələbə tərəfindən təslim edilmiş layihələr yoxlanıla bilər.',
      );
    }

    const def = getProjectBySlug(existing.project_slug);
    if (!def) {
      throw new HttpError(404, 'PROJECT_NOT_FOUND', 'Layihə tapılmadı.');
    }

    const now = new Date().toISOString();
    const nextStatus = input.decision === 'completed' ? 'completed' : 'needs_revision';
    const nextVerificationSource =
      nextStatus === 'completed'
        ? 'teacher_approved'
        : existing.server_verified
          ? 'server_sql_verified'
          : 'client_reported';

    const { data: updatedRaw, error: updErr } = await this.admin
      .from('student_project_progress')
      .update({
        status: nextStatus,
        verification_source: nextVerificationSource,
        teacher_feedback: input.teacher_feedback,
        reviewed_by: audit.actorId,
        reviewed_at: now,
        completed_at: nextStatus === 'completed' ? now : null,
      })
      .eq('id', submissionId)
      .select('*')
      .single();
    assertNoDbError(updErr, 'Müəllim rəyi yadda saxlanmadı.');

    const updated = normalizeProjectRow(updatedRaw as Record<string, unknown>);
    await this.writeAudit(audit, 'project.reviewed', 'student_project_progress', updated.id, {
      student_id: updated.student_id,
      project_slug: updated.project_slug,
      previous_status: existing.status,
      new_status: nextStatus,
      verification_source: nextVerificationSource,
      server_verified: updated.server_verified,
      decision: input.decision,
    });

    const profileIds = [updated.student_id, audit.actorId].filter((id): id is string => Boolean(id));
    const { data: profRows } = await this.admin
      .from('profiles')
      .select('id, full_name, email, account_status')
      .in('id', profileIds);
    const profMap = new Map<string, Profile>(((profRows ?? []) as Profile[]).map((p) => [p.id, p]));
    const student = profMap.get(updated.student_id);
    const reviewer = audit.actorId ? profMap.get(audit.actorId) : null;

    return {
      submission: updated,
      student: {
        id: updated.student_id,
        full_name: student?.full_name ?? 'Tələbə',
        email: student?.email ?? '',
        account_status: student?.account_status ?? 'active',
      },
      project: {
        slug: def.slug,
        title: def.title,
        difficulty: def.difficulty,
        language: def.language,
        validation_mode: def.validationMode,
      },
      reviewer_name: reviewer?.full_name ?? null,
    };
  }

  // --- Admin ---
  async getAdminStats(accessToken?: string): Promise<AdminDashboardStats> {
    const client = this.readClient(accessToken);

    const [
      rpcRes,
      logs,
      writeProbe,
      recentProfilesRes,
      recentAppsRes,
      coursesStatusRes,
      enrStatusRes,
      authoritativeProfilesRes,
      pendingProjectsRes,
    ] = await Promise.all([
      this.admin.rpc('get_admin_dashboard_stats'),
      this.listAuditLogs({ limit: 10 }, accessToken),
      this.admin.from('courses').select('id', { head: true, count: 'exact' }).limit(1),
      client
        .from('profiles')
        .select('id, full_name, email, account_status, created_at, user_roles!user_roles_user_id_fkey(role, revoked_at)')
        .neq('account_status', 'archived')
        .order('created_at', { ascending: false })
        .limit(12),
      client
        .from('applications')
        .select(
          'id, user_id, reference_code, status, submitted_at, profiles!applications_user_id_fkey(full_name, email, user_roles!user_roles_user_id_fkey(role, revoked_at))',
        )
        .order('submitted_at', { ascending: false })
        .limit(8),
      client.from('courses').select('status, is_published'),
      client.from('enrollments').select('status'),
      client
        .from('profiles')
        .select(
          'id, account_status, user_roles!user_roles_user_id_fkey(role, revoked_at), applications!applications_user_id_fkey(status)',
        ),
      client
        .from('student_project_progress')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'submitted'),
    ]);

    const pendingProjectReviewsCount =
      pendingProjectsRes.error && isMissingPhase2RelationError(pendingProjectsRes.error)
        ? 0
        : (pendingProjectsRes.count ?? 0);

    const recentStudents: AdminRecentStudentSummary[] = (
      (recentProfilesRes.data ?? []) as unknown as Array<
        AdminRecentStudentSummary & {
          user_roles?: Array<{ role: AppRole; revoked_at: string | null }>;
        }
      >
    )
      .filter(
        (p) => !(p.user_roles ?? []).some((ur) => ur.role === 'admin' && ur.revoked_at === null),
      )
      .slice(0, 6)
      .map(({ user_roles: _omit, ...rest }) => {
        void _omit;
        return rest;
      });

    const recentApplications: AdminRecentApplicationSummary[] = (
      (recentAppsRes.data ?? []) as unknown as Array<{
        id: string;
        user_id: string;
        reference_code: string;
        status: Application['status'];
        submitted_at: string;
        profiles:
          | {
              full_name: string;
              email: string;
              user_roles?: Array<{ role: AppRole; revoked_at: string | null }>;
            }
          | Array<{
              full_name: string;
              email: string;
              user_roles?: Array<{ role: AppRole; revoked_at: string | null }>;
            }>
          | null;
      }>
    )
      .map((a) => {
        const prof = unwrap(a.profiles);
        if (!prof) return null;
        if ((prof.user_roles ?? []).some((ur) => ur.role === 'admin' && ur.revoked_at === null)) {
          return null;
        }
        return {
          id: a.id,
          user_id: a.user_id,
          full_name: prof.full_name,
          email: prof.email,
          reference_code: a.reference_code,
          status: a.status,
          submitted_at: a.submitted_at,
        };
      })
      .filter((x): x is AdminRecentApplicationSummary => x !== null)
      .slice(0, 6);

    const courseStatuses = (coursesStatusRes.data ?? []) as Array<{
      status: string;
      is_published: boolean;
    }>;
    const enrStatuses = (enrStatusRes.data ?? []) as Array<{ status: string }>;
    const computedDraftCourses = courseStatuses.filter((c) => c.status === 'draft').length;
    const computedCompletedEnrollments = enrStatuses.filter((e) => e.status === 'completed').length;
    const computedRevokedEnrollments = enrStatuses.filter((e) => e.status === 'revoked').length;
    const serviceRoleWriteReady = !writeProbe.error;

    // Compute authoritative student & application counts using the exact same source-of-truth
    // predicate as resolveUserByToken (`student` role + non-admin + account_status='active' + approved application).
    let authCounts: {
      total_registered_users: number;
      active_students: number;
      suspended_accounts: number;
      pending_applications: number;
      approved_applications: number;
      rejected_applications: number;
    } | null = null;

    if (!authoritativeProfilesRes.error && Array.isArray(authoritativeProfilesRes.data)) {
      const profRows = authoritativeProfilesRes.data as unknown as Array<{
        id: string;
        account_status: string;
        user_roles?: Array<{ role: AppRole; revoked_at: string | null }>;
        applications?: Array<{ status: Application['status'] }>;
      }>;

      let totalRegistered = 0;
      let activeStudents = 0;
      let suspendedAccounts = 0;
      let pendingApps = 0;
      let approvedApps = 0;
      let rejectedApps = 0;

      for (const p of profRows) {
        const activeRoles = (p.user_roles ?? [])
          .filter((ur) => ur.revoked_at === null)
          .map((ur) => ur.role);
        if (activeRoles.includes('admin')) continue;

        if (p.account_status !== 'archived') {
          totalRegistered += 1;
        }

        const apps = p.applications ?? [];
        for (const a of apps) {
          if (a.status === 'pending') pendingApps += 1;
          else if (a.status === 'approved') approvedApps += 1;
          else if (a.status === 'rejected') rejectedApps += 1;
        }

        const hasStudentRole = activeRoles.includes('student') || activeRoles.length === 0;
        const hasApprovedApp = apps.some((a) => a.status === 'approved');
        if (hasStudentRole && p.account_status === 'active' && hasApprovedApp) {
          activeStudents += 1;
        } else if (hasStudentRole && p.account_status === 'suspended') {
          suspendedAccounts += 1;
        }
      }

      authCounts = {
        total_registered_users: totalRegistered,
        active_students: activeStudents,
        suspended_accounts: suspendedAccounts,
        pending_applications: pendingApps,
        approved_applications: approvedApps,
        rejected_applications: rejectedApps,
      };
    }

    if (!rpcRes.error && rpcRes.data && typeof rpcRes.data === 'object') {
      const s = rpcRes.data as Partial<AdminDashboardStats>;
      // Only prefer row-level reconciliation when result set is well below PostgREST max_rows cap
      const reconciled =
        authCounts !== null && (authoritativeProfilesRes.data?.length ?? 0) < 450
          ? authCounts
          : null;
      const suspended = reconciled
        ? reconciled.suspended_accounts
        : Number(s.suspended_accounts ?? s.suspended_students ?? 0);
      return {
        total_registered_users: reconciled
          ? reconciled.total_registered_users
          : Number(s.total_registered_users ?? 0),
        pending_applications: reconciled
          ? reconciled.pending_applications
          : Number(s.pending_applications ?? 0),
        approved_applications: reconciled
          ? reconciled.approved_applications
          : Number(s.approved_applications ?? 0),
        rejected_applications: reconciled
          ? reconciled.rejected_applications
          : Number(s.rejected_applications ?? 0),
        active_students: reconciled
          ? reconciled.active_students
          : Number(s.active_students ?? 0),
        suspended_accounts: suspended,
        suspended_students: suspended,
        active_enrollments: Number(s.active_enrollments ?? 0),
        completed_enrollments: Number(s.completed_enrollments ?? computedCompletedEnrollments),
        revoked_enrollments: Number(s.revoked_enrollments ?? computedRevokedEnrollments),
        published_courses: Number(s.published_courses ?? 0),
        draft_courses: Number(s.draft_courses ?? computedDraftCourses),
        total_courses: Number(s.total_courses ?? 0),
        total_modules: Number(s.total_modules ?? 0),
        published_lessons: Number(s.published_lessons ?? 0),
        total_lessons: Number(s.total_lessons ?? 0),
        completed_lessons: Number(s.completed_lessons ?? 0),
        pending_project_reviews: pendingProjectReviewsCount,
        recent_audit_logs: logs,
        recent_students: recentStudents,
        recent_applications: recentApplications,
        service_role_write_ready: serviceRoleWriteReady,
      };
    }

    // Fallback direct parallel table queries using scoped admin RLS client
    const [appsRes, rolesRes, modulesRes, lessonsRes, completedLessonsRes] = await Promise.all([
      client.from('applications').select('user_id, status'),
      client
        .from('user_roles')
        .select('user_id, role, profiles!user_roles_user_id_fkey(account_status)')
        .is('revoked_at', null),
      client.from('modules').select('id', { count: 'exact', head: true }).neq('status', 'archived'),
      client.from('lessons').select('id, status, is_published'),
      client
        .from('lesson_progress')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'completed'),
    ]);

    assertNoDbError(appsRes.error, 'Statistika yüklənmədi.');
    assertNoDbError(rolesRes.error, 'Tələbə statistikası yüklənmədi.');
    assertNoDbError(coursesStatusRes.error, 'Kurs statistikası yüklənmədi.');
    assertNoDbError(modulesRes.error, 'Modul statistikası yüklənmədi.');
    assertNoDbError(lessonsRes.error, 'Dərs statistikası yüklənmədi.');
    assertNoDbError(enrStatusRes.error, 'Təyinat statistikası yüklənmədi.');
    assertNoDbError(completedLessonsRes.error, 'Tamamlanmış dərs statistikası yüklənmədi.');

    const roleRows = (rolesRes.data ?? []) as Array<{
      user_id: string;
      role: string;
      profiles: { account_status: string } | Array<{ account_status: string }> | null;
    }>;
    const adminIds = new Set(roleRows.filter((r) => r.role === 'admin').map((r) => r.user_id));
    const studentMap = new Map<string, string>();
    for (const r of roleRows) {
      if (r.role === 'student' && !adminIds.has(r.user_id)) {
        const st = unwrap(r.profiles)?.account_status ?? 'pending';
        studentMap.set(r.user_id, st);
      }
    }

    let totalRegisteredUsers = 0;
    let activeStudentsCount = 0;
    let suspendedCount = 0;
    for (const st of studentMap.values()) {
      if (st !== 'archived') totalRegisteredUsers += 1;
      if (st === 'active') activeStudentsCount += 1;
      else if (st === 'suspended') suspendedCount += 1;
    }

    const appRows = ((appsRes.data ?? []) as Array<{ user_id: string; status: string }>).filter(
      (a) => !adminIds.has(a.user_id),
    );
    const lessonList = (lessonsRes.data ?? []) as Array<{
      id: string;
      status: string;
      is_published: boolean;
    }>;

    return {
      total_registered_users: totalRegisteredUsers,
      pending_applications: appRows.filter((a) => a.status === 'pending').length,
      approved_applications: appRows.filter((a) => a.status === 'approved').length,
      rejected_applications: appRows.filter((a) => a.status === 'rejected').length,
      active_students: activeStudentsCount,
      suspended_accounts: suspendedCount,
      suspended_students: suspendedCount,
      active_enrollments: enrStatuses.filter((e) => e.status === 'active').length,
      completed_enrollments: computedCompletedEnrollments,
      revoked_enrollments: computedRevokedEnrollments,
      published_courses: courseStatuses.filter((c) => c.is_published).length,
      draft_courses: computedDraftCourses,
      total_courses: courseStatuses.filter((c) => c.status !== 'archived').length,
      total_modules: modulesRes.count ?? 0,
      published_lessons: lessonList.filter((l) => l.is_published).length,
      total_lessons: lessonList.filter((l) => l.status !== 'archived').length,
      completed_lessons: completedLessonsRes.count ?? 0,
      pending_project_reviews: pendingProjectReviewsCount,
      recent_audit_logs: logs,
      recent_students: recentStudents,
      recent_applications: recentApplications,
      service_role_write_ready: serviceRoleWriteReady,
    };
  }

  async listApplications(
    filter?: { status?: string; search?: string; fromDate?: string; toDate?: string },
    accessToken?: string,
  ): Promise<AdminApplicationView[]> {
    const client = this.readClient(accessToken);
    const q = client
      .from('applications')
      .select(
        '*, profiles!applications_user_id_fkey(*, user_roles!user_roles_user_id_fkey(role, revoked_at)), application_notes(*, author:profiles!application_notes_author_id_fkey(full_name))',
      )
      .order('submitted_at', { ascending: false });

    if (filter?.status && filter.status !== 'all') q.eq('status', filter.status);
    if (filter?.fromDate) q.gte('submitted_at', `${filter.fromDate}T00:00:00.000Z`);
    if (filter?.toDate) q.lte('submitted_at', `${filter.toDate}T23:59:59.999Z`);

    const { data, error } = await q;
    assertNoDbError(error, 'Müraciətlər yüklənmədi.');

    const rawRows = (data ?? []) as unknown as Array<
      Application & {
        profiles:
          | (Profile & { user_roles?: Array<{ role: AppRole; revoked_at: string | null }> })
          | Array<Profile & { user_roles?: Array<{ role: AppRole; revoked_at: string | null }> }>
          | null;
        application_notes: Array<
          ApplicationNote & {
            author?: { full_name?: string } | Array<{ full_name?: string }> | null;
          }
        >;
      }
    >;

    const isFilteredQuery = Boolean(
      (filter?.status && filter.status !== 'all') || filter?.fromDate || filter?.toDate,
    );
    const matchedUserIds = Array.from(new Set(rawRows.map((r) => r.user_id)));
    let historyRows: Application[] | null = null;
    if (isFilteredQuery && matchedUserIds.length > 0) {
      const { data: fullApps } = await client
        .from('applications')
        .select('*')
        .in('user_id', matchedUserIds)
        .order('submitted_at', { ascending: false });
      if (Array.isArray(fullApps)) {
        historyRows = fullApps as Application[];
      }
    }

    const countByUser = new Map<string, number>();
    const appsByUser = new Map<string, Application[]>();
    if (historyRows) {
      for (const appOnly of historyRows) {
        countByUser.set(appOnly.user_id, (countByUser.get(appOnly.user_id) ?? 0) + 1);
        const list = appsByUser.get(appOnly.user_id) ?? [];
        list.push(appOnly);
        appsByUser.set(appOnly.user_id, list);
      }
    } else {
      for (const r of rawRows) {
        countByUser.set(r.user_id, (countByUser.get(r.user_id) ?? 0) + 1);
        const { profiles: _p, application_notes: _n, ...appOnly } = r;
        void _p;
        void _n;
        const list = appsByUser.get(r.user_id) ?? [];
        list.push(appOnly);
        appsByUser.set(r.user_id, list);
      }
    }

    const term = filter?.search?.trim().toLowerCase();
    return rawRows
      .map(({ profiles, application_notes, ...cleanApp }): AdminApplicationView | null => {
        const profWithRoles = unwrap(profiles);
        if (!profWithRoles) return null;
        if ((profWithRoles.user_roles ?? []).some((ur) => ur.role === 'admin' && ur.revoked_at === null)) {
          return null;
        }
        const { user_roles: _omitRoles, ...profile } = profWithRoles;
        void _omitRoles;

        const notes = (application_notes ?? [])
          .map(({ author, ...cleanNote }) => ({
            ...cleanNote,
            author_name: unwrap(author)?.full_name ?? null,
          }))
          .sort((a, b) => b.created_at.localeCompare(a.created_at));
        const totalForUser = countByUser.get(cleanApp.user_id) ?? 1;
        const userHistory = (appsByUser.get(cleanApp.user_id) ?? [cleanApp]).sort((a, b) =>
          b.submitted_at.localeCompare(a.submitted_at),
        );
        return {
          application: cleanApp,
          profile,
          notes,
          prior_applications_count: Math.max(0, totalForUser - 1),
          all_applications: userHistory,
        };
      })
      .filter((item): item is AdminApplicationView => item !== null)
      .filter((item) => {
        if (!term) return true;
        return (
          item.profile.full_name.toLowerCase().includes(term) ||
          item.profile.email.toLowerCase().includes(term) ||
          item.application.reference_code.toLowerCase().includes(term)
        );
      });
  }

  async reviewApplication(
    applicationId: string,
    input: ApplicationReviewInput,
    audit: AuditContext,
    accessToken?: string,
  ): Promise<AdminApplicationView> {
    const client = this.readClient(accessToken);
    const { data: preApp, error: preErr } = await client
      .from('applications')
      .select('id, user_id, status, profiles!applications_user_id_fkey(account_status)')
      .eq('id', applicationId)
      .maybeSingle();
    assertNoDbError(preErr, 'Müraciət yoxlanmadı.');
    if (!preApp) {
      throw new HttpError(404, 'APPLICATION_NOT_FOUND', 'Müraciət tapılmadı.');
    }
    const typedPre = preApp as unknown as {
      id: string;
      user_id: string;
      status: Application['status'];
      profiles?: { account_status: string } | Array<{ account_status: string }> | null;
    };
    if (typedPre.status !== 'pending') {
      throw new HttpError(
        409,
        'APPLICATION_ALREADY_REVIEWED',
        'Yalnız gözləmədə (pending) olan müraciətlər təsdiq və ya rədd edilə bilər.',
      );
    }
    const targetAccStatus = unwrap(typedPre.profiles)?.account_status;
    if (targetAccStatus === 'suspended' || targetAccStatus === 'archived') {
      throw new HttpError(
        403,
        'ACCOUNT_RESTRICTED',
        'Dondurulmuş və ya arxivlənmiş hesabların müraciət statusu dəyişdirilə bilməz.',
      );
    }

    const { data: rpcData, error } = await this.admin.rpc('review_application_atomic', {
      p_application_id: applicationId,
      p_decision: input.decision,
      p_reviewed_by: audit.actorId,
      p_rejection_reason: input.decision === 'rejected' ? input.rejection_reason ?? null : null,
      p_internal_note: input.internal_note?.trim() || null,
    });
    assertNoDbError(error, 'Müraciət yenilənmədi.');

    const parsed = rpcData as { application?: Application; profile?: Profile } | null;
    if (
      !parsed?.application?.id ||
      !parsed?.profile?.id ||
      parsed.application.status !== input.decision ||
      parsed.profile.account_status !== (input.decision === 'approved' ? 'active' : 'rejected')
    ) {
      throw new HttpError(
        500,
        'REVIEW_ATOMIC_FAILED',
        'Müraciət statusu verilənlər bazasında tam yenilənmədi.',
      );
    }

    // CRITICAL: In Kodera Academy's Admin-Approval model, approving an application MUST also ensure
    // `auth.users.email_confirmed_at` is confirmed so Supabase Auth never blocks the approved student
    // with `email_not_confirmed` when logging in.
    if (input.decision === 'approved') {
      const adminAuth = (this.admin.auth as unknown as {
        admin?: {
          updateUserById?: (
            uid: string,
            attrs: { email_confirm?: boolean },
          ) => Promise<{ error?: { message: string } | null }>;
        };
      })?.admin;

      if (adminAuth && typeof adminAuth.updateUserById === 'function') {
        const { error: authUpdateErr } = await adminAuth.updateUserById(
          parsed.application.user_id,
          { email_confirm: true },
        );
        if (authUpdateErr) {
          console.error('[Kodera Approval Auth Confirm Error]', authUpdateErr.message);
          throw new HttpError(
            500,
            'AUTH_ACTIVATION_FAILED',
            'Müraciət bazada təsdiqləndi, lakin Supabase Auth giriş təsdiqi yenilənərkən xəta baş verdi. Yenidən cəhd edin.',
          );
        }
      }
    }

    await this.writeAudit(
      audit,
      input.decision === 'approved' ? 'application.approved' : 'application.rejected',
      'application',
      applicationId,
      {
        student_id: parsed.application.user_id,
        reference_code: parsed.application.reference_code,
        decision: input.decision,
      },
    );

    const { data: notes, error: notesErr } = await client
      .from('application_notes')
      .select('*, author:profiles!application_notes_author_id_fkey(full_name)')
      .eq('application_id', applicationId)
      .order('created_at', { ascending: false });
    assertNoDbError(notesErr, 'Müraciət qeydləri yüklənmədi.');

    const cleanNotes = ((notes ?? []) as unknown as Array<
      ApplicationNote & { author?: { full_name?: string } | Array<{ full_name?: string }> | null }
    >).map(({ author, ...cleanNote }) => ({
      ...cleanNote,
      author_name: unwrap(author)?.full_name ?? null,
    }));

    const { data: userApps } = await client
      .from('applications')
      .select('*')
      .eq('user_id', parsed.application.user_id)
      .order('submitted_at', { ascending: false });

    const allApplications = ((userApps ?? [parsed.application]) as Application[]);

    return {
      application: parsed.application,
      profile: parsed.profile,
      notes: cleanNotes,
      prior_applications_count: Math.max(0, allApplications.length - 1),
      all_applications: allApplications,
      notification_delivery: {
        in_app_notified: true,
        email_sent: false,
        email_note:
          'Tətbiq daxilində bildiriş aktivləşdirildi (xarici SMTP email bildirişi konfiqurasiya edilmədiyi üçün email göndərilməyib).',
      },
    };
  }

  async addApplicationNote(
    applicationId: string,
    note: string,
    audit: AuditContext,
  ): Promise<ApplicationNote> {
    const { data, error } = await this.admin
      .from('application_notes')
      .insert({ application_id: applicationId, author_id: audit.actorId, note })
      .select('*, author:profiles!application_notes_author_id_fkey(full_name)')
      .single();
    assertNoDbError(error, 'Daxili qeyd əlavə olunmadı.');
    const row = data as unknown as ApplicationNote & {
      author?: { full_name?: string } | Array<{ full_name?: string }> | null;
    };
    const { author, ...cleanNote } = row;
    await this.writeAudit(audit, 'application_note.created', 'application', applicationId, {
      note_id: cleanNote.id,
    });
    return {
      ...cleanNote,
      author_name: unwrap(author)?.full_name ?? null,
    };
  }

  private async getPublishedLessonCountByCourse(
    courseIds: string[],
    client: SupabaseClient,
  ): Promise<Map<string, number>> {
    const map = new Map<string, number>();
    if (courseIds.length === 0) return map;
    const { data: mods } = await client
      .from('modules')
      .select('id, course_id')
      .in('course_id', courseIds)
      .eq('is_published', true);
    const modList = (mods ?? []) as Array<{ id: string; course_id: string }>;
    if (modList.length === 0) return map;
    const modToCourse = new Map(modList.map((m) => [m.id, m.course_id]));
    const { data: lessons } = await client
      .from('lessons')
      .select('id, module_id')
      .in(
        'module_id',
        modList.map((m) => m.id),
      )
      .eq('is_published', true);
    for (const l of (lessons ?? []) as Array<{ id: string; module_id: string }>) {
      const cid = modToCourse.get(l.module_id);
      if (cid) map.set(cid, (map.get(cid) ?? 0) + 1);
    }
    return map;
  }

  async listStudents(
    filter?: { status?: string; search?: string; courseId?: string },
    accessToken?: string,
  ): Promise<AdminStudentView[]> {
    const client = this.readClient(accessToken);
    const q = client
      .from('profiles')
      .select(
        '*, user_roles!user_roles_user_id_fkey(role, revoked_at), applications!applications_user_id_fkey(*), enrollments!enrollments_student_id_fkey(*, courses(*))',
      )
      .order('created_at', { ascending: false });
    if (filter?.status && filter.status !== 'all') q.eq('account_status', filter.status);
    const { data, error } = await q;
    assertNoDbError(error, 'Tələbələr yüklənmədi.');

    const term = filter?.search?.trim().toLowerCase();
    const rows = (data ?? []) as unknown as Array<
      Profile & {
        user_roles: Array<{ role: AppRole; revoked_at: string | null }>;
        applications: Application[];
        enrollments: Array<Enrollment & { courses: Course | Course[] | null }>;
      }
    >;

    const filtered = rows
      .filter((r) => {
        const activeRoles = (r.user_roles ?? []).filter((ur) => ur.revoked_at === null);
        return (
          activeRoles.some((ur) => ur.role === 'student') &&
          !activeRoles.some((ur) => ur.role === 'admin')
        );
      })
      .filter((r) =>
        !term
          ? true
          : r.full_name.toLowerCase().includes(term) || r.email.toLowerCase().includes(term),
      )
      .filter((r) => {
        if (!filter?.courseId || filter.courseId === 'all') return true;
        const activeEnrs = (r.enrollments ?? []).filter(
          (e) => e.status === 'active' || e.status === 'completed',
        );
        if (filter.courseId === 'unassigned') return activeEnrs.length === 0;
        return activeEnrs.some((e) => e.course_id === filter.courseId);
      });

    const studentIds = filtered.map((r) => r.id);
    const allCourseIds = Array.from(
      new Set(filtered.flatMap((r) => (r.enrollments ?? []).map((e) => e.course_id))),
    );

    const [courseLessonCounts, progRes] = await Promise.all([
      this.getPublishedLessonCountByCourse(allCourseIds, client),
      studentIds.length > 0
        ? client
            .from('lesson_progress')
            .select('student_id, course_id, status, last_accessed_at')
            .in('student_id', studentIds)
        : Promise.resolve({ data: [], error: null }),
    ]);
    assertNoDbError(progRes.error, 'Tələbə irəliləyişi yüklənmədi.');

    const completedCounts = new Map<string, number>();
    const completedByStudentCourse = new Map<string, number>();
    const lastActivityMap = new Map<string, string>();

    for (const p of (progRes.data ?? []) as Array<{
      student_id: string;
      course_id: string;
      status: string;
      last_accessed_at: string;
    }>) {
      if (p.status === 'completed') {
        completedCounts.set(p.student_id, (completedCounts.get(p.student_id) ?? 0) + 1);
        const key = `${p.student_id}:${p.course_id}`;
        completedByStudentCourse.set(key, (completedByStudentCourse.get(key) ?? 0) + 1);
      }
      const prevLast = lastActivityMap.get(p.student_id);
      if (!prevLast || p.last_accessed_at > prevLast) {
        lastActivityMap.set(p.student_id, p.last_accessed_at);
      }
    }

    return filtered.map(({ user_roles, applications, enrollments, ...cleanProfile }) => {
      const sortedApps = [...(applications ?? [])].sort((a, b) =>
        b.submitted_at.localeCompare(a.submitted_at),
      );
      const enrichedEnrollments = (enrollments ?? []).map(({ courses, ...cleanEnr }) => {
        const total = courseLessonCounts.get(cleanEnr.course_id) ?? 0;
        const done = completedByStudentCourse.get(`${cleanProfile.id}:${cleanEnr.course_id}`) ?? 0;
        return {
          ...cleanEnr,
          course: unwrap(courses) ?? undefined,
          completed_lessons: done,
          total_lessons: total,
          progress_percent: total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0,
        };
      });

      const totalAssignedLessons = enrichedEnrollments
        .filter((e) => e.status === 'active' || e.status === 'completed')
        .reduce((sum, e) => sum + (e.total_lessons ?? 0), 0);

      return {
        profile: cleanProfile,
        roles: (user_roles ?? []).filter((ur) => ur.revoked_at === null).map((ur) => ur.role),
        application: sortedApps[0] ?? null,
        enrollments: enrichedEnrollments,
        completed_lessons_count: completedCounts.get(cleanProfile.id) ?? 0,
        total_assigned_lessons_count: totalAssignedLessons,
        last_activity_at: lastActivityMap.get(cleanProfile.id) ?? null,
      };
    });
  }

  async getStudentDetail(
    studentId: string,
    accessToken?: string,
  ): Promise<AdminStudentDetailView> {
    const client = this.readClient(accessToken);
    const [profileRes, progRes, quizRes, exRes] = await Promise.all([
      client
        .from('profiles')
        .select(
          '*, user_roles!user_roles_user_id_fkey(role, revoked_at), applications!applications_user_id_fkey(*), enrollments!enrollments_student_id_fkey(*, courses(*))',
        )
        .eq('id', studentId)
        .maybeSingle(),
      client
        .from('lesson_progress')
        .select('lesson_id, course_id, status, completed_at, last_accessed_at, lessons(title, slug), courses(title, slug)')
        .eq('student_id', studentId)
        .order('last_accessed_at', { ascending: false }),
      client
        .from('quiz_attempts')
        .select('*, quizzes(title)')
        .eq('student_id', studentId)
        .order('submitted_at', { ascending: false })
        .limit(30),
      client
        .from('exercise_attempts')
        .select('*, exercises(title)')
        .eq('student_id', studentId)
        .order('created_at', { ascending: false })
        .limit(30),
    ]);

    assertNoDbError(profileRes.error, 'Tələbə məlumatları yüklənmədi.');
    if (!profileRes.data) throw new HttpError(404, 'STUDENT_NOT_FOUND', 'Tələbə tapılmadı.');
    assertNoDbError(progRes.error, 'Tələbə irəliləyişi yüklənmədi.');
    assertNoDbError(quizRes.error, 'Quiz cəhdləri yüklənmədi.');
    assertNoDbError(exRes.error, 'Məşq cəhdləri yüklənmədi.');

    const raw = profileRes.data as unknown as Profile & {
      user_roles: Array<{ role: AppRole; revoked_at: string | null }>;
      applications: Application[];
      enrollments: Array<Enrollment & { courses: Course | Course[] | null }>;
    };
    const { user_roles, applications, enrollments, ...cleanProfile } = raw;

    const courseIds = Array.from(new Set((enrollments ?? []).map((e) => e.course_id)));
    const courseLessonCounts = await this.getPublishedLessonCountByCourse(courseIds, client);

    const progressItems = ((progRes.data ?? []) as unknown as Array<{
      lesson_id: string;
      course_id: string;
      status: LessonProgressRecord['status'];
      completed_at: string | null;
      last_accessed_at: string;
      lessons: { title: string; slug: string } | Array<{ title: string; slug: string }> | null;
      courses: { title: string; slug: string } | Array<{ title: string; slug: string }> | null;
    }>).map((p) => {
      const les = unwrap(p.lessons);
      const crs = unwrap(p.courses);
      return {
        lesson_id: p.lesson_id,
        lesson_title: les?.title ?? 'Dərs',
        lesson_slug: les?.slug ?? '',
        course_id: p.course_id,
        course_title: crs?.title ?? 'Kurs',
        course_slug: crs?.slug ?? '',
        status: p.status,
        completed_at: p.completed_at,
        last_accessed_at: p.last_accessed_at,
      };
    });

    const enrichedEnrollments = (enrollments ?? []).map(({ courses, ...cleanEnr }) => {
      const total = courseLessonCounts.get(cleanEnr.course_id) ?? 0;
      const done = progressItems.filter(
        (p) => p.course_id === cleanEnr.course_id && p.status === 'completed',
      ).length;
      return {
        ...cleanEnr,
        course: unwrap(courses) ?? undefined,
        completed_lessons: done,
        total_lessons: total,
        progress_percent: total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0,
      };
    });

    const sortedApps = [...(applications ?? [])].sort((a, b) =>
      b.submitted_at.localeCompare(a.submitted_at),
    );
    const lastActivity = progressItems[0]?.last_accessed_at ?? null;

    return {
      profile: cleanProfile,
      roles: (user_roles ?? []).filter((ur) => ur.revoked_at === null).map((ur) => ur.role),
      application: sortedApps[0] ?? null,
      all_applications: sortedApps,
      enrollments: enrichedEnrollments,
      completed_lessons_count: progressItems.filter((p) => p.status === 'completed').length,
      total_assigned_lessons_count: enrichedEnrollments
        .filter((e) => e.status === 'active' || e.status === 'completed')
        .reduce((s, e) => s + (e.total_lessons ?? 0), 0),
      last_activity_at: lastActivity,
      lesson_progress: progressItems,
      quiz_attempts: ((quizRes.data ?? []) as unknown as Array<
        QuizAttemptSummary & { quizzes: { title: string } | Array<{ title: string }> | null }
      >).map(({ quizzes, ...rest }) => ({ ...rest, quiz_title: unwrap(quizzes)?.title })),
      exercise_attempts: ((exRes.data ?? []) as unknown as Array<
        ExerciseAttemptSummary & { exercises: { title: string } | Array<{ title: string }> | null }
      >).map(({ exercises, ...rest }) => ({ ...rest, exercise_title: unwrap(exercises)?.title })),
    };
  }

  async updateStudentAccountStatus(
    studentId: string,
    accountStatus: 'active' | 'suspended',
    reason: string | undefined,
    audit: AuditContext,
  ): Promise<Profile> {
    if (studentId === audit.actorId) {
      throw new HttpError(
        403,
        'SELF_MODIFICATION_FORBIDDEN',
        'Öz administrator hesabınızın statusunu dəyişə bilməzsiniz.',
      );
    }

    const [profileRes, rolesRes] = await Promise.all([
      this.admin.from('profiles').select('id, account_status').eq('id', studentId).maybeSingle(),
      this.admin.from('user_roles').select('role').eq('user_id', studentId).is('revoked_at', null),
    ]);
    assertNoDbError(profileRes.error, 'Tələbə profili yoxlanmadı.');
    assertNoDbError(rolesRes.error, 'İstifadəçi rolları yoxlanmadı.');
    if (!profileRes.data) {
      throw new HttpError(404, 'STUDENT_NOT_FOUND', 'Tələbə tapılmadı.');
    }

    const activeRoles = ((rolesRes.data ?? []) as Array<{ role: AppRole }>).map((r) => r.role);
    if (activeRoles.includes('admin')) {
      throw new HttpError(
        403,
        'ADMIN_PROTECTED',
        'Administrator hesabları bu bölmədən dondurula bilməz.',
      );
    }
    if (!activeRoles.includes('student')) {
      throw new HttpError(
        400,
        'NOT_A_STUDENT',
        'Yalnız tələbə hesablarının statusu dəyişdirilə bilər.',
      );
    }

    const currentStatus = (profileRes.data as { account_status: string }).account_status;
    if (currentStatus !== 'active' && currentStatus !== 'suspended') {
      throw new HttpError(
        400,
        'APPROVAL_WORKFLOW_REQUIRED',
        'Gözləmədə, rədd edilmiş və ya arxivlənmiş hesablar yalnız müraciət təsdiqi axını ilə aktivləşdirilə bilər.',
      );
    }

    const { data, error } = await this.admin
      .from('profiles')
      .update({ account_status: accountStatus, archived_at: null })
      .eq('id', studentId)
      .select('*')
      .single();
    assertNoDbError(error, 'Hesab statusu yenilənmədi.');
    await this.writeAudit(
      audit,
      accountStatus === 'suspended' ? 'student.suspended' : 'student.reactivated',
      'profile',
      studentId,
      { reason: reason ?? null },
    );
    return data as Profile;
  }

  async listEnrollments(
    filter?: { studentId?: string; courseId?: string; status?: string },
    accessToken?: string,
  ): Promise<Enrollment[]> {
    const client = this.readClient(accessToken);
    const q = client
      .from('enrollments')
      .select('*, courses(*), profiles!enrollments_student_id_fkey(full_name, email)')
      .order('assigned_at', { ascending: false });
    if (filter?.studentId) q.eq('student_id', filter.studentId);
    if (filter?.courseId && filter.courseId !== 'all') q.eq('course_id', filter.courseId);
    if (filter?.status && filter.status !== 'all') q.eq('status', filter.status);
    const { data, error } = await q;
    assertNoDbError(error, 'Kurs təyinatları yüklənmədi.');

    const rawRows = (data ?? []) as unknown as Array<
      Enrollment & {
        courses: Course | Course[] | null;
        profiles: { full_name: string; email: string } | Array<{ full_name: string; email: string }> | null;
      }
    >;

    const courseIds = Array.from(new Set(rawRows.map((r) => r.course_id)));
    const studentIds = Array.from(new Set(rawRows.map((r) => r.student_id)));
    const [courseLessonCounts, progRes] = await Promise.all([
      this.getPublishedLessonCountByCourse(courseIds, client),
      studentIds.length > 0
        ? client
            .from('lesson_progress')
            .select('student_id, course_id')
            .in('student_id', studentIds)
            .eq('status', 'completed')
        : Promise.resolve({ data: [], error: null }),
    ]);

    const doneMap = new Map<string, number>();
    for (const p of (progRes.data ?? []) as Array<{ student_id: string; course_id: string }>) {
      const k = `${p.student_id}:${p.course_id}`;
      doneMap.set(k, (doneMap.get(k) ?? 0) + 1);
    }

    return rawRows.map(({ courses, profiles, ...cleanEnr }) => {
      const prof = unwrap(profiles);
      const total = courseLessonCounts.get(cleanEnr.course_id) ?? 0;
      const done = doneMap.get(`${cleanEnr.student_id}:${cleanEnr.course_id}`) ?? 0;
      return {
        ...cleanEnr,
        course: unwrap(courses) ?? undefined,
        student_name: prof?.full_name,
        student_email: prof?.email,
        completed_lessons: done,
        total_lessons: total,
        progress_percent: total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0,
      };
    });
  }

  async assignCoursesToStudent(
    studentId: string,
    courseIds: string[],
    audit: AuditContext,
  ): Promise<Enrollment[]> {
    const uniqueCourseIds = Array.from(new Set(courseIds));
    const [profileRes, rolesRes, appsRes, coursesRes, existingRes] = await Promise.all([
      this.admin.from('profiles').select('account_status').eq('id', studentId).maybeSingle(),
      this.admin.from('user_roles').select('role').eq('user_id', studentId).is('revoked_at', null),
      this.admin.from('applications').select('status').eq('user_id', studentId),
      this.admin.from('courses').select('id, status').in('id', uniqueCourseIds),
      this.admin
        .from('enrollments')
        .select('id, course_id, status')
        .eq('student_id', studentId)
        .in('course_id', uniqueCourseIds),
    ]);
    assertNoDbError(profileRes.error, 'Tələbə profili yoxlanmadı.');
    assertNoDbError(rolesRes.error, 'Tələbə rolu yoxlanmadı.');
    assertNoDbError(appsRes.error, 'Tələbə müraciət statusu yoxlanmadı.');
    assertNoDbError(coursesRes.error, 'Kurs siyahısı yoxlanmadı.');
    assertNoDbError(existingRes.error, 'Mövcud təyinatlar yoxlanmadı.');

    if (!profileRes.data) {
      throw new HttpError(404, 'STUDENT_NOT_FOUND', 'Tələbə tapılmadı.');
    }

    const activeRoles = ((rolesRes.data ?? []) as Array<{ role: AppRole }>).map((r) => r.role);
    const hasApprovedApplication = ((appsRes.data ?? []) as Array<{ status: string }>).some(
      (a) => a.status === 'approved',
    );
    if (
      (profileRes.data as { account_status: string }).account_status !== 'active' ||
      !activeRoles.includes('student') ||
      activeRoles.includes('admin') ||
      !hasApprovedApplication
    ) {
      throw new HttpError(
        400,
        'STUDENT_NOT_ACTIVE',
        'Yalnız təsdiqlənmiş və aktiv tələbələrə kurs təyin edilə bilər.',
      );
    }

    const foundCourses = new Map(
      ((coursesRes.data ?? []) as Array<{ id: string; status: string }>).map((c) => [c.id, c]),
    );
    for (const cid of uniqueCourseIds) {
      const found = foundCourses.get(cid);
      if (!found || found.status === 'archived') {
        throw new HttpError(404, 'COURSE_NOT_FOUND', `Kurs tapılmadı və ya arxivlənib (${cid}).`);
      }
    }

    const existingList = (existingRes.data ?? []) as Array<{
      id: string;
      course_id: string;
      status: Enrollment['status'];
    }>;
    const alreadyActiveSet = new Set(
      existingList.filter((e) => e.status === 'active').map((e) => e.course_id),
    );
    const coursesToUpsert = uniqueCourseIds.filter((cid) => !alreadyActiveSet.has(cid));

    if (coursesToUpsert.length === 0) {
      throw new HttpError(
        409,
        'ALREADY_ENROLLED',
        'Seçilmiş kurs(lar) artıq bu tələbəyə aktiv şəkildə təyin olunub.',
      );
    }

    const now = new Date().toISOString();
    const payload = coursesToUpsert.map((courseId) => ({
      student_id: studentId,
      course_id: courseId,
      status: 'active' as const,
      assigned_by: audit.actorId,
      assigned_at: now,
      revoked_by: null,
      revoked_at: null,
      revoke_reason: null,
    }));
    const { data, error } = await this.admin
      .from('enrollments')
      .upsert(payload, { onConflict: 'student_id,course_id' })
      .select('*');
    assertNoDbError(error, 'Kurs təyinatı alınmadı.');

    const rows = (data ?? []) as Enrollment[];
    for (const r of rows) {
      await this.writeAudit(audit, 'enrollment.assigned', 'enrollment', r.id, {
        student_id: studentId,
        course_id: r.course_id,
      });
    }
    return rows;
  }

  async revokeEnrollment(
    enrollmentId: string,
    reason: string | undefined,
    audit: AuditContext,
  ): Promise<Enrollment> {
    const { data, error } = await this.admin
      .from('enrollments')
      .update({
        status: 'revoked',
        revoked_by: audit.actorId,
        revoked_at: new Date().toISOString(),
        revoke_reason: reason ?? null,
      })
      .eq('id', enrollmentId)
      .select('*')
      .single();
    assertNoDbError(error, 'Kurs təyinatı ləğv edilmədi.');
    const enr = data as Enrollment;
    await this.writeAudit(audit, 'enrollment.revoked', 'enrollment', enrollmentId, {
      student_id: enr.student_id,
      course_id: enr.course_id,
      reason: reason ?? null,
    });
    return enr;
  }

  // --- Admin CMS ---
  async listAllCourses(accessToken?: string): Promise<Course[]> {
    const client = this.readClient(accessToken);
    const { data, error } = await client
      .from('courses')
      .select('*')
      .order('sort_order', { ascending: true });
    assertNoDbError(error, 'Kurslar yüklənmədi.');
    return this.enrichCoursesWithCounts((data ?? []) as Course[], false, accessToken);
  }

  async createCourse(input: CourseUpsertInput, audit: AuditContext): Promise<Course> {
    const now = new Date().toISOString();
    const { data, error } = await this.admin
      .from('courses')
      .insert({
        ...input,
        published_at: input.status === 'published' ? now : null,
        archived_at: input.status === 'archived' ? now : null,
        created_by: audit.actorId,
        updated_by: audit.actorId,
      })
      .select('*')
      .single();
    assertNoDbError(error, 'Kurs yaradılmadı.');
    const course = data as Course;
    await this.writeAudit(audit, 'course.created', 'course', course.id, { slug: course.slug });
    return course;
  }

  async updateCourse(
    courseId: string,
    input: Partial<CourseUpsertInput>,
    audit: AuditContext,
  ): Promise<Course> {
    const now = new Date().toISOString();
    const { data, error } = await this.admin
      .from('courses')
      .update({
        ...input,
        ...(input.status === 'archived'
          ? { archived_at: now }
          : input.status
            ? { archived_at: null }
            : {}),
        ...(input.status === 'published' ? { published_at: now } : {}),
        updated_by: audit.actorId,
      })
      .eq('id', courseId)
      .select('*')
      .single();
    assertNoDbError(error, 'Kurs yenilənmədi.');
    const action =
      input.status === 'published'
        ? 'course.published'
        : input.status === 'draft'
          ? 'course.unpublished'
          : 'course.updated';
    await this.writeAudit(audit, action, 'course', courseId, { status: input.status });
    return data as Course;
  }

  async deleteCourse(courseId: string, audit: AuditContext): Promise<void> {
    const [courseRes, modCountRes, enrCountRes] = await Promise.all([
      this.admin.from('courses').select('id, slug, title').eq('id', courseId).maybeSingle(),
      this.admin.from('modules').select('id', { count: 'exact', head: true }).eq('course_id', courseId),
      this.admin
        .from('enrollments')
        .select('id', { count: 'exact', head: true })
        .eq('course_id', courseId),
    ]);
    assertNoDbError(courseRes.error, 'Kurs yoxlanmadı.');
    if (!courseRes.data) throw new HttpError(404, 'COURSE_NOT_FOUND', 'Kurs tapılmadı.');
    assertNoDbError(modCountRes.error, 'Kurs modulları yoxlanmadı.');
    assertNoDbError(enrCountRes.error, 'Kurs təyinatları yoxlanmadı.');

    if ((modCountRes.count ?? 0) > 0 || (enrCountRes.count ?? 0) > 0) {
      throw new HttpError(
        409,
        'COURSE_NOT_EMPTY',
        'Bu kursun daxilində modullar və ya tələbə təyinatları var. Təhlükəsizlik üçün əvvəlcə boşaldın və ya kursu "Arxivlə" statusuna keçirin.',
      );
    }

    const { error } = await this.admin.from('courses').delete().eq('id', courseId);
    assertNoDbError(error, 'Kurs silinmədi.');
    const c = courseRes.data as { slug: string; title: string };
    await this.writeAudit(audit, 'course.deleted', 'course', courseId, {
      slug: c.slug,
      title: c.title,
    });
  }

  async listCourseModules(courseId: string, accessToken?: string): Promise<ModuleItem[]> {
    const client = this.readClient(accessToken);
    const { data, error } = await client
      .from('modules')
      .select('*')
      .eq('course_id', courseId)
      .order('sort_order', { ascending: true });
    assertNoDbError(error, 'Modullar yüklənmədi.');
    const mods = (data ?? []) as ModuleItem[];
    if (mods.length === 0) return [];

    const { data: lessonRows } = await client
      .from('lessons')
      .select('id, module_id, is_published, status')
      .in(
        'module_id',
        mods.map((m) => m.id),
      )
      .neq('status', 'archived');
    const lesList = (lessonRows ?? []) as Array<{
      id: string;
      module_id: string;
      is_published: boolean;
    }>;

    return mods.map((m) => {
      const mLessons = lesList.filter((l) => l.module_id === m.id);
      return {
        ...m,
        lesson_count: mLessons.length,
        published_lesson_count: mLessons.filter((l) => l.is_published).length,
      };
    });
  }

  async createModule(input: ModuleUpsertInput, audit: AuditContext): Promise<ModuleItem> {
    const now = new Date().toISOString();
    const { data, error } = await this.admin
      .from('modules')
      .insert({
        ...input,
        archived_at: input.status === 'archived' ? now : null,
        created_by: audit.actorId,
        updated_by: audit.actorId,
      })
      .select('*')
      .single();
    assertNoDbError(error, 'Modul yaradılmadı.');
    const mod = data as ModuleItem;
    await this.writeAudit(audit, 'module.created', 'module', mod.id, {
      course_id: mod.course_id,
      is_public: mod.is_public,
    });
    return mod;
  }

  async updateModule(
    moduleId: string,
    input: Partial<ModuleUpsertInput>,
    audit: AuditContext,
  ): Promise<ModuleItem> {
    const now = new Date().toISOString();
    const { data, error } = await this.admin
      .from('modules')
      .update({
        ...input,
        ...(input.status === 'archived'
          ? { archived_at: now }
          : input.status
            ? { archived_at: null }
            : {}),
        updated_by: audit.actorId,
      })
      .eq('id', moduleId)
      .select('*')
      .single();
    assertNoDbError(error, 'Modul yenilənmədi.');
    await this.writeAudit(
      audit,
      input.is_public !== undefined ? 'module.visibility_changed' : 'module.updated',
      'module',
      moduleId,
      { is_public: input.is_public, status: input.status },
    );
    return data as ModuleItem;
  }

  async deleteModule(moduleId: string, audit: AuditContext): Promise<void> {
    const [modRes, lesCountRes] = await Promise.all([
      this.admin.from('modules').select('id, title, course_id').eq('id', moduleId).maybeSingle(),
      this.admin.from('lessons').select('id', { count: 'exact', head: true }).eq('module_id', moduleId),
    ]);
    assertNoDbError(modRes.error, 'Modul yoxlanmadı.');
    if (!modRes.data) throw new HttpError(404, 'MODULE_NOT_FOUND', 'Modul tapılmadı.');
    assertNoDbError(lesCountRes.error, 'Modul dərsləri yoxlanmadı.');

    if ((lesCountRes.count ?? 0) > 0) {
      throw new HttpError(
        409,
        'MODULE_NOT_EMPTY',
        'Bu modulun daxilində dərslər var. Əvvəlcə dərsləri silin və ya başqa modula köçürün, yaxud modulu arxivləyin.',
      );
    }

    const { error } = await this.admin.from('modules').delete().eq('id', moduleId);
    assertNoDbError(error, 'Modul silinmədi.');
    const m = modRes.data as { title: string; course_id: string };
    await this.writeAudit(audit, 'module.deleted', 'module', moduleId, {
      title: m.title,
      course_id: m.course_id,
    });
  }

  async reorderCourseModules(
    courseId: string,
    orderedIds: string[],
    audit: AuditContext,
  ): Promise<ModuleItem[]> {
    const { data: existing, error: readErr } = await this.admin
      .from('modules')
      .select('*')
      .eq('course_id', courseId)
      .order('sort_order', { ascending: true });
    assertNoDbError(readErr, 'Modullar oxunmadı.');
    const mods = (existing ?? []) as ModuleItem[];
    const modSet = new Set(mods.map((m) => m.id));
    const validOrder = orderedIds.filter((id) => modSet.has(id));
    for (const m of mods) {
      if (!validOrder.includes(m.id)) validOrder.push(m.id);
    }

    // Two-pass update prevents uq_modules_active_sort_order collisions
    for (let i = 0; i < validOrder.length; i++) {
      const { error } = await this.admin
        .from('modules')
        .update({ sort_order: 10000 + i, updated_by: audit.actorId })
        .eq('id', validOrder[i]!);
      assertNoDbError(error, 'Modul sırası yenilənmədi.');
    }
    for (let i = 0; i < validOrder.length; i++) {
      const { error } = await this.admin
        .from('modules')
        .update({ sort_order: i + 1, updated_by: audit.actorId })
        .eq('id', validOrder[i]!);
      assertNoDbError(error, 'Modul sırası saxlanmadı.');
    }

    await this.writeAudit(audit, 'module.reordered', 'course', courseId, {
      count: validOrder.length,
    });
    return this.listCourseModules(courseId);
  }

  async listModuleLessons(moduleId: string, accessToken?: string): Promise<LessonItem[]> {
    const client = this.readClient(accessToken);
    const { data, error } = await client
      .from('lessons')
      .select('*')
      .eq('module_id', moduleId)
      .order('sort_order', { ascending: true });
    assertNoDbError(error, 'Dərslər yüklənmədi.');
    return (data ?? []) as LessonItem[];
  }

  async createLesson(input: LessonUpsertInput, audit: AuditContext): Promise<LessonItem> {
    const now = new Date().toISOString();
    const { data, error } = await this.admin
      .from('lessons')
      .insert({
        ...input,
        published_at: input.status === 'published' ? now : null,
        archived_at: input.status === 'archived' ? now : null,
        created_by: audit.actorId,
        updated_by: audit.actorId,
      })
      .select('*')
      .single();
    assertNoDbError(error, 'Dərs yaradılmadı.');
    const lesson = data as LessonItem;
    await this.writeAudit(audit, 'lesson.created', 'lesson', lesson.id, {
      module_id: lesson.module_id,
    });
    return lesson;
  }

  async updateLesson(
    lessonId: string,
    input: Partial<LessonUpsertInput>,
    audit: AuditContext,
  ): Promise<LessonItem> {
    const now = new Date().toISOString();
    let patchSortOrder = input.sort_order;

    // When moving lesson to a DIFFERENT module without explicit sort_order, place it at the end of target module
    if (input.module_id && patchSortOrder === undefined) {
      const { data: currentLesson } = await this.admin
        .from('lessons')
        .select('module_id')
        .eq('id', lessonId)
        .maybeSingle();
      const currentModuleId = (currentLesson as { module_id?: string } | null)?.module_id;
      if (currentModuleId && currentModuleId !== input.module_id) {
        const { data: targetLessons } = await this.admin
          .from('lessons')
          .select('sort_order')
          .eq('module_id', input.module_id)
          .order('sort_order', { ascending: false })
          .limit(1);
        const maxOrder =
          ((targetLessons ?? [])[0] as { sort_order?: number } | undefined)?.sort_order ?? 0;
        patchSortOrder = maxOrder + 1;
      }
    }

    const { data, error } = await this.admin
      .from('lessons')
      .update({
        ...input,
        ...(patchSortOrder !== undefined ? { sort_order: patchSortOrder } : {}),
        ...(input.status === 'archived'
          ? { archived_at: now }
          : input.status
            ? { archived_at: null }
            : {}),
        ...(input.status === 'published' ? { published_at: now } : {}),
        updated_by: audit.actorId,
      })
      .eq('id', lessonId)
      .select('*')
      .single();
    assertNoDbError(error, 'Dərs yenilənmədi.');
    const action =
      input.status === 'published'
        ? 'lesson.published'
        : input.status === 'draft'
          ? 'lesson.unpublished'
          : 'lesson.updated';
    await this.writeAudit(audit, action, 'lesson', lessonId, {
      status: input.status,
      module_id: input.module_id,
    });
    return data as LessonItem;
  }

  async deleteLesson(lessonId: string, audit: AuditContext): Promise<void> {
    const [lesRes, progCountRes] = await Promise.all([
      this.admin.from('lessons').select('id, title, module_id').eq('id', lessonId).maybeSingle(),
      this.admin
        .from('lesson_progress')
        .select('id', { count: 'exact', head: true })
        .eq('lesson_id', lessonId),
    ]);
    assertNoDbError(lesRes.error, 'Dərs yoxlanmadı.');
    if (!lesRes.data) throw new HttpError(404, 'LESSON_NOT_FOUND', 'Dərs tapılmadı.');
    assertNoDbError(progCountRes.error, 'Dərs irəliləyişi yoxlanmadı.');

    if ((progCountRes.count ?? 0) > 0) {
      throw new HttpError(
        409,
        'LESSON_HAS_PROGRESS',
        'Bu dərs üzrə tələbə irəliləyiş tarixçəsi var. Məlumat itkisinin qarşısını almaq üçün dərsi "Qaralama" və ya "Arxivlə" statusuna keçirin.',
      );
    }

    // Delete blocks first so ON DELETE RESTRICT on exercise_id/quiz_id never blocks cascade
    const { error: blkErr } = await this.admin
      .from('lesson_content_blocks')
      .delete()
      .eq('lesson_id', lessonId);
    assertNoDbError(blkErr, 'Dərs blokları silinmədi.');

    const { error } = await this.admin.from('lessons').delete().eq('id', lessonId);
    assertNoDbError(error, 'Dərs silinmədi.');
    const l = lesRes.data as { title: string; module_id: string };
    await this.writeAudit(audit, 'lesson.deleted', 'lesson', lessonId, {
      title: l.title,
      module_id: l.module_id,
    });
  }

  async reorderModuleLessons(
    moduleId: string,
    orderedIds: string[],
    audit: AuditContext,
  ): Promise<LessonItem[]> {
    const { data: existing, error: readErr } = await this.admin
      .from('lessons')
      .select('*')
      .eq('module_id', moduleId)
      .order('sort_order', { ascending: true });
    assertNoDbError(readErr, 'Dərslər oxunmadı.');
    const lessons = (existing ?? []) as LessonItem[];
    const lesSet = new Set(lessons.map((l) => l.id));
    const validOrder = orderedIds.filter((id) => lesSet.has(id));
    for (const l of lessons) {
      if (!validOrder.includes(l.id)) validOrder.push(l.id);
    }

    for (let i = 0; i < validOrder.length; i++) {
      const { error } = await this.admin
        .from('lessons')
        .update({ sort_order: 10000 + i, updated_by: audit.actorId })
        .eq('id', validOrder[i]!);
      assertNoDbError(error, 'Dərs sırası yenilənmədi.');
    }
    for (let i = 0; i < validOrder.length; i++) {
      const { error } = await this.admin
        .from('lessons')
        .update({ sort_order: i + 1, updated_by: audit.actorId })
        .eq('id', validOrder[i]!);
      assertNoDbError(error, 'Dərs sırası saxlanmadı.');
    }

    await this.writeAudit(audit, 'lesson.reordered', 'module', moduleId, {
      count: validOrder.length,
    });
    return this.listModuleLessons(moduleId);
  }

  async listLessonBlocksAdmin(
    lessonId: string,
    accessToken?: string,
  ): Promise<AdminLessonEditorPayload> {
    const client = this.readClient(accessToken);

    const [lessonRes, blocksRes, exercisesRes, allCoursesRes, allModulesRes] = await Promise.all([
      client.from('lessons').select('*').eq('id', lessonId).maybeSingle(),
      client
        .from('lesson_content_blocks')
        .select('*')
        .eq('lesson_id', lessonId)
        .order('sort_order', { ascending: true }),
      client
        .from('exercises')
        .select('*, exercise_test_cases(*), exercise_solutions(solution_code)')
        .eq('lesson_id', lessonId)
        .order('sort_order', { ascending: true }),
      client
        .from('courses')
        .select('*')
        .neq('status', 'archived')
        .order('sort_order', { ascending: true }),
      client
        .from('modules')
        .select('*')
        .neq('status', 'archived')
        .order('sort_order', { ascending: true }),
    ]);

    assertNoDbError(lessonRes.error, 'Dərs tapılmadı.');
    if (!lessonRes.data) throw new HttpError(404, 'LESSON_NOT_FOUND', 'Dərs tapılmadı.');
    assertNoDbError(blocksRes.error, 'Dərs blokları yüklənmədi.');
    assertNoDbError(exercisesRes.error, 'Məşqlər yüklənmədi.');

    const lesson = lessonRes.data as LessonItem;
    const courses = (allCoursesRes.data ?? []) as Course[];
    const modules = (allModulesRes.data ?? []) as ModuleItem[];
    const parentModule = modules.find((m) => m.id === lesson.module_id);
    const parentCourse = parentModule ? courses.find((c) => c.id === parentModule.course_id) : undefined;

    const allCoursesHierarchy: AdminCourseHierarchyOption[] = courses.map((c) => ({
      id: c.id,
      title: c.title,
      slug: c.slug,
      programming_language: c.programming_language,
      modules: modules
        .filter((m) => m.course_id === c.id)
        .map((m) => ({
          id: m.id,
          title: m.title,
          slug: m.slug,
          sort_order: m.sort_order,
          is_public: m.is_public,
        })),
    }));

    // Quizzes: try service_role first so `explanation` and `is_correct` are loaded;
    // gracefully fall back to column-restricted `authenticated` read if Migration 0009 is not yet executed.
    let quizzes: AdminQuiz[] = [];
    const adminQuizRes = await this.admin
      .from('quizzes')
      .select('*, quiz_questions(*, quiz_question_options(*))')
      .eq('lesson_id', lessonId)
      .order('created_at', { ascending: true });

    assertNoDbError(adminQuizRes.error, 'Quizlər yüklənmədi.');
    quizzes = ((adminQuizRes.data ?? []) as unknown as Array<
      AdminQuiz & {
        quiz_questions?: Array<
          AdminQuiz['questions'][number] & {
            quiz_question_options?: AdminQuiz['questions'][number]['options'];
          }
        >;
      }
    >).map(({ quiz_questions, ...cleanQz }) => ({
      ...cleanQz,
      questions: [...(quiz_questions ?? [])]
        .sort((a, b) => a.sort_order - b.sort_order)
        .map(({ quiz_question_options, ...cleanQ }) => ({
          ...cleanQ,
          options: [...(quiz_question_options ?? [])].sort((a, b) => a.sort_order - b.sort_order),
        })),
    }));

    const exercises = ((exercisesRes.data ?? []) as unknown as Array<
      PublicExercise & {
        status?: LessonItem['status'];
        exercise_test_cases?: ExerciseTestCase[];
        exercise_solutions?: { solution_code?: string } | Array<{ solution_code?: string }> | null;
      }
    >).map(({ exercise_test_cases, exercise_solutions, ...cleanEx }) => ({
      ...cleanEx,
      test_cases: [...(exercise_test_cases ?? [])].sort((a, b) => a.sort_order - b.sort_order),
      solution_code: unwrap(exercise_solutions)?.solution_code,
    }));

    const exPreviewMap = new Map<string, PublicExercise>();
    for (const ex of exercises) {
      const { solution_code: _omit, ...pubEx } = ex;
      void _omit;
      exPreviewMap.set(ex.id, pubEx);
    }
    const qzPreviewMap = new Map<string, PublicQuiz>();
    for (const qz of quizzes) {
      qzPreviewMap.set(qz.id, {
        id: qz.id,
        lesson_id: qz.lesson_id,
        locale: qz.locale,
        title: qz.title,
        description: qz.description,
        passing_score_percent: qz.passing_score_percent,
        max_attempts: qz.max_attempts,
        questions: qz.questions.map((q) => ({
          id: q.id,
          quiz_id: q.quiz_id,
          question_type: q.question_type,
          prompt: q.prompt,
          code_snippet: q.code_snippet,
          code_language: q.code_language,
          points: q.points,
          sort_order: q.sort_order,
          options: q.options.map((o) => ({
            id: o.id,
            question_id: o.question_id,
            option_text: o.option_text,
            sort_order: o.sort_order,
          })),
        })),
      });
    }

    const blocks = ((blocksRes.data ?? []) as LessonContentBlock[]).map((b) => ({
      ...b,
      exercise: b.exercise_id ? exPreviewMap.get(b.exercise_id) : undefined,
      quiz: b.quiz_id ? qzPreviewMap.get(b.quiz_id) : undefined,
    }));

    return {
      lesson,
      module: parentModule,
      course: parentCourse,
      all_courses: allCoursesHierarchy,
      blocks,
      exercises,
      quizzes,
    };
  }

  async createContentBlock(
    input: ContentBlockUpsertInput,
    audit: AuditContext,
  ): Promise<LessonContentBlock> {
    const { data, error } = await this.admin
      .from('lesson_content_blocks')
      .insert(input)
      .select('*')
      .single();
    assertNoDbError(error, 'Kontent bloku yaradılmadı.');
    const block = data as LessonContentBlock;
    await this.writeAudit(audit, 'lesson_block.created', 'lesson_content_block', block.id, {
      lesson_id: block.lesson_id,
      block_type: block.block_type,
    });
    return block;
  }

  async updateContentBlock(
    blockId: string,
    input: Partial<ContentBlockUpsertInput>,
    audit: AuditContext,
  ): Promise<LessonContentBlock> {
    const { data, error } = await this.admin
      .from('lesson_content_blocks')
      .update(input)
      .eq('id', blockId)
      .select('*')
      .single();
    assertNoDbError(error, 'Kontent bloku yenilənmədi.');
    await this.writeAudit(audit, 'lesson_block.updated', 'lesson_content_block', blockId, {});
    return data as LessonContentBlock;
  }

  async deleteContentBlock(blockId: string, audit: AuditContext): Promise<void> {
    const { data, error } = await this.admin
      .from('lesson_content_blocks')
      .delete()
      .eq('id', blockId)
      .select('id');
    assertNoDbError(error, 'Kontent bloku silinmədi.');
    if (!data || data.length === 0) {
      throw new HttpError(404, 'BLOCK_NOT_FOUND', 'Kontent bloku tapılmadı.');
    }
    await this.writeAudit(audit, 'lesson_block.deleted', 'lesson_content_block', blockId, {});
  }

  async reorderLessonBlocks(
    lessonId: string,
    orderedIds: string[],
    audit: AuditContext,
  ): Promise<LessonContentBlock[]> {
    const { data: existing, error: readErr } = await this.admin
      .from('lesson_content_blocks')
      .select('*')
      .eq('lesson_id', lessonId)
      .order('sort_order', { ascending: true });
    assertNoDbError(readErr, 'Dərs blokları oxunmadı.');
    const blocks = (existing ?? []) as LessonContentBlock[];
    const blockSet = new Set(blocks.map((b) => b.id));
    const validOrder = orderedIds.filter((id) => blockSet.has(id));
    for (const b of blocks) {
      if (!validOrder.includes(b.id)) validOrder.push(b.id);
    }

    for (let i = 0; i < validOrder.length; i++) {
      const { error } = await this.admin
        .from('lesson_content_blocks')
        .update({ sort_order: 10000 + i })
        .eq('id', validOrder[i]!);
      assertNoDbError(error, 'Blok sırası yenilənmədi.');
    }
    for (let i = 0; i < validOrder.length; i++) {
      const { error } = await this.admin
        .from('lesson_content_blocks')
        .update({ sort_order: i + 1 })
        .eq('id', validOrder[i]!);
      assertNoDbError(error, 'Blok sırası saxlanmadı.');
    }

    await this.writeAudit(audit, 'lesson_block.reordered', 'lesson', lessonId, {
      count: validOrder.length,
    });
    const { data: finalRows, error: finalErr } = await this.admin
      .from('lesson_content_blocks')
      .select('*')
      .eq('lesson_id', lessonId)
      .order('sort_order', { ascending: true });
    assertNoDbError(finalErr, 'Bloklar oxunmadı.');
    return (finalRows ?? []) as LessonContentBlock[];
  }

  async createExercise(input: ExerciseUpsertInput, audit: AuditContext): Promise<PublicExercise> {
    const { test_cases, solution_code, ...exPayload } = input;
    const { data: exRow, error } = await this.admin
      .from('exercises')
      .insert(exPayload)
      .select('*')
      .single();
    assertNoDbError(error, 'Məşq yaradılmadı.');
    const ex = exRow as Omit<PublicExercise, 'test_cases'>;

    if (solution_code !== undefined) {
      const { error: solErr } = await this.admin.from('exercise_solutions').upsert({
        exercise_id: ex.id,
        solution_code,
        updated_by: audit.actorId,
      });
      assertNoDbError(solErr, 'Məşq nümunə həlli saxlanmadı.');
    }

    let insertedCases: ExerciseTestCase[] = [];
    if (test_cases.length > 0) {
      const { data: tcData, error: tcErr } = await this.admin
        .from('exercise_test_cases')
        .insert(
          test_cases.map((tc, i) => ({
            ...tc,
            exercise_id: ex.id,
            sort_order: tc.sort_order || i + 1,
          })),
        )
        .select('*');
      assertNoDbError(tcErr, 'Məşq test halları əlavə olunmadı.');
      insertedCases = (tcData ?? []) as ExerciseTestCase[];
    }

    await this.writeAudit(audit, 'exercise.created', 'exercise', ex.id, {
      lesson_id: ex.lesson_id,
    });
    return { ...ex, test_cases: insertedCases };
  }

  async updateExercise(
    exerciseId: string,
    input: ExercisePatchInput,
    audit: AuditContext,
  ): Promise<PublicExercise & { solution_code?: string }> {
    const { test_cases, solution_code, ...exPatch } = input;

    let exData: Omit<PublicExercise, 'test_cases'> | null = null;
    if (Object.keys(exPatch).length > 0) {
      const { data, error } = await this.admin
        .from('exercises')
        .update(exPatch)
        .eq('id', exerciseId)
        .select('*')
        .single();
      assertNoDbError(error, 'Məşq yenilənmədi.');
      exData = data as Omit<PublicExercise, 'test_cases'>;
    } else {
      const { data, error } = await this.admin
        .from('exercises')
        .select('*')
        .eq('id', exerciseId)
        .maybeSingle();
      assertNoDbError(error, 'Məşq tapılmadı.');
      if (!data) throw new HttpError(404, 'EXERCISE_NOT_FOUND', 'Məşq tapılmadı.');
      exData = data as Omit<PublicExercise, 'test_cases'>;
    }

    if (solution_code !== undefined) {
      const { error: solErr } = await this.admin.from('exercise_solutions').upsert({
        exercise_id: exerciseId,
        solution_code,
        updated_by: audit.actorId,
      });
      assertNoDbError(solErr, 'Məşq nümunə həlli yenilənmədi.');
    }

    let finalCases: ExerciseTestCase[] = [];
    if (test_cases !== undefined) {
      const { error: delErr } = await this.admin
        .from('exercise_test_cases')
        .delete()
        .eq('exercise_id', exerciseId);
      assertNoDbError(delErr, 'Köhnə test halları yenilənmədi.');

      if (test_cases.length > 0) {
        const { data: tcData, error: tcErr } = await this.admin
          .from('exercise_test_cases')
          .insert(
            test_cases.map((tc, i) => ({
              ...tc,
              exercise_id: exerciseId,
              sort_order: tc.sort_order || i + 1,
            })),
          )
          .select('*');
        assertNoDbError(tcErr, 'Yeni test halları əlavə olunmadı.');
        finalCases = (tcData ?? []) as ExerciseTestCase[];
      }
    } else {
      const { data: tcData } = await this.admin
        .from('exercise_test_cases')
        .select('*')
        .eq('exercise_id', exerciseId)
        .order('sort_order', { ascending: true });
      finalCases = (tcData ?? []) as ExerciseTestCase[];
    }

    await this.writeAudit(audit, 'exercise.updated', 'exercise', exerciseId, {
      lesson_id: exData.lesson_id,
    });
    return { ...exData, test_cases: finalCases, solution_code };
  }

  async deleteExercise(exerciseId: string, audit: AuditContext): Promise<void> {
    const [existingRes, attemptCountRes] = await Promise.all([
      this.admin.from('exercises').select('id, title, lesson_id').eq('id', exerciseId).maybeSingle(),
      this.admin
        .from('exercise_attempts')
        .select('id', { count: 'exact', head: true })
        .eq('exercise_id', exerciseId),
    ]);
    assertNoDbError(existingRes.error, 'Məşq yoxlanmadı.');
    if (!existingRes.data) throw new HttpError(404, 'EXERCISE_NOT_FOUND', 'Məşq tapılmadı.');
    assertNoDbError(attemptCountRes.error, 'Məşq cəhdləri yoxlanmadı.');
    if ((attemptCountRes.count ?? 0) > 0) {
      throw new HttpError(
        409,
        'EXERCISE_HAS_ATTEMPTS',
        'Bu məşq üzrə tələbə cəhd tarixçəsi var. Məlumat itkisinin qarşısını almaq üçün məşqi silmək əvəzinə yeniləyin və ya dərsi qaralamaya keçirin.',
      );
    }
    const existing = existingRes.data;

    // Remove referencing content blocks first (ON DELETE RESTRICT)
    const { error: blkErr } = await this.admin
      .from('lesson_content_blocks')
      .delete()
      .eq('exercise_id', exerciseId);
    assertNoDbError(blkErr, 'Məşq bloku silinmədi.');

    const { error } = await this.admin.from('exercises').delete().eq('id', exerciseId);
    assertNoDbError(error, 'Məşq silinmədi.');
    const ex = existing as { title: string; lesson_id: string };
    await this.writeAudit(audit, 'exercise.deleted', 'exercise', exerciseId, {
      title: ex.title,
      lesson_id: ex.lesson_id,
    });
  }

  async createQuiz(input: QuizUpsertInput, audit: AuditContext): Promise<AdminQuiz> {
    const { questions, ...quizPayload } = input;
    const { data: qzRow, error } = await this.admin
      .from('quizzes')
      .insert(quizPayload)
      .select('*')
      .single();
    assertNoDbError(error, 'Quiz yaradılmadı.');
    const qz = qzRow as Omit<AdminQuiz, 'questions'>;

    const createdQuestions = await this.insertQuizQuestions(qz.id, questions);
    await this.writeAudit(audit, 'quiz.created', 'quiz', qz.id, { lesson_id: qz.lesson_id });
    return { ...qz, questions: createdQuestions };
  }

  private async insertQuizQuestions(
    quizId: string,
    questions: QuizUpsertInput['questions'],
  ): Promise<AdminQuiz['questions']> {
    const createdQuestions: AdminQuiz['questions'] = [];
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i]!;
      const { options, ...qPayload } = q;
      const { data: qRow, error: qErr } = await this.admin
        .from('quiz_questions')
        .insert({ ...qPayload, quiz_id: quizId, sort_order: q.sort_order || i + 1 })
        .select('*')
        .single();
      assertNoDbError(qErr, 'Quiz sualı əlavə olunmadı.');
      const createdQ = qRow as Omit<AdminQuiz['questions'][number], 'options'>;

      const { data: optRows, error: oErr } = await this.admin
        .from('quiz_question_options')
        .insert(
          options.map((o, oi) => ({
            ...o,
            question_id: createdQ.id,
            sort_order: o.sort_order || oi + 1,
          })),
        )
        .select('*');
      assertNoDbError(oErr, 'Quiz variantları əlavə olunmadı.');
      createdQuestions.push({
        ...createdQ,
        options: (optRows ?? []) as AdminQuiz['questions'][number]['options'],
      });
    }
    return createdQuestions;
  }

  async updateQuiz(
    quizId: string,
    input: QuizPatchInput,
    audit: AuditContext,
  ): Promise<AdminQuiz> {
    const { questions, ...qzPatch } = input;
    let qzRow: Omit<AdminQuiz, 'questions'> | null = null;
    if (Object.keys(qzPatch).length > 0) {
      const { data, error } = await this.admin
        .from('quizzes')
        .update(qzPatch)
        .eq('id', quizId)
        .select('*')
        .single();
      assertNoDbError(error, 'Quiz yenilənmədi.');
      qzRow = data as Omit<AdminQuiz, 'questions'>;
    } else {
      const { data, error } = await this.admin
        .from('quizzes')
        .select('*')
        .eq('id', quizId)
        .maybeSingle();
      assertNoDbError(error, 'Quiz tapılmadı.');
      if (!data) throw new HttpError(404, 'QUIZ_NOT_FOUND', 'Quiz tapılmadı.');
      qzRow = data as Omit<AdminQuiz, 'questions'>;
    }

    let finalQuestions: AdminQuiz['questions'] = [];
    if (questions !== undefined) {
      const { count: attemptCount } = await this.admin
        .from('quiz_attempts')
        .select('id', { count: 'exact', head: true })
        .eq('quiz_id', quizId);

      if ((attemptCount ?? 0) > 0) {
        throw new HttpError(
          409,
          'QUIZ_HAS_ATTEMPTS',
          'Bu quiz üzrə tələbə cavab tarixçəsi var. Sual strukturunu sıfırlamaq əvəzinə yeni quiz yaradın.',
        );
      }

      const { error: delErr } = await this.admin
        .from('quiz_questions')
        .delete()
        .eq('quiz_id', quizId);
      assertNoDbError(delErr, 'Köhnə quiz sualları yenilənmədi.');
      finalQuestions = await this.insertQuizQuestions(quizId, questions);
    } else {
      const { data: qData } = await this.admin
        .from('quiz_questions')
        .select('*, quiz_question_options(*)')
        .eq('quiz_id', quizId)
        .order('sort_order', { ascending: true });
      finalQuestions = ((qData ?? []) as unknown as Array<
        AdminQuiz['questions'][number] & {
          quiz_question_options?: AdminQuiz['questions'][number]['options'];
        }
      >).map(({ quiz_question_options, ...cleanQ }) => ({
        ...cleanQ,
        options: [...(quiz_question_options ?? [])].sort((a, b) => a.sort_order - b.sort_order),
      }));
    }

    await this.writeAudit(audit, 'quiz.updated', 'quiz', quizId, {
      lesson_id: qzRow.lesson_id,
    });
    return { ...qzRow, questions: finalQuestions };
  }

  async deleteQuiz(quizId: string, audit: AuditContext): Promise<void> {
    const [existingRes, attemptCountRes] = await Promise.all([
      this.admin.from('quizzes').select('id, title, lesson_id').eq('id', quizId).maybeSingle(),
      this.admin
        .from('quiz_attempts')
        .select('id', { count: 'exact', head: true })
        .eq('quiz_id', quizId),
    ]);
    assertNoDbError(existingRes.error, 'Quiz yoxlanmadı.');
    if (!existingRes.data) throw new HttpError(404, 'QUIZ_NOT_FOUND', 'Quiz tapılmadı.');
    assertNoDbError(attemptCountRes.error, 'Quiz cəhdləri yoxlanmadı.');
    if ((attemptCountRes.count ?? 0) > 0) {
      throw new HttpError(
        409,
        'QUIZ_HAS_ATTEMPTS',
        'Bu quiz üzrə tələbə nəticələri var. Tarixçəni qorumaq üçün quizi silmək əvəzinə qaralama/arxiv statusuna keçirin.',
      );
    }
    const existing = existingRes.data;

    const { error: blkErr } = await this.admin
      .from('lesson_content_blocks')
      .delete()
      .eq('quiz_id', quizId);
    assertNoDbError(blkErr, 'Quiz bloku silinmədi.');

    const { error } = await this.admin.from('quizzes').delete().eq('id', quizId);
    assertNoDbError(error, 'Quiz silinmədi.');
    const qz = existing as { title: string; lesson_id: string };
    await this.writeAudit(audit, 'quiz.deleted', 'quiz', quizId, {
      title: qz.title,
      lesson_id: qz.lesson_id,
    });
  }

  async uploadMediaAsset(
    input: MediaUploadInput,
    audit: AuditContext,
  ): Promise<{ bucket: string; path: string; url: string }> {
    const cleanBase64 = input.data_base64.replace(/^data:[^;]+;base64,/, '').trim();
    if (!/^[A-Za-z0-9+/]+={0,2}$/.test(cleanBase64)) {
      throw new HttpError(400, 'INVALID_IMAGE_DATA', 'Şəkil məlumatının Base64 formatı düzgün deyil.');
    }
    const buffer = Buffer.from(cleanBase64, 'base64');
    if (buffer.byteLength < 12 || buffer.byteLength > 3 * 1024 * 1024) {
      throw new HttpError(400, 'FILE_TOO_LARGE', 'Şəkil həcmi maksimum 3 MB ola bilər.');
    }

    // Verify image magic bytes against declared MIME type to prevent polyglot/HTML uploads
    const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    const isPng =
      buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
    const isWebp =
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP';
    const isAvif =
      buffer.subarray(4, 8).toString('ascii') === 'ftyp' &&
      ['avif', 'avis', 'mif1'].includes(buffer.subarray(8, 12).toString('ascii'));
    const validMagic =
      (input.mime_type === 'image/jpeg' && isJpeg) ||
      (input.mime_type === 'image/png' && isPng) ||
      (input.mime_type === 'image/webp' && isWebp) ||
      (input.mime_type === 'image/avif' && isAvif);
    if (!validMagic) {
      throw new HttpError(
        400,
        'MIME_MISMATCH',
        'Faylın həqiqi formatı seçilmiş şəkil formatına uyğun gəlmir.',
      );
    }

    const extMap: Record<MediaUploadInput['mime_type'], string> = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/webp': 'webp',
      'image/avif': 'avif',
    };
    const ext = extMap[input.mime_type];
    const base = input.filename
      .replace(/\.[a-zA-Z0-9]+$/, '')
      .replace(/[^a-zA-Z0-9_-]+/g, '-')
      .slice(0, 50);
    const objectPath = `cms/${Date.now()}-${crypto.randomBytes(4).toString('hex')}-${base || 'asset'}.${ext}`;

    const { error } = await this.admin.storage.from(input.bucket).upload(objectPath, buffer, {
      contentType: input.mime_type,
      upsert: false,
    });
    if (error) {
      console.error('[Kodera Storage Upload Error]', error.message);
      throw new HttpError(
        500,
        'STORAGE_UPLOAD_FAILED',
        'Fayl Supabase Storage-a yüklənə bilmədi. Storage bucket tənzimləmələrini yoxlayın.',
      );
    }

    let url = `/${input.bucket}/${objectPath}`;
    if (input.bucket === 'public-media') {
      const { data } = this.admin.storage.from('public-media').getPublicUrl(objectPath);
      url = data.publicUrl;
    } else {
      const { data } = await this.admin.storage
        .from('lesson-media')
        .createSignedUrl(objectPath, 60 * 60 * 24 * 7);
      if (data?.signedUrl) url = data.signedUrl;
    }

    await this.writeAudit(audit, 'media.uploaded', 'storage_object', null, {
      bucket: input.bucket,
      path: objectPath,
      bytes: buffer.byteLength,
    });

    return { bucket: input.bucket, path: objectPath, url };
  }

  async getAdminSettings(accessToken?: string): Promise<AdminPlatformSettings> {
    const client = this.readClient(accessToken);
    const { data, error } = await client
      .from('platform_settings')
      .select('*')
      .eq('id', true)
      .single();
    assertNoDbError(error, 'Tənzimləmələr oxunmadı.');
    const { id: _omitId, ...row } = data as PublicPlatformSettings & {
      id: boolean;
      admin_login_email?: string;
      email_sender_name?: string;
      website_domain?: string | null;
      updated_by: string | null;
      updated_at: string;
    };
    void _omitId;
    const enabled = row.whatsapp_button_enabled && Boolean(row.whatsapp_phone);
    const hasCustomSmtp =
      Boolean(
        process.env.SMTP_HOST?.trim() &&
          process.env.SMTP_USER?.trim() &&
          process.env.SMTP_PASS?.trim(),
      ) ||
      Boolean(process.env.RESEND_API_KEY?.trim()) ||
      Boolean(process.env.POSTMARK_SERVER_TOKEN?.trim());

    return {
      ...row,
      admin_login_email:
        row.admin_login_email ?? process.env.ADMIN_LOGIN_EMAIL?.trim() ?? 'koderaaz@gmail.com',
      email_sender_name: row.email_sender_name ?? 'Kodera Academy',
      website_domain: row.website_domain ?? null,
      whatsapp_button_enabled: enabled,
      whatsapp_phone: enabled ? row.whatsapp_phone : null,
      raw_whatsapp_button_enabled: row.whatsapp_button_enabled,
      raw_whatsapp_phone: row.whatsapp_phone,
      email_provider_configured: hasCustomSmtp,
      email_provider_mode: hasCustomSmtp ? 'custom_smtp' : 'supabase_auth_default',
    };
  }

  async updateAdminSettings(
    input: PlatformSettingsUpdateInput,
    audit: AuditContext,
  ): Promise<AdminPlatformSettings> {
    const { error } = await this.admin
      .from('platform_settings')
      .update({ ...input, updated_by: audit.actorId })
      .eq('id', true);
    assertNoDbError(error, 'Tənzimləmələr yenilənmədi.');
    await this.writeAudit(audit, 'settings.updated', 'platform_settings', null, {
      whatsapp_button_enabled: input.whatsapp_button_enabled,
      registration_enabled: input.registration_enabled,
    });
    return this.getAdminSettings();
  }

  async listAuditLogs(
    limitOrFilter: number | AuditLogFilter = 100,
    accessToken?: string,
  ): Promise<AuditLogEntry[]> {
    const filter: AuditLogFilter =
      typeof limitOrFilter === 'number' ? { limit: limitOrFilter } : limitOrFilter;
    const limit = filter.limit ?? 100;

    const client = this.readClient(accessToken);
    const q = client
      .from('audit_logs')
      .select('*, profiles(email)')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (filter.action && filter.action !== 'all') q.eq('action', filter.action);
    if (filter.entityType && filter.entityType !== 'all') q.eq('entity_type', filter.entityType);
    if (filter.fromDate) q.gte('created_at', `${filter.fromDate}T00:00:00.000Z`);
    if (filter.toDate) q.lte('created_at', `${filter.toDate}T23:59:59.999Z`);

    const { data, error } = await q;
    assertNoDbError(error, 'Audit logları yüklənmədi.');

    const actorFilter = filter.actor?.trim().toLowerCase();
    const searchTerm = filter.search?.trim().toLowerCase();

    return ((data ?? []) as unknown as Array<
      AuditLogEntry & { profiles: { email: string } | Array<{ email: string }> | null }
    >)
      .map(({ profiles, ...cleanLog }) => ({
        ...cleanLog,
        actor_email: unwrap(profiles)?.email ?? null,
      }))
      .filter((log) => {
        if (actorFilter && actorFilter !== 'all') {
          const emailMatch = (log.actor_email ?? '').toLowerCase().includes(actorFilter);
          const idMatch = (log.actor_id ?? '').toLowerCase() === actorFilter;
          if (!emailMatch && !idMatch) return false;
        }
        if (searchTerm) {
          return (
            log.action.toLowerCase().includes(searchTerm) ||
            log.entity_type.toLowerCase().includes(searchTerm) ||
            (log.actor_email ?? '').toLowerCase().includes(searchTerm) ||
            JSON.stringify(log.metadata ?? {}).toLowerCase().includes(searchTerm)
          );
        }
        return true;
      });
  }
}

function slugLooksRestrictedInSeed(courseSlug: string, lessonSlug: string): boolean {
  if (courseSlug === 'python-esaslari' && lessonSlug === 'for-dovru-giris') return true;
  if (courseSlug === 'sql-verilenler-bazasi' && lessonSlug === 'select-sorgusu') return true;
  return false;
}
