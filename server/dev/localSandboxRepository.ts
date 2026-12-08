import crypto from 'node:crypto';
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
  LessonContentBlock,
  LessonItem,
  LessonProgressRecord,
  LessonViewPayload,
  ModuleItem,
  Profile,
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
import { buildInitialSeedContent, SEED_IDS, type SeedExercise } from '../content/initialSeed.js';
import { HttpError } from '../lib/http.js';
import {
  gradeSqlExerciseOnServer,
  validateProjectSubmissionOnServer,
} from '../lib/phase2Validator.js';
import type { AuditContext, AuditLogFilter, KoderaRepository } from '../lib/repository.js';
import {
  buildStudentCoursesWithProgress,
  buildStudentProgressOverview,
} from '../lib/studentLearningPlan.js';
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
  OAuthSandboxInput,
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
} from '../lib/types.js';

function hashPassword(password: string, salt?: string): string {
  const s = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, s, 32).toString('hex');
  return `${s}:${derived}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, expected] = storedHash.split(':');
  if (!salt || !expected) return false;
  const actual = crypto.scryptSync(password, salt, 32).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(actual, 'hex'), Buffer.from(expected, 'hex'));
}

function generateReferenceCode(existing: Set<string>): string {
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const year = new Date().getUTCFullYear();
  for (let attempt = 0; attempt < 25; attempt++) {
    const bytes = crypto.randomBytes(6);
    let suffix = '';
    for (let i = 0; i < 6; i++) {
      suffix += alphabet[(bytes[i] ?? 0) % alphabet.length];
    }
    const code = `KDR-${year}-${suffix}`;
    if (!existing.has(code)) return code;
  }
  throw new Error('Could not generate unique reference code');
}

function stripQuizForStudent(quiz: AdminQuiz): PublicQuiz {
  return {
    id: quiz.id,
    lesson_id: quiz.lesson_id,
    locale: quiz.locale,
    title: quiz.title,
    description: quiz.description,
    passing_score_percent: quiz.passing_score_percent,
    max_attempts: quiz.max_attempts,
    questions: quiz.questions
      .slice()
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((q) => ({
        id: q.id,
        quiz_id: q.quiz_id,
        question_type: q.question_type,
        prompt: q.prompt,
        code_snippet: q.code_snippet,
        code_language: q.code_language,
        points: q.points,
        sort_order: q.sort_order,
        options: q.options
          .slice()
          .sort((a, b) => a.sort_order - b.sort_order)
          .map((o) => ({
            id: o.id,
            question_id: o.question_id,
            option_text: o.option_text,
            sort_order: o.sort_order,
          })),
      })),
  };
}

function stripExerciseForStudent(ex: SeedExercise): PublicExercise {
  return {
    id: ex.id,
    lesson_id: ex.lesson_id,
    locale: ex.locale,
    title: ex.title,
    instructions: ex.instructions,
    programming_language: ex.programming_language,
    starter_code: ex.starter_code,
    hints: ex.hints,
    execution_mode: ex.execution_mode,
    time_limit_ms: ex.time_limit_ms,
    max_output_chars: ex.max_output_chars,
    test_cases: ex.test_cases.filter((tc) => !tc.is_hidden),
  };
}

export const SANDBOX_USERS = {
  ADMIN_ID: '90000000-0000-4000-8000-000000000001',
  STUDENT_PY_ID: '90000000-0000-4000-8000-000000000002',
  STUDENT_NONE_ID: '90000000-0000-4000-8000-000000000003',
  PENDING_ID: '90000000-0000-4000-8000-000000000004',
  REJECTED_ID: '90000000-0000-4000-8000-000000000005',
  SUSPENDED_ID: '90000000-0000-4000-8000-000000000006',
} as const;

const EPHEMERAL_SANDBOX_SECRET =
  process.env.KODERA_SANDBOX_EPHEMERAL_SECRET?.trim() ||
  `Kdr_${crypto.randomBytes(12).toString('hex')}!9`;

/**
 * Returns the process-local ephemeral secret used only by automated test fixtures
 * in local sandbox mode (`NODE_ENV !== 'production'`).
 * Never hardcoded or persisted.
 */
export function getEphemeralSandboxPassword(): string {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Ephemeral sandbox password is strictly forbidden in production.');
  }
  return EPHEMERAL_SANDBOX_SECRET;
}

/**
 * Isolated test fixture account IDs (`@kodera.local`).
 * These accounts remain available for isolated local RBAC/auth tests (`loginSandbox`),
 * but are STRICTLY excluded from academy dashboard statistics, student directories,
 * application lists, and enrollment reports so demo data never contaminates real academy views.
 */
export const DEMO_FIXTURE_USER_IDS = new Set<string>([
  SANDBOX_USERS.ADMIN_ID,
  SANDBOX_USERS.STUDENT_PY_ID,
  SANDBOX_USERS.STUDENT_NONE_ID,
  SANDBOX_USERS.PENDING_ID,
  SANDBOX_USERS.REJECTED_ID,
  SANDBOX_USERS.SUSPENDED_ID,
]);

export const DEMO_FIXTURE_ENROLLMENT_IDS = new Set<string>([
  '70000000-0000-4000-8000-000000000001',
  '70000000-0000-4000-8000-000000000002',
]);

interface StoredAuthUser {
  id: string;
  email: string;
  passwordHash: string;
}

/**
 * Dev/Test-ONLY in-memory repository implementing the exact business rules,
 * RBAC guards, RLS-equivalent filters, rate limits, and immutable audit logs
 * of the Kodera PostgreSQL schema.
 *
 * SECURITY: Strictly prohibited in NODE_ENV === 'production'.
 */
export class LocalSandboxRepository implements KoderaRepository {
  private authUsers = new Map<string, StoredAuthUser>();
  private sessions = new Map<string, string>(); // token -> userId
  private profiles = new Map<string, Profile>();
  private roles = new Map<string, Set<AppRole>>();
  private applications = new Map<string, Application>();
  private applicationNotes = new Map<string, ApplicationNote[]>();

  private courses = new Map<string, Course>();
  private modules = new Map<string, ModuleItem>();
  private lessons = new Map<string, LessonItem>();
  private blocks = new Map<string, LessonContentBlock>();
  private exercises = new Map<string, SeedExercise>();
  private quizzes = new Map<string, AdminQuiz>();

  private enrollments = new Map<string, Enrollment>();
  private lessonProgress = new Map<string, LessonProgressRecord>();
  private lastProgressEpochMs = 0;
  private exerciseAttempts: ExerciseAttemptSummary[] = [];
  private quizAttempts: QuizAttemptSummary[] = [];
  private codeDrafts = new Map<string, StudentCodeDraft>();
  private sqlExerciseAttempts: SqlExerciseAttemptRecord[] = [];
  private projectProgress = new Map<string, StudentProjectProgressRow>();
  private auditLogs: AuditLogEntry[] = [];
  private rateLimits: Array<{ bucketKey: string; action: string; ts: number }> = [];

  private settings: AdminPlatformSettings;

  constructor() {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('LocalSandboxRepository MUST NEVER be instantiated in production.');
    }

    const now = '2026-11-23T12:00:00.000Z';
    this.settings = {
      academy_name: 'Kodera Academy',
      academy_tagline: 'Proqramlaşdırmanı sadə, aydın və praktik öyrən',
      logo_storage_path: null,
      admin_login_email: 'koderaaz@gmail.com',
      contact_email: 'muhammed.ehmedov94@gmail.com',
      email_sender_name: 'Kodera Academy',
      website_domain: null,
      whatsapp_button_enabled: true,
      whatsapp_phone: '994702045610',
      raw_whatsapp_button_enabled: true,
      raw_whatsapp_phone: '994702045610',
      whatsapp_button_label: 'WhatsApp ilə administratora yaz',
      whatsapp_message_template:
        'Salam! Kodera Academy-də qeydiyyat müraciəti etdim. Ad: {{full_name}}, Email: {{email}}, Müraciət nömrəsi: {{reference_code}}. Müraciətimin nəzərdən keçirilməsini xahiş edirəm.',
      alternative_contact_text: 'Bizimlə əlaqə saxlamaq üçün rəsmi email ünvanımıza yaza bilərsiniz.',
      registration_enabled: true,
      default_public_modules_count: 2,
      email_provider_configured: false,
      email_provider_mode: 'local_sandbox_unconfigured',
      updated_by: SANDBOX_USERS.ADMIN_ID,
      updated_at: now,
    };

    this.seedDefaults();
  }

  private seedDefaults(): void {
    const now = '2026-11-23T12:00:00.000Z';
    const seed = buildInitialSeedContent();
    seed.courses.forEach((c) => this.courses.set(c.id, c));
    seed.modules.forEach((m) => this.modules.set(m.id, m));
    seed.lessons.forEach((l) => this.lessons.set(l.id, l));
    seed.blocks.forEach((b) => this.blocks.set(b.id, b));
    seed.exercises.forEach((e) => this.exercises.set(e.id, e));
    seed.quizzes.forEach((q) => this.quizzes.set(q.id, q));

    // Sandbox test accounts (local dev & automated tests ONLY; ephemeral runtime secret, never hardcoded)
    const ephemeralSecret = getEphemeralSandboxPassword();
    const accounts: Array<{
      id: string;
      email: string;
      password: string;
      full_name: string;
      status: Profile['account_status'];
      roles: AppRole[];
      appStatus?: Application['status'];
      refCode?: string;
      rejectionReason?: string;
    }> = [
      {
        id: SANDBOX_USERS.ADMIN_ID,
        email: 'koderaaz@gmail.com',
        password: ephemeralSecret,
        full_name: 'Kodera Administrator',
        status: 'active',
        roles: ['admin'],
      },
      {
        id: SANDBOX_USERS.STUDENT_PY_ID,
        email: 'student@kodera.local',
        password: ephemeralSecret,
        full_name: 'Aysel Məmmədova',
        status: 'active',
        roles: ['student'],
        appStatus: 'approved',
        refCode: 'KDR-2026-STU001',
      },
      {
        id: SANDBOX_USERS.STUDENT_NONE_ID,
        email: 'approved-nocourse@kodera.local',
        password: ephemeralSecret,
        full_name: 'Rəşad Əliyev',
        status: 'active',
        roles: ['student'],
        appStatus: 'approved',
        refCode: 'KDR-2026-STU002',
      },
      {
        id: SANDBOX_USERS.PENDING_ID,
        email: 'pending@kodera.local',
        password: ephemeralSecret,
        full_name: 'Nigar Həsənova',
        status: 'pending',
        roles: ['student'],
        appStatus: 'pending',
        refCode: 'KDR-2026-PND001',
      },
      {
        id: SANDBOX_USERS.REJECTED_ID,
        email: 'rejected@kodera.local',
        password: ephemeralSecret,
        full_name: 'Elvin Quliyev',
        status: 'rejected',
        roles: ['student'],
        appStatus: 'rejected',
        refCode: 'KDR-2026-REJ001',
        rejectionReason: 'Hal-hazırda qrup yerləri doludur, növbəti qəbulda müraciət edə bilərsiniz.',
      },
      {
        id: SANDBOX_USERS.SUSPENDED_ID,
        email: 'suspended@kodera.local',
        password: ephemeralSecret,
        full_name: 'Tural Kərimov',
        status: 'suspended',
        roles: ['student'],
        appStatus: 'approved',
        refCode: 'KDR-2026-SUS001',
      },
    ];

    for (const acc of accounts) {
      this.authUsers.set(acc.id, {
        id: acc.id,
        email: acc.email,
        passwordHash: hashPassword(acc.password),
      });
      this.profiles.set(acc.id, {
        id: acc.id,
        email: acc.email,
        full_name: acc.full_name,
        phone: '+994501112233',
        learning_goals: 'Python öyrənmək və layihələr hazırlamaq',
        avatar_url: null,
        preferred_locale: 'az',
        account_status: acc.status,
        archived_at: null,
        created_at: now,
        updated_at: now,
      });
      this.roles.set(acc.id, new Set(acc.roles));

      if (acc.appStatus && acc.refCode) {
        const appId = crypto.randomUUID();
        this.applications.set(appId, {
          id: appId,
          user_id: acc.id,
          reference_code: acc.refCode,
          status: acc.appStatus,
          submitted_at: now,
          reviewed_by: acc.appStatus === 'pending' ? null : SANDBOX_USERS.ADMIN_ID,
          reviewed_at: acc.appStatus === 'pending' ? null : now,
          rejection_reason: acc.rejectionReason ?? null,
          created_at: now,
          updated_at: now,
        });
      }
    }

    // Assign Python ONLY to STUDENT_PY_ID and SUSPENDED_ID (STUDENT_NONE_ID intentionally has 0 courses!)
    const enrollPy: Enrollment = {
      id: '70000000-0000-4000-8000-000000000001',
      student_id: SANDBOX_USERS.STUDENT_PY_ID,
      course_id: SEED_IDS.COURSE_PYTHON,
      status: 'active',
      assigned_by: SANDBOX_USERS.ADMIN_ID,
      assigned_at: now,
      revoked_by: null,
      revoked_at: null,
      revoke_reason: null,
      completed_at: null,
    };
    const enrollSuspended: Enrollment = {
      id: '70000000-0000-4000-8000-000000000002',
      student_id: SANDBOX_USERS.SUSPENDED_ID,
      course_id: SEED_IDS.COURSE_PYTHON,
      status: 'active',
      assigned_by: SANDBOX_USERS.ADMIN_ID,
      assigned_at: now,
      revoked_by: null,
      revoked_at: null,
      revoke_reason: null,
      completed_at: null,
    };
    this.enrollments.set(enrollPy.id, enrollPy);
    this.enrollments.set(enrollSuspended.id, enrollSuspended);
  }

  private recordAudit(
    audit: AuditContext,
    action: string,
    entityType: string,
    entityId: string | null,
    metadata: Record<string, unknown> = {},
  ): void {
    const actor = audit.actorId ? this.profiles.get(audit.actorId) : undefined;
    const entry: AuditLogEntry = Object.freeze({
      id: crypto.randomUUID(),
      actor_id: audit.actorId,
      actor_email: actor?.email ?? null,
      actor_role: audit.actorRole,
      action,
      entity_type: entityType,
      entity_id: entityId,
      metadata,
      ip_address: audit.ipAddress,
      user_agent: audit.userAgent,
      created_at: new Date().toISOString(),
    });
    this.auditLogs.unshift(entry);
  }

  private buildSessionUser(userId: string): AuthSessionUser | null {
    const rawProfile = this.profiles.get(userId);
    if (!rawProfile) return null;
    const userRoles = Array.from(this.roles.get(userId) ?? []);
    const isAdmin = userRoles.includes('admin') && rawProfile.account_status === 'active';
    const apps = Array.from(this.applications.values())
      .filter((a) => a.user_id === userId)
      .sort((a, b) => b.submitted_at.localeCompare(a.submitted_at));

    const latestApp = apps[0] ?? null;
    const isApplicationApproved = latestApp?.status === 'approved';

    let profile = rawProfile;
    if (!isAdmin && profile.account_status === 'active' && !isApplicationApproved) {
      profile = {
        ...profile,
        account_status: latestApp?.status === 'rejected' ? 'rejected' : 'pending',
      };
    }

    const isActiveStudent =
      !isAdmin &&
      userRoles.includes('student') &&
      profile.account_status === 'active' &&
      isApplicationApproved;

    return {
      profile,
      roles: userRoles,
      isAdmin,
      isActiveStudent,
      application: latestApp,
      application_history: apps,
    };
  }

  private isEnrolled(viewer: AuthSessionUser | null, courseId: string): boolean {
    if (!viewer || !viewer.isActiveStudent) return false;
    return Array.from(this.enrollments.values()).some(
      (e) =>
        e.student_id === viewer.profile.id &&
        e.course_id === courseId &&
        (e.status === 'active' || e.status === 'completed'),
    );
  }

  private canAccessModule(viewer: AuthSessionUser | null, mod: ModuleItem, course: Course): boolean {
    if (viewer?.isAdmin) return true;
    if (!course.is_published || !mod.is_published) return false;
    return mod.is_public || this.isEnrolled(viewer, course.id);
  }

  private enrichCourseCounts(course: Course): Course {
    const mods = Array.from(this.modules.values())
      .filter((m) => m.course_id === course.id && m.is_published)
      .sort((a, b) => a.sort_order - b.sort_order);
    const modIds = new Set(mods.map((m) => m.id));
    const lessons = Array.from(this.lessons.values())
      .filter((l) => modIds.has(l.module_id) && l.is_published)
      .sort((a, b) => a.sort_order - b.sort_order);
    let firstPublicLessonSlug: string | null = null;
    for (const m of mods) {
      if (!m.is_public) continue;
      const firstLesson = lessons.find((l) => l.module_id === m.id);
      if (firstLesson) {
        firstPublicLessonSlug = firstLesson.slug;
        break;
      }
    }
    return {
      ...course,
      public_module_count: mods.filter((m) => m.is_public).length,
      total_module_count: mods.length,
      total_lesson_count: lessons.length,
      first_public_lesson_slug: firstPublicLessonSlug,
    };
  }

  // --- Rate Limit ---
  async checkRateLimit(
    bucketKey: string,
    action: string,
    windowSeconds: number,
    maxRequests: number,
  ): Promise<boolean> {
    const now = Date.now();
    const cutoff = now - windowSeconds * 1000;
    this.rateLimits = this.rateLimits.filter((r) => r.ts >= cutoff);
    const count = this.rateLimits.filter(
      (r) => r.bucketKey === bucketKey && r.action === action,
    ).length;
    if (count >= maxRequests) return false;
    this.rateLimits.push({ bucketKey, action, ts: now });
    return true;
  }

  // --- Auth ---
  async resolveUserByToken(token: string): Promise<AuthSessionUser | null> {
    const userId = this.sessions.get(token);
    if (!userId) return null;
    return this.buildSessionUser(userId);
  }

  async registerStudent(input: RegisterInput): Promise<{
    access_token?: string;
    requires_email_verification: boolean;
    reference_code: string;
    user?: AuthSessionUser;
  }> {
    if (!this.settings.registration_enabled) {
      throw new HttpError(403, 'REGISTRATION_CLOSED', 'Hazırda yeni qeydiyyat müvəqqəti bağlıdır.');
    }

    const emailLower = input.email.toLowerCase();
    for (const u of this.authUsers.values()) {
      if (u.email === emailLower) {
        throw new HttpError(
          409,
          'EMAIL_EXISTS',
          'Bu email ünvanı ilə artıq qeydiyyat mövcuddur. Giriş səhifəsindən daxil ola bilərsiniz.',
        );
      }
    }

    const now = new Date().toISOString();
    const userId = crypto.randomUUID();
    this.authUsers.set(userId, {
      id: userId,
      email: emailLower,
      passwordHash: hashPassword(input.password),
    });

    // Always force role = 'student' and account_status = 'pending' (never trust client metadata)
    this.profiles.set(userId, {
      id: userId,
      email: emailLower,
      full_name: input.full_name,
      phone: input.phone ?? null,
      learning_goals: input.learning_goals ?? null,
      avatar_url: null,
      preferred_locale: 'az',
      account_status: 'pending',
      archived_at: null,
      created_at: now,
      updated_at: now,
    });
    this.roles.set(userId, new Set(['student']));

    const existingCodes = new Set(Array.from(this.applications.values()).map((a) => a.reference_code));
    const refCode = generateReferenceCode(existingCodes);
    const appId = crypto.randomUUID();
    this.applications.set(appId, {
      id: appId,
      user_id: userId,
      reference_code: refCode,
      status: 'pending',
      submitted_at: now,
      reviewed_by: null,
      reviewed_at: null,
      rejection_reason: null,
      created_at: now,
      updated_at: now,
    });

    const token = `sbx_${crypto.randomBytes(24).toString('hex')}`;
    this.sessions.set(token, userId);
    const user = this.buildSessionUser(userId)!;

    return {
      access_token: token,
      requires_email_verification: false,
      reference_code: refCode,
      user,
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
    if (!this.settings.registration_enabled) {
      throw new HttpError(
        403,
        'REGISTRATION_CLOSED',
        'Hazırda yeni qeydiyyat müraciətlərinin qəbulu müvəqqəti dayandırılıb.',
      );
    }

    const profile = this.profiles.get(userId);
    if (!profile) {
      throw new HttpError(404, 'PROFILE_NOT_FOUND', 'İstifadəçi profili tapılmadı.');
    }
    if (this.roles.get(userId)?.has('admin')) {
      throw new HttpError(403, 'ADMIN_CANNOT_REAPPLY', 'Administrator hesabı müraciət göndərə bilməz.');
    }
    if (profile.account_status === 'active') {
      throw new HttpError(409, 'ALREADY_APPROVED', 'Hesabınız artıq təsdiqlənib.');
    }
    if (profile.account_status === 'suspended' || profile.account_status === 'archived') {
      throw new HttpError(
        403,
        'ACCOUNT_RESTRICTED',
        'Dayandırılmış hesab yenidən müraciət edə bilməz.',
      );
    }

    const existingActive = Array.from(this.applications.values()).find(
      (a) => a.user_id === userId && (a.status === 'pending' || a.status === 'approved'),
    );
    if (existingActive) {
      throw new HttpError(
        409,
        'APPLICATION_ALREADY_ACTIVE',
        'Hazırda gözləmədə olan və ya təsdiqlənmiş müraciətiniz mövcuddur.',
      );
    }

    const now = new Date().toISOString();
    const updatedProfile: Profile = {
      ...profile,
      account_status: 'pending',
      phone: input.phone ?? profile.phone,
      learning_goals: input.learning_goals ?? profile.learning_goals,
      updated_at: now,
    };
    this.profiles.set(userId, updatedProfile);

    const existingCodes = new Set(Array.from(this.applications.values()).map((a) => a.reference_code));
    const refCode = generateReferenceCode(existingCodes);
    const appId = crypto.randomUUID();
    this.applications.set(appId, {
      id: appId,
      user_id: userId,
      reference_code: refCode,
      status: 'pending',
      submitted_at: now,
      reviewed_by: null,
      reviewed_at: null,
      rejection_reason: null,
      created_at: now,
      updated_at: now,
    });

    this.recordAudit(
      {
        actorId: userId,
        actorRole: 'system',
        ipAddress: meta.ipAddress,
        userAgent: meta.userAgent,
      },
      'application.reapply',
      'application',
      appId,
      {
        reference_code: refCode,
        previous_account_status: profile.account_status,
      },
    );

    const user = this.buildSessionUser(userId)!;
    return {
      reference_code: refCode,
      user,
    };
  }

  async loginWithOAuthSandbox(
    input: OAuthSandboxInput,
    meta: { ipAddress: string; userAgent: string },
  ): Promise<{
    access_token: string;
    user: AuthSessionUser;
    is_new_registration: boolean;
    linked_existing_account: boolean;
  }> {
    const emailLower = input.email.trim().toLowerCase();
    const existingAuth = Array.from(this.authUsers.values()).find((u) => u.email === emailLower);
    const existingProfile =
      (existingAuth ? this.profiles.get(existingAuth.id) : undefined) ??
      Array.from(this.profiles.values()).find((p) => p.email.toLowerCase() === emailLower);

    if (existingProfile) {
      if (existingProfile.account_status === 'suspended' || existingProfile.account_status === 'archived') {
        throw new HttpError(
          403,
          'ACCOUNT_SUSPENDED',
          'Bu hesab dayandırılıb. Ətraflı məlumat üçün administratorla əlaqə saxlayın.',
        );
      }

      const existingUser = this.buildSessionUser(existingProfile.id)!;
      if (existingUser.isAdmin) {
        throw new HttpError(
          403,
          'ADMIN_OAUTH_FORBIDDEN',
          'Administrator hesabları Google ilə deyil, yalnız /admin/login səhifəsindən email və şifrə ilə daxil ola bilər.',
        );
      }

      if (input.avatar_url && !existingProfile.avatar_url) {
        this.profiles.set(existingProfile.id, {
          ...existingProfile,
          avatar_url: input.avatar_url,
          updated_at: new Date().toISOString(),
        });
      }

      const token = `sbx_${crypto.randomBytes(24).toString('hex')}`;
      this.sessions.set(token, existingProfile.id);
      const user = this.buildSessionUser(existingProfile.id)!;

      this.recordAudit(
        {
          actorId: existingProfile.id,
          actorRole: user.isAdmin ? 'admin' : 'system',
          ipAddress: meta.ipAddress,
          userAgent: meta.userAgent,
        },
        'auth.oauth_login_linked',
        'profile',
        existingProfile.id,
        {
          provider: input.provider,
          email: emailLower,
          account_status: user.profile.account_status,
        },
      );

      return {
        access_token: token,
        user,
        is_new_registration: false,
        linked_existing_account: true,
      };
    }

    if (!this.settings.registration_enabled) {
      throw new HttpError(403, 'REGISTRATION_CLOSED', 'Hazırda yeni qeydiyyat müvəqqəti bağlıdır.');
    }

    const now = new Date().toISOString();
    const userId = crypto.randomUUID();
    const composedName = (
      input.full_name?.trim() ||
      [input.first_name?.trim(), input.last_name?.trim()].filter(Boolean).join(' ').trim() ||
      emailLower.split('@')[0] ||
      'Google İstifadəçisi'
    ).slice(0, 120);

    this.authUsers.set(userId, {
      id: userId,
      email: emailLower,
      passwordHash: hashPassword(`oauth_google_${crypto.randomUUID()}`),
    });

    this.profiles.set(userId, {
      id: userId,
      email: emailLower,
      full_name: composedName,
      phone: input.phone ?? null,
      learning_goals: null,
      avatar_url: input.avatar_url ?? null,
      preferred_locale: 'az',
      account_status: 'pending',
      archived_at: null,
      created_at: now,
      updated_at: now,
    });
    this.roles.set(userId, new Set(['student']));

    const existingCodes = new Set(Array.from(this.applications.values()).map((a) => a.reference_code));
    const refCode = generateReferenceCode(existingCodes);
    const appId = crypto.randomUUID();
    this.applications.set(appId, {
      id: appId,
      user_id: userId,
      reference_code: refCode,
      status: 'pending',
      submitted_at: now,
      reviewed_by: null,
      reviewed_at: null,
      rejection_reason: null,
      created_at: now,
      updated_at: now,
    });

    this.recordAudit(
      {
        actorId: userId,
        actorRole: 'system',
        ipAddress: meta.ipAddress,
        userAgent: meta.userAgent,
      },
      'application.submitted_oauth',
      'application',
      appId,
      {
        provider: input.provider,
        email: emailLower,
        reference_code: refCode,
      },
    );

    const token = `sbx_${crypto.randomBytes(24).toString('hex')}`;
    this.sessions.set(token, userId);
    const user = this.buildSessionUser(userId)!;

    return {
      access_token: token,
      user,
      is_new_registration: true,
      linked_existing_account: false,
    };
  }

  async loginSandbox(
    email: string,
    password: string,
  ): Promise<{ access_token: string; user: AuthSessionUser }> {
    const emailLower = email.trim().toLowerCase();
    const found = Array.from(this.authUsers.values()).find((u) => u.email === emailLower);
    if (!found || !verifyPassword(password, found.passwordHash)) {
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email və ya şifrə yanlışdır.');
    }
    const token = `sbx_${crypto.randomBytes(24).toString('hex')}`;
    this.sessions.set(token, found.id);
    const user = this.buildSessionUser(found.id);
    if (!user) {
      throw new HttpError(500, 'PROFILE_MISSING', 'İstifadəçi profili tapılmadı.');
    }
    return { access_token: token, user };
  }

  async logoutSandbox(token: string): Promise<void> {
    this.sessions.delete(token);
  }

  async requestPasswordReset(_email: string): Promise<void> {
    // Intentionally no-op returning uniform response to prevent account enumeration
  }

  async resendVerificationEmail(_email: string): Promise<void> {
    // Intentionally no-op in local sandbox
  }

  // --- Public Read ---
  async getPublicSettings(): Promise<PublicPlatformSettings> {
    const enabled = this.settings.raw_whatsapp_button_enabled && Boolean(this.settings.raw_whatsapp_phone);
    return {
      academy_name: this.settings.academy_name,
      academy_tagline: this.settings.academy_tagline,
      logo_storage_path: this.settings.logo_storage_path,
      contact_email: this.settings.contact_email,
      email_sender_name: this.settings.email_sender_name,
      website_domain: this.settings.website_domain,
      whatsapp_button_enabled: enabled,
      whatsapp_phone: enabled ? this.settings.raw_whatsapp_phone : null,
      whatsapp_button_label: this.settings.whatsapp_button_label,
      whatsapp_message_template: this.settings.whatsapp_message_template,
      alternative_contact_text: this.settings.alternative_contact_text,
      registration_enabled: this.settings.registration_enabled,
      default_public_modules_count: this.settings.default_public_modules_count,
    };
  }

  async listPublishedCourses(): Promise<Course[]> {
    return Array.from(this.courses.values())
      .filter((c) => c.is_published)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((c) => this.enrichCourseCounts(c));
  }

  async getCourseBySlug(
    slug: string,
    viewer: AuthSessionUser | null,
  ): Promise<{ course: Course; outline: CurriculumOutlineModule[]; is_enrolled: boolean } | null> {
    const course = Array.from(this.courses.values()).find(
      (c) => c.slug === slug && (c.is_published || viewer?.isAdmin),
    );
    if (!course) return null;

    const isEnrolled = this.isEnrolled(viewer, course.id);
    const mods = Array.from(this.modules.values())
      .filter((m) => m.course_id === course.id && (m.is_published || viewer?.isAdmin))
      .sort((a, b) => a.sort_order - b.sort_order);

    const outline: CurriculumOutlineModule[] = mods.map((m) => {
      const canAccess = this.canAccessModule(viewer, m, course);
      const lessons = Array.from(this.lessons.values())
        .filter((l) => l.module_id === m.id && (l.is_published || viewer?.isAdmin))
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((l) => {
          const prog =
            viewer && viewer.isActiveStudent
              ? this.lessonProgress.get(`${viewer.profile.id}:${l.id}`)?.status
              : undefined;
          return {
            id: l.id,
            slug: canAccess ? l.slug : null,
            title: l.title,
            sort_order: l.sort_order,
            estimated_minutes: l.estimated_minutes,
            progress_status: prog,
          };
        });

      return {
        id: m.id,
        slug: m.slug,
        title: m.title,
        description: m.description,
        sort_order: m.sort_order,
        is_public: m.is_public,
        can_access: canAccess,
        lessons,
      };
    });

    return {
      course: this.enrichCourseCounts(course),
      outline,
      is_enrolled: isEnrolled,
    };
  }

  async getLessonView(
    courseSlug: string,
    lessonSlug: string,
    viewer: AuthSessionUser | null,
  ): Promise<
    | { status: 'ok'; payload: LessonViewPayload }
    | { status: 'not_found' }
    | { status: 'forbidden'; course: Course; moduleTitle: string }
  > {
    const course = Array.from(this.courses.values()).find(
      (c) => c.slug === courseSlug && (c.is_published || viewer?.isAdmin),
    );
    if (!course) return { status: 'not_found' };

    const courseModules = Array.from(this.modules.values())
      .filter((m) => m.course_id === course.id && (m.is_published || viewer?.isAdmin))
      .sort((a, b) => a.sort_order - b.sort_order);

    const orderedLessons: Array<{ module: ModuleItem; lesson: LessonItem }> = [];
    for (const m of courseModules) {
      const mLessons = Array.from(this.lessons.values())
        .filter((l) => l.module_id === m.id && (l.is_published || viewer?.isAdmin))
        .sort((a, b) => a.sort_order - b.sort_order);
      for (const l of mLessons) {
        orderedLessons.push({ module: m, lesson: l });
      }
    }

    const idx = orderedLessons.findIndex((item) => item.lesson.slug === lessonSlug);
    if (idx === -1) return { status: 'not_found' };

    const current = orderedLessons[idx]!;
    if (!this.canAccessModule(viewer, current.module, course)) {
      return { status: 'forbidden', course, moduleTitle: current.module.title };
    }

    const blocks = Array.from(this.blocks.values())
      .filter((b) => b.lesson_id === current.lesson.id && (b.is_published || viewer?.isAdmin))
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((b) => {
        const enriched: LessonContentBlock = { ...b };
        if (b.block_type === 'exercise' && b.exercise_id) {
          const ex = this.exercises.get(b.exercise_id);
          if (ex) enriched.exercise = stripExerciseForStudent(ex);
        }
        if (b.block_type === 'quiz' && b.quiz_id) {
          const q = this.quizzes.get(b.quiz_id);
          if (q) enriched.quiz = stripQuizForStudent(q);
        }
        return enriched;
      });

    const prevItem = idx > 0 ? orderedLessons[idx - 1]! : null;
    const nextItem = idx + 1 < orderedLessons.length ? orderedLessons[idx + 1]! : null;
    const isEnrolled = this.isEnrolled(viewer, course.id);

    const publicLessons = orderedLessons.filter((item) => item.module.is_public);
    const lastPublicLesson = publicLessons[publicLessons.length - 1];
    const isLastPublicLesson = Boolean(
      !isEnrolled && lastPublicLesson && lastPublicLesson.lesson.id === current.lesson.id,
    );

    const progStatus =
      (viewer &&
        viewer.isActiveStudent &&
        this.lessonProgress.get(`${viewer.profile.id}:${current.lesson.id}`)?.status) ||
      'not_started';

    const previousQuizAttempts: Record<string, QuizAttemptSummary[]> = {};
    const previousExerciseAttempts: Record<string, ExerciseAttemptSummary[]> = {};
    if (viewer && viewer.isActiveStudent) {
      for (const b of blocks) {
        if (b.quiz_id) {
          previousQuizAttempts[b.quiz_id] = this.quizAttempts.filter(
            (a) => a.student_id === viewer.profile.id && a.quiz_id === b.quiz_id,
          );
        }
        if (b.exercise_id) {
          previousExerciseAttempts[b.exercise_id] = this.exerciseAttempts.filter(
            (a) => a.student_id === viewer.profile.id && a.exercise_id === b.exercise_id,
          );
        }
      }
    }

    return {
      status: 'ok',
      payload: {
        course: this.enrichCourseCounts(course),
        module: current.module,
        lesson: current.lesson,
        blocks,
        prev_lesson: prevItem
          ? (() => {
              const locked = !this.canAccessModule(viewer, prevItem.module, course);
              return {
                slug: locked ? null : prevItem.lesson.slug,
                title: prevItem.lesson.title,
                is_locked: locked,
              };
            })()
          : null,
        next_lesson: nextItem
          ? (() => {
              const locked = !this.canAccessModule(viewer, nextItem.module, course);
              return {
                slug: locked ? null : nextItem.lesson.slug,
                title: nextItem.lesson.title,
                is_locked: locked,
              };
            })()
          : null,
        is_last_public_lesson: isLastPublicLesson,
        is_enrolled: isEnrolled,
        progress_status: progStatus,
        previous_quiz_attempts: previousQuizAttempts,
        previous_exercise_attempts: previousExerciseAttempts,
      },
    };
  }

  // --- Student ---
  private buildSandboxStudentScope(studentId: string) {
    const activeEnrollments = Array.from(this.enrollments.values())
      .filter(
        (e) => e.student_id === studentId && (e.status === 'active' || e.status === 'completed'),
      )
      .sort((a, b) => a.assigned_at.localeCompare(b.assigned_at));

    const enrolledCourses: Array<{ enrollment: Enrollment; course: Course }> = [];
    for (const enr of activeEnrollments) {
      const course = this.courses.get(enr.course_id);
      if (!course || !course.is_published) continue;
      enrolledCourses.push({
        enrollment: enr,
        course: this.enrichCourseCounts(course),
      });
    }

    const courseIdSet = new Set(enrolledCourses.map((ec) => ec.course.id));
    const modules = Array.from(this.modules.values())
      .filter((m) => courseIdSet.has(m.course_id) && m.is_published)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((m) => ({
        id: m.id,
        course_id: m.course_id,
        title: m.title,
        sort_order: m.sort_order,
      }));

    const modIdSet = new Set(modules.map((m) => m.id));
    const lessons = Array.from(this.lessons.values())
      .filter((l) => modIdSet.has(l.module_id) && l.is_published)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((l) => ({
        id: l.id,
        module_id: l.module_id,
        slug: l.slug,
        title: l.title,
        sort_order: l.sort_order,
        estimated_minutes: l.estimated_minutes,
      }));

    const progressRecords = Array.from(this.lessonProgress.values()).filter(
      (p) => p.student_id === studentId && courseIdSet.has(p.course_id),
    );

    return { enrolledCourses, modules, lessons, progressRecords };
  }

  async listStudentCourses(studentId: string): Promise<StudentCourseWithProgress[]> {
    const scope = this.buildSandboxStudentScope(studentId);
    return buildStudentCoursesWithProgress(scope);
  }

  async getStudentProgressOverview(studentId: string): Promise<StudentProgressOverview> {
    const scope = this.buildSandboxStudentScope(studentId);
    const lessonIdSet = new Set(scope.lessons.map((l) => l.id));

    const quizzes = Array.from(this.quizzes.values())
      .filter((q) => lessonIdSet.has(q.lesson_id) && q.status === 'published')
      .map((q) => ({
        id: q.id,
        lesson_id: q.lesson_id,
        title: q.title,
        passing_score_percent: q.passing_score_percent,
      }));

    const exercises = Array.from(this.exercises.values())
      .filter((ex) => lessonIdSet.has(ex.lesson_id))
      .map((ex) => ({
        id: ex.id,
        lesson_id: ex.lesson_id,
        title: ex.title,
        programming_language: ex.programming_language,
      }));

    const quizAttempts = this.quizAttempts
      .filter((q) => q.student_id === studentId)
      .sort((a, b) => b.submitted_at.localeCompare(a.submitted_at))
      .map((q) => ({ ...q, quiz_title: this.quizzes.get(q.quiz_id)?.title }));

    const exerciseAttempts = this.exerciseAttempts
      .filter((e) => e.student_id === studentId)
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .map((e) => ({ ...e, exercise_title: this.exercises.get(e.exercise_id)?.title }));

    const codeDrafts = Array.from(this.codeDrafts.values()).filter(
      (d) => d.student_id === studentId,
    );
    const sqlExerciseAttempts = this.sqlExerciseAttempts.filter(
      (a) => a.student_id === studentId,
    );
    const projectProgress = Array.from(this.projectProgress.values()).filter(
      (p) => p.student_id === studentId,
    );

    return buildStudentProgressOverview({
      ...scope,
      quizzes,
      exercises,
      quizAttempts,
      exerciseAttempts,
      codeDrafts,
      sqlExerciseAttempts,
      projectProgress,
    });
  }

  private nextProgressIso(): string {
    const nowMs = Date.now();
    this.lastProgressEpochMs = nowMs > this.lastProgressEpochMs ? nowMs : this.lastProgressEpochMs + 1;
    return new Date(this.lastProgressEpochMs).toISOString();
  }

  async recordLessonVisit(studentId: string, lessonId: string): Promise<LessonProgressRecord> {
    const viewer = this.buildSessionUser(studentId);
    const lesson = this.lessons.get(lessonId);
    if (!lesson || !lesson.is_published) {
      throw new HttpError(404, 'LESSON_NOT_FOUND', 'Dərs tapılmadı.');
    }
    const mod = this.modules.get(lesson.module_id);
    const course = mod ? this.courses.get(mod.course_id) : undefined;
    if (!mod || !mod.is_published || !course || !course.is_published) {
      throw new HttpError(404, 'LESSON_NOT_FOUND', 'Dərs tapılmadı.');
    }
    if (!this.isEnrolled(viewer, mod.course_id)) {
      throw new HttpError(
        403,
        'COURSE_NOT_ASSIGNED',
        'İrəliləyişi qeyd etmək üçün bu kurs hesabınıza təyin olunmalıdır.',
      );
    }

    const now = this.nextProgressIso();
    const key = `${studentId}:${lessonId}`;
    const existing = this.lessonProgress.get(key);
    if (existing && existing.status !== 'not_started') {
      const updated: LessonProgressRecord = {
        ...existing,
        last_accessed_at: now,
      };
      this.lessonProgress.set(key, updated);
      return updated;
    }

    const record: LessonProgressRecord = {
      id: existing?.id ?? crypto.randomUUID(),
      student_id: studentId,
      course_id: mod.course_id,
      lesson_id: lessonId,
      status: 'in_progress',
      started_at: existing?.started_at ?? now,
      completed_at: null,
      last_accessed_at: now,
    };
    this.lessonProgress.set(key, record);
    return record;
  }

  async upsertLessonProgress(
    studentId: string,
    lessonId: string,
    input: LessonProgressUpdateInput,
  ): Promise<LessonProgressRecord> {
    const viewer = this.buildSessionUser(studentId);
    const lesson = this.lessons.get(lessonId);
    if (!lesson || !lesson.is_published) {
      throw new HttpError(404, 'LESSON_NOT_FOUND', 'Dərs tapılmadı.');
    }
    const mod = this.modules.get(lesson.module_id);
    const course = mod ? this.courses.get(mod.course_id) : undefined;
    if (!mod || !mod.is_published || !course || !course.is_published) {
      throw new HttpError(404, 'LESSON_NOT_FOUND', 'Dərs tapılmadı.');
    }
    if (!this.isEnrolled(viewer, mod.course_id)) {
      throw new HttpError(
        403,
        'COURSE_NOT_ASSIGNED',
        'İrəliləyişi qeyd etmək üçün bu kurs hesabınıza təyin olunmalıdır.',
      );
    }

    const now = this.nextProgressIso();
    const key = `${studentId}:${lessonId}`;
    const existing = this.lessonProgress.get(key);
    const record: LessonProgressRecord = {
      id: existing?.id ?? crypto.randomUUID(),
      student_id: studentId,
      course_id: mod.course_id,
      lesson_id: lessonId,
      status: input.status,
      started_at: existing?.started_at ?? now,
      completed_at: input.status === 'completed' ? existing?.completed_at ?? now : null,
      last_accessed_at: now,
    };
    this.lessonProgress.set(key, record);
    return record;
  }

  async recordExerciseAttempt(
    studentId: string,
    exerciseId: string,
    input: ExerciseAttemptCreateInput,
  ): Promise<ExerciseAttemptSummary> {
    const viewer = this.buildSessionUser(studentId);
    const ex = this.exercises.get(exerciseId);
    if (!ex) throw new HttpError(404, 'EXERCISE_NOT_FOUND', 'Məşq tapılmadı.');
    const lesson = this.lessons.get(ex.lesson_id);
    const mod = lesson ? this.modules.get(lesson.module_id) : undefined;
    const course = mod ? this.courses.get(mod.course_id) : undefined;
    if (!lesson || !lesson.is_published || !mod || !mod.is_published || !course || !course.is_published) {
      throw new HttpError(404, 'EXERCISE_NOT_FOUND', 'Məşq tapılmadı.');
    }
    if (!this.isEnrolled(viewer, mod.course_id)) {
      throw new HttpError(
        403,
        'COURSE_NOT_ASSIGNED',
        'Məşq nəticəsini yadda saxlamaq üçün kursa təyin olunmuş aktiv tələbə olmalısınız.',
      );
    }

    const visibleTests = ex.test_cases.filter((tc) => !tc.is_hidden).length;
    const boundedTotal = visibleTests > 0 ? visibleTests : input.total_tests;
    const boundedPassed = Math.min(input.passed_tests, boundedTotal);
    const verifiedStatus =
      input.status === 'passed' && visibleTests > 0 && boundedPassed < visibleTests
        ? 'failed'
        : input.status;

    const attempt: ExerciseAttemptSummary = {
      id: crypto.randomUUID(),
      student_id: studentId,
      exercise_id: exerciseId,
      exercise_title: ex.title,
      submitted_code: input.submitted_code,
      status: verifiedStatus,
      passed_tests: boundedPassed,
      total_tests: boundedTotal,
      stdout: input.stdout ?? null,
      stderr: input.stderr ?? null,
      execution_time_ms: input.execution_time_ms ?? null,
      created_at: new Date().toISOString(),
    };
    this.exerciseAttempts.unshift(attempt);
    return attempt;
  }

  async submitQuizAttempt(
    studentId: string,
    quizId: string,
    input: QuizSubmitInput,
  ): Promise<QuizAttemptResult> {
    const viewer = this.buildSessionUser(studentId);
    const quiz = this.quizzes.get(quizId);
    if (!quiz || quiz.status !== 'published') {
      throw new HttpError(404, 'QUIZ_NOT_FOUND', 'Quiz tapılmadı.');
    }
    const lesson = this.lessons.get(quiz.lesson_id);
    const mod = lesson ? this.modules.get(lesson.module_id) : undefined;
    if (!mod || !this.isEnrolled(viewer, mod.course_id)) {
      throw new HttpError(
        403,
        'COURSE_NOT_ASSIGNED',
        'Quiz göndərmək üçün bu kurs hesabınıza təyin olunmalıdır.',
      );
    }

    const prevAttempts = this.quizAttempts.filter(
      (a) => a.student_id === studentId && a.quiz_id === quizId,
    );
    if (quiz.max_attempts !== null && prevAttempts.length >= quiz.max_attempts) {
      throw new HttpError(400, 'MAX_ATTEMPTS_REACHED', 'Maksimum cəhd sayına çatmısınız.');
    }

    let totalPoints = 0;
    let earnedPoints = 0;
    const feedback: QuizAttemptResult['feedback'] = [];

    for (const q of quiz.questions) {
      totalPoints += q.points;
      const userAns = input.answers.find((a) => a.question_id === q.id);
      const validOptIds = new Set(q.options.map((o) => o.id));
      const selected = Array.from(
        new Set((userAns?.selected_option_ids ?? []).filter((id) => validOptIds.has(id))),
      ).sort();
      const correct = q.options
        .filter((o) => o.is_correct)
        .map((o) => o.id)
        .sort();
      const isCorrect =
        correct.length > 0 &&
        selected.length === correct.length &&
        selected.every((id, i) => id === correct[i]);
      const pts = isCorrect ? q.points : 0;
      earnedPoints += pts;
      feedback.push({
        question_id: q.id,
        is_correct: isCorrect,
        points_awarded: pts,
        explanation: q.explanation,
      });
    }

    const scorePercent =
      totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 10000) / 100 : 0;
    const isPassed = scorePercent >= quiz.passing_score_percent;
    const attemptNumber = prevAttempts.length + 1;
    const attemptId = crypto.randomUUID();

    this.quizAttempts.unshift({
      id: attemptId,
      student_id: studentId,
      quiz_id: quizId,
      attempt_number: attemptNumber,
      earned_points: earnedPoints,
      total_points: totalPoints,
      score_percent: scorePercent,
      is_passed: isPassed,
      submitted_at: new Date().toISOString(),
    });

    return {
      attempt_id: attemptId,
      attempt_number: attemptNumber,
      earned_points: earnedPoints,
      total_points: totalPoints,
      score_percent: scorePercent,
      is_passed: isPassed,
      feedback,
    };
  }

  async updateOwnProfile(studentId: string, input: ProfileUpdateInput): Promise<Profile> {
    const existing = this.profiles.get(studentId);
    if (!existing) throw new HttpError(404, 'PROFILE_NOT_FOUND', 'Profil tapılmadı.');
    // SECURITY: Only explicitly permitted personal fields are updated. account_status/email/roles untouched.
    const updated: Profile = {
      ...existing,
      full_name: input.full_name,
      phone: input.phone ?? null,
      learning_goals: input.learning_goals ?? null,
      preferred_locale: input.preferred_locale ?? existing.preferred_locale,
      updated_at: new Date().toISOString(),
    };
    this.profiles.set(studentId, updated);
    return updated;
  }

  // --- Phase 2 Stage 5: Cross-Device Code Drafts, Server-Validated SQL Exercises & Projects ---
  async listStudentCodeDrafts(studentId: string): Promise<StudentCodeDraft[]> {
    return Array.from(this.codeDrafts.values())
      .filter((d) => d.student_id === studentId)
      .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
  }

  async upsertStudentCodeDraft(
    studentId: string,
    input: CodeDraftUpsertInput,
  ): Promise<StudentCodeDraft> {
    const now = this.nextProgressIso();
    const key = `${studentId}:${input.scope_type}:${input.scope_key}`;
    const existing = this.codeDrafts.get(key);
    const record: StudentCodeDraft = {
      id: existing?.id ?? crypto.randomUUID(),
      student_id: studentId,
      scope_type: input.scope_type,
      scope_key: input.scope_key,
      language: input.language,
      code: input.code,
      stdin_text: input.stdin_text ?? null,
      dataset_id: input.dataset_id ?? null,
      created_at: existing?.created_at ?? now,
      updated_at: now,
    };
    this.codeDrafts.set(key, record);
    return { ...record };
  }

  async getStudentSqlExercisesSummary(studentId: string): Promise<StudentSqlExercisesSummary> {
    const attempts = this.sqlExerciseAttempts
      .filter((a) => a.student_id === studentId)
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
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
    const now = this.nextProgressIso();
    const isPassed = graded.outcome.status === 'passed' && Boolean(graded.outcome.validation?.passed);
    const record: SqlExerciseAttemptRecord = {
      id: crypto.randomUUID(),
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
      created_at: now,
    };
    this.sqlExerciseAttempts.unshift(record);
    return { ...record };
  }

  async listStudentProjects(studentId: string): Promise<StudentProjectProgressRow[]> {
    return Array.from(this.projectProgress.values())
      .filter((row) => row.student_id === studentId)
      .sort((a, b) => b.updated_at.localeCompare(a.updated_at))
      .map((row) => ({ ...row }));
  }

  async getStudentProject(
    studentId: string,
    projectSlug: string,
  ): Promise<StudentProjectProgressRow | null> {
    const def = getProjectBySlug(projectSlug);
    if (!def) {
      throw new HttpError(404, 'PROJECT_NOT_FOUND', 'Layihə tapılmadı.');
    }
    const row = this.projectProgress.get(`${studentId}:${def.slug}`);
    return row ? { ...row } : null;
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

    const now = this.nextProgressIso();
    const key = `${studentId}:${def.slug}`;
    const existing = this.projectProgress.get(key);
    const sanitizedSteps = Array.from(
      new Set(
        (input.checked_steps ?? existing?.checked_steps ?? []).filter(
          (idx) => Number.isInteger(idx) && idx >= 0 && idx < def.steps.length,
        ),
      ),
    ).sort((a, b) => a - b);

    // SECURITY: Draft saves can NEVER spoof submitted/completed or overwrite teacher review fields.
    const nextStatus =
      existing && existing.status !== 'not_started' ? existing.status : 'in_progress';

    const record: StudentProjectProgressRow = {
      id: existing?.id ?? crypto.randomUUID(),
      student_id: studentId,
      project_slug: def.slug,
      validation_mode: def.validationMode,
      status: nextStatus,
      saved_code: input.saved_code,
      submitted_code: existing?.submitted_code ?? null,
      checked_steps: sanitizedSteps,
      repo_url: input.repo_url !== undefined ? input.repo_url : (existing?.repo_url ?? null),
      student_notes:
        input.student_notes !== undefined ? input.student_notes : (existing?.student_notes ?? null),
      passed_tests: existing?.passed_tests ?? 0,
      total_tests: existing?.total_tests ?? 0,
      last_test_status: existing?.last_test_status ?? null,
      test_evidence: existing?.test_evidence ?? [],
      verification_source: existing?.verification_source ?? 'none',
      server_verified: existing?.server_verified ?? false,
      last_run_at: existing?.last_run_at ?? null,
      submitted_at: existing?.submitted_at ?? null,
      teacher_feedback: existing?.teacher_feedback ?? null,
      reviewed_by: existing?.reviewed_by ?? null,
      reviewed_at: existing?.reviewed_at ?? null,
      completed_at: existing?.completed_at ?? null,
      created_at: existing?.created_at ?? now,
      updated_at: now,
    };

    this.projectProgress.set(key, record);
    return { ...record };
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
    const now = this.nextProgressIso();
    const key = `${studentId}:${def.slug}`;
    const existing = this.projectProgress.get(key);
    const sanitizedSteps = Array.from(
      new Set(
        (input.checked_steps ?? existing?.checked_steps ?? []).filter(
          (idx) => Number.isInteger(idx) && idx >= 0 && idx < def.steps.length,
        ),
      ),
    ).sort((a, b) => a - b);

    const record: StudentProjectProgressRow = {
      id: existing?.id ?? crypto.randomUUID(),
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
      // Preserve prior teacher feedback when resubmitting so student/teacher keep review context
      teacher_feedback: existing?.teacher_feedback ?? null,
      reviewed_by: existing?.reviewed_by ?? null,
      reviewed_at: existing?.reviewed_at ?? null,
      completed_at: validated.completedAt,
      created_at: existing?.created_at ?? now,
      updated_at: now,
    };

    this.projectProgress.set(key, record);
    return { ...record };
  }

  async listAdminProjectSubmissions(filter?: {
    status?: string;
    projectSlug?: string;
    validationMode?: string;
    search?: string;
  }): Promise<AdminProjectSubmissionView[]> {
    const search = filter?.search?.trim().toLowerCase();
    const rows = Array.from(this.projectProgress.values()).filter((row) => {
      // Only show rows that were submitted or reviewed/completed (exclude unsubmitted in_progress drafts unless requested)
      if (!filter?.status || filter.status === 'all') {
        if (row.status === 'not_started' || row.status === 'in_progress') return false;
      } else if (row.status !== filter.status) {
        return false;
      }
      if (filter?.projectSlug && filter.projectSlug !== 'all' && row.project_slug !== filter.projectSlug) {
        return false;
      }
      if (
        filter?.validationMode &&
        filter.validationMode !== 'all' &&
        row.validation_mode !== filter.validationMode
      ) {
        return false;
      }
      return true;
    });

    const views: AdminProjectSubmissionView[] = [];
    for (const row of rows) {
      const student = this.profiles.get(row.student_id);
      const def = getProjectBySlug(row.project_slug);
      if (!student || !def) continue;
      if (search) {
        const hay = `${student.full_name} ${student.email} ${def.title} ${def.slug}`.toLowerCase();
        if (!hay.includes(search)) continue;
      }
      const reviewer = row.reviewed_by ? this.profiles.get(row.reviewed_by) : null;
      views.push({
        submission: { ...row },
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
      // Submitted items awaiting teacher review appear first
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
    let matchedKey: string | null = null;
    let existing: StudentProjectProgressRow | null = null;
    for (const [key, row] of this.projectProgress.entries()) {
      if (row.id === submissionId) {
        matchedKey = key;
        existing = row;
        break;
      }
    }
    if (!matchedKey || !existing) {
      throw new HttpError(404, 'PROJECT_SUBMISSION_NOT_FOUND', 'Layihə göndərişi tapılmadı.');
    }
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
    const student = this.profiles.get(existing.student_id);
    if (!def || !student) {
      throw new HttpError(404, 'PROJECT_SUBMISSION_NOT_FOUND', 'Layihə və ya tələbə tapılmadı.');
    }

    const now = this.nextProgressIso();
    const previousStatus = existing.status;
    const nextStatus = input.decision === 'completed' ? 'completed' : 'needs_revision';
    const nextVerificationSource =
      nextStatus === 'completed'
        ? 'teacher_approved'
        : existing.server_verified
          ? 'server_sql_verified'
          : 'client_reported';

    const updated: StudentProjectProgressRow = {
      ...existing,
      status: nextStatus,
      verification_source: nextVerificationSource,
      teacher_feedback: input.teacher_feedback,
      reviewed_by: audit.actorId,
      reviewed_at: now,
      completed_at: nextStatus === 'completed' ? now : null,
      updated_at: now,
    };
    this.projectProgress.set(matchedKey, updated);

    this.recordAudit(audit, 'project.reviewed', 'student_project_progress', updated.id, {
      student_id: updated.student_id,
      project_slug: updated.project_slug,
      previous_status: previousStatus,
      new_status: nextStatus,
      verification_source: nextVerificationSource,
      server_verified: updated.server_verified,
      decision: input.decision,
    });

    const reviewer = audit.actorId ? this.profiles.get(audit.actorId) : null;
    return {
      submission: { ...updated },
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
    };
  }

  // --- Admin ---
  private isDemoFixtureUser(userId: string): boolean {
    return DEMO_FIXTURE_USER_IDS.has(userId);
  }

  async getAdminStats(): Promise<AdminDashboardStats> {
    // Strictly exclude isolated @kodera.local test fixture accounts from real academy statistics
    const apps = Array.from(this.applications.values()).filter(
      (a) => !this.isDemoFixtureUser(a.user_id),
    );
    const profiles = Array.from(this.profiles.values()).filter(
      (p) => !this.isDemoFixtureUser(p.id),
    );
    const courses = Array.from(this.courses.values());
    const modules = Array.from(this.modules.values()).filter((m) => m.status !== 'archived');
    const lessons = Array.from(this.lessons.values()).filter((l) => l.status !== 'archived');
    const studentProfiles = profiles.filter(
      (p) => this.roles.get(p.id)?.has('student') && !this.roles.get(p.id)?.has('admin'),
    );
    const suspendedCount = studentProfiles.filter((p) => p.account_status === 'suspended').length;
    const nonDemoEnrollments = Array.from(this.enrollments.values()).filter(
      (e) => !DEMO_FIXTURE_ENROLLMENT_IDS.has(e.id) && !this.isDemoFixtureUser(e.student_id),
    );
    const realEnrollments = nonDemoEnrollments.filter((e) => e.status === 'active');
    const completedLessons = Array.from(this.lessonProgress.values()).filter(
      (lp) => !this.isDemoFixtureUser(lp.student_id) && lp.status === 'completed',
    ).length;

    const recentStudents = studentProfiles
      .filter((p) => p.account_status !== 'archived')
      .slice()
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .slice(0, 6)
      .map((p) => ({
        id: p.id,
        full_name: p.full_name,
        email: p.email,
        account_status: p.account_status,
        created_at: p.created_at,
      }));

    const recentApplications = apps
      .slice()
      .sort((a, b) => b.submitted_at.localeCompare(a.submitted_at))
      .slice(0, 6)
      .map((a) => {
        const p = this.profiles.get(a.user_id);
        return {
          id: a.id,
          user_id: a.user_id,
          full_name: p?.full_name ?? 'Naməlum',
          email: p?.email ?? '',
          reference_code: a.reference_code,
          status: a.status,
          submitted_at: a.submitted_at,
        };
      });

    return {
      total_registered_users: studentProfiles.filter((p) => p.account_status !== 'archived').length,
      pending_applications: apps.filter((a) => a.status === 'pending').length,
      approved_applications: apps.filter((a) => a.status === 'approved').length,
      rejected_applications: apps.filter((a) => a.status === 'rejected').length,
      active_students: studentProfiles.filter(
        (p) =>
          p.account_status === 'active' &&
          apps.some((a) => a.user_id === p.id && a.status === 'approved'),
      ).length,
      suspended_accounts: suspendedCount,
      suspended_students: suspendedCount,
      active_enrollments: realEnrollments.length,
      completed_enrollments: nonDemoEnrollments.filter((e) => e.status === 'completed').length,
      revoked_enrollments: nonDemoEnrollments.filter((e) => e.status === 'revoked').length,
      published_courses: courses.filter((c) => c.is_published).length,
      draft_courses: courses.filter((c) => c.status === 'draft').length,
      total_courses: courses.filter((c) => c.status !== 'archived').length,
      total_modules: modules.length,
      published_lessons: lessons.filter((l) => l.is_published).length,
      total_lessons: lessons.length,
      completed_lessons: completedLessons,
      pending_project_reviews: Array.from(this.projectProgress.values()).filter(
        (p) => p.status === 'submitted',
      ).length,
      recent_audit_logs: this.auditLogs.slice(0, 10),
      recent_students: recentStudents,
      recent_applications: recentApplications,
      service_role_write_ready: true,
    };
  }

  async listApplications(filter?: {
    status?: string;
    search?: string;
    fromDate?: string;
    toDate?: string;
  }): Promise<AdminApplicationView[]> {
    const q = filter?.search?.trim().toLowerCase();
    const allApps = Array.from(this.applications.values()).filter(
      (a) => !this.isDemoFixtureUser(a.user_id),
    );
    const countByUser = new Map<string, number>();
    const appsByUser = new Map<string, Application[]>();
    for (const a of allApps) {
      countByUser.set(a.user_id, (countByUser.get(a.user_id) ?? 0) + 1);
      const list = appsByUser.get(a.user_id) ?? [];
      list.push(a);
      appsByUser.set(a.user_id, list);
    }

    return allApps
      .filter((a) => (!filter?.status || filter.status === 'all' ? true : a.status === filter.status))
      .filter((a) => {
        if (filter?.fromDate && a.submitted_at < `${filter.fromDate}T00:00:00.000Z`) return false;
        if (filter?.toDate && a.submitted_at > `${filter.toDate}T23:59:59.999Z`) return false;
        return true;
      })
      .map((a) => ({
        application: a,
        profile: this.profiles.get(a.user_id)!,
        notes: this.applicationNotes.get(a.id) ?? [],
        prior_applications_count: Math.max(0, (countByUser.get(a.user_id) ?? 1) - 1),
        all_applications: (appsByUser.get(a.user_id) ?? [a])
          .slice()
          .sort((x, y) => y.submitted_at.localeCompare(x.submitted_at)),
      }))
      .filter((item) => {
        if (!item.profile) return false;
        if (!q) return true;
        return (
          item.profile.full_name.toLowerCase().includes(q) ||
          item.profile.email.toLowerCase().includes(q) ||
          item.application.reference_code.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.application.submitted_at.localeCompare(a.application.submitted_at));
  }

  async reviewApplication(
    applicationId: string,
    input: ApplicationReviewInput,
    audit: AuditContext,
  ): Promise<AdminApplicationView> {
    const app = this.applications.get(applicationId);
    if (!app) throw new HttpError(404, 'APPLICATION_NOT_FOUND', 'Müraciət tapılmadı.');
    if (app.status !== 'pending') {
      throw new HttpError(
        409,
        'APPLICATION_ALREADY_REVIEWED',
        'Yalnız gözləmədə (pending) olan müraciətlər təsdiq və ya rədd edilə bilər.',
      );
    }
    const profile = this.profiles.get(app.user_id);
    if (!profile) throw new HttpError(404, 'PROFILE_NOT_FOUND', 'İstifadəçi profili tapılmadı.');
    if (this.roles.get(profile.id)?.has('admin')) {
      throw new HttpError(403, 'ADMIN_PROTECTED', 'Administrator hesabları dəyişdirilə bilməz.');
    }
    if (profile.account_status === 'suspended' || profile.account_status === 'archived') {
      throw new HttpError(
        403,
        'ACCOUNT_RESTRICTED',
        'Dondurulmuş və ya arxivlənmiş hesabların müraciət statusu dəyişdirilə bilməz.',
      );
    }

    const now = new Date().toISOString();
    const updatedApp: Application = {
      ...app,
      status: input.decision,
      reviewed_by: audit.actorId,
      reviewed_at: now,
      rejection_reason: input.decision === 'rejected' ? input.rejection_reason ?? null : null,
      updated_at: now,
    };
    this.applications.set(applicationId, updatedApp);

    // IMPORTANT: Approving sets account_status='active' ONLY; it does NOT assign any course!
    const updatedProfile: Profile = {
      ...profile,
      account_status: input.decision === 'approved' ? 'active' : 'rejected',
      updated_at: now,
    };
    this.profiles.set(profile.id, updatedProfile);

    if (input.internal_note && input.internal_note.trim().length > 0) {
      await this.addApplicationNote(applicationId, input.internal_note.trim(), audit);
    }

    this.recordAudit(
      audit,
      input.decision === 'approved' ? 'application.approved' : 'application.rejected',
      'application',
      applicationId,
      {
        student_id: profile.id,
        reference_code: app.reference_code,
        decision: input.decision,
      },
    );

    const userHistory = Array.from(this.applications.values())
      .filter((a) => a.user_id === profile.id)
      .sort((a, b) => b.submitted_at.localeCompare(a.submitted_at));

    return {
      application: updatedApp,
      profile: updatedProfile,
      notes: this.applicationNotes.get(applicationId) ?? [],
      prior_applications_count: Math.max(0, userHistory.length - 1),
      all_applications: userHistory,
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
    if (!this.applications.has(applicationId)) {
      throw new HttpError(404, 'APPLICATION_NOT_FOUND', 'Müraciət tapılmadı.');
    }
    const author = audit.actorId ? this.profiles.get(audit.actorId) : undefined;
    const item: ApplicationNote = {
      id: crypto.randomUUID(),
      application_id: applicationId,
      author_id: audit.actorId,
      author_name: author?.full_name ?? 'Admin',
      note,
      created_at: new Date().toISOString(),
    };
    const list = this.applicationNotes.get(applicationId) ?? [];
    list.unshift(item);
    this.applicationNotes.set(applicationId, list);

    this.recordAudit(audit, 'application_note.created', 'application', applicationId, {
      note_id: item.id,
    });
    return item;
  }

  private countPublishedLessonsInCourse(courseId: string): number {
    const modIds = new Set(
      Array.from(this.modules.values())
        .filter((m) => m.course_id === courseId && m.is_published)
        .map((m) => m.id),
    );
    return Array.from(this.lessons.values()).filter(
      (l) => modIds.has(l.module_id) && l.is_published,
    ).length;
  }

  async listStudents(filter?: {
    status?: string;
    search?: string;
    courseId?: string;
  }): Promise<AdminStudentView[]> {
    const q = filter?.search?.trim().toLowerCase();
    return Array.from(this.profiles.values())
      .filter((p) => !this.isDemoFixtureUser(p.id))
      .filter((p) => this.roles.get(p.id)?.has('student') && !this.roles.get(p.id)?.has('admin'))
      .filter((p) =>
        !filter?.status || filter.status === 'all' ? true : p.account_status === filter.status,
      )
      .filter((p) => {
        if (!q) return true;
        return p.full_name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q);
      })
      .map((p) => {
        const app =
          Array.from(this.applications.values())
            .filter((a) => a.user_id === p.id)
            .sort((a, b) => b.submitted_at.localeCompare(a.submitted_at))[0] ?? null;
        const studentProg = Array.from(this.lessonProgress.values()).filter(
          (lp) => lp.student_id === p.id,
        );
        const enrollments = Array.from(this.enrollments.values())
          .filter((e) => e.student_id === p.id)
          .map((e) => {
            const total = this.countPublishedLessonsInCourse(e.course_id);
            const done = studentProg.filter(
              (lp) => lp.course_id === e.course_id && lp.status === 'completed',
            ).length;
            return {
              ...e,
              course: this.courses.get(e.course_id),
              completed_lessons: done,
              total_lessons: total,
              progress_percent: total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0,
            };
          });

        const completedCount = studentProg.filter((lp) => lp.status === 'completed').length;
        const lastActivity =
          studentProg
            .map((lp) => lp.last_accessed_at)
            .sort((a, b) => b.localeCompare(a))[0] ?? null;

        return {
          profile: p,
          roles: Array.from(this.roles.get(p.id) ?? []),
          application: app,
          enrollments,
          completed_lessons_count: completedCount,
          total_assigned_lessons_count: enrollments
            .filter((e) => e.status === 'active' || e.status === 'completed')
            .reduce((s, e) => s + (e.total_lessons ?? 0), 0),
          last_activity_at: lastActivity,
        };
      })
      .filter((st) => {
        if (!filter?.courseId || filter.courseId === 'all') return true;
        const active = st.enrollments.filter(
          (e) => e.status === 'active' || e.status === 'completed',
        );
        if (filter.courseId === 'unassigned') return active.length === 0;
        return active.some((e) => e.course_id === filter.courseId);
      })
      .sort((a, b) => b.profile.created_at.localeCompare(a.profile.created_at));
  }

  async getStudentDetail(studentId: string): Promise<AdminStudentDetailView> {
    const profile = this.profiles.get(studentId);
    if (!profile) throw new HttpError(404, 'STUDENT_NOT_FOUND', 'Tələbə tapılmadı.');
    const apps = Array.from(this.applications.values())
      .filter((a) => a.user_id === studentId)
      .sort((a, b) => b.submitted_at.localeCompare(a.submitted_at));

    const studentProg = Array.from(this.lessonProgress.values())
      .filter((lp) => lp.student_id === studentId)
      .sort((a, b) => b.last_accessed_at.localeCompare(a.last_accessed_at));

    const enrollments = Array.from(this.enrollments.values())
      .filter((e) => e.student_id === studentId)
      .map((e) => {
        const total = this.countPublishedLessonsInCourse(e.course_id);
        const done = studentProg.filter(
          (lp) => lp.course_id === e.course_id && lp.status === 'completed',
        ).length;
        return {
          ...e,
          course: this.courses.get(e.course_id),
          completed_lessons: done,
          total_lessons: total,
          progress_percent: total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0,
        };
      });

    const lessonProgressItems = studentProg.map((lp) => {
      const lesson = this.lessons.get(lp.lesson_id);
      const course = this.courses.get(lp.course_id);
      return {
        lesson_id: lp.lesson_id,
        lesson_title: lesson?.title ?? 'Dərs',
        lesson_slug: lesson?.slug ?? '',
        course_id: lp.course_id,
        course_title: course?.title ?? 'Kurs',
        course_slug: course?.slug ?? '',
        status: lp.status,
        completed_at: lp.completed_at,
        last_accessed_at: lp.last_accessed_at,
      };
    });

    return {
      profile,
      roles: Array.from(this.roles.get(studentId) ?? []),
      application: apps[0] ?? null,
      all_applications: apps,
      enrollments,
      completed_lessons_count: studentProg.filter((lp) => lp.status === 'completed').length,
      total_assigned_lessons_count: enrollments
        .filter((e) => e.status === 'active' || e.status === 'completed')
        .reduce((s, e) => s + (e.total_lessons ?? 0), 0),
      last_activity_at: studentProg[0]?.last_accessed_at ?? null,
      lesson_progress: lessonProgressItems,
      quiz_attempts: this.quizAttempts
        .filter((q) => q.student_id === studentId)
        .map((q) => ({ ...q, quiz_title: this.quizzes.get(q.quiz_id)?.title })),
      exercise_attempts: this.exerciseAttempts
        .filter((e) => e.student_id === studentId)
        .map((e) => ({ ...e, exercise_title: this.exercises.get(e.exercise_id)?.title })),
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
    const profile = this.profiles.get(studentId);
    if (!profile) throw new HttpError(404, 'STUDENT_NOT_FOUND', 'Tələbə tapılmadı.');
    const targetRoles = this.roles.get(studentId);
    if (targetRoles?.has('admin')) {
      throw new HttpError(403, 'ADMIN_PROTECTED', 'Administrator hesabları bu bölmədən dondurula bilməz.');
    }
    if (!targetRoles?.has('student')) {
      throw new HttpError(400, 'NOT_A_STUDENT', 'Yalnız tələbə hesablarının statusu dəyişdirilə bilər.');
    }
    if (profile.account_status !== 'active' && profile.account_status !== 'suspended') {
      throw new HttpError(
        400,
        'APPROVAL_WORKFLOW_REQUIRED',
        'Gözləmədə, rədd edilmiş və ya arxivlənmiş hesablar yalnız müraciət təsdiqi axını ilə aktivləşdirilə bilər.',
      );
    }
    const updated: Profile = {
      ...profile,
      account_status: accountStatus,
      archived_at: null,
      updated_at: new Date().toISOString(),
    };
    this.profiles.set(studentId, updated);
    this.recordAudit(
      audit,
      accountStatus === 'suspended' ? 'student.suspended' : 'student.reactivated',
      'profile',
      studentId,
      { reason: reason ?? null },
    );
    return updated;
  }

  async listEnrollments(filter?: {
    studentId?: string;
    courseId?: string;
    status?: string;
  }): Promise<Enrollment[]> {
    return Array.from(this.enrollments.values())
      .filter((e) => !DEMO_FIXTURE_ENROLLMENT_IDS.has(e.id) && !this.isDemoFixtureUser(e.student_id))
      .filter((e) => (!filter?.studentId ? true : e.student_id === filter.studentId))
      .filter((e) =>
        !filter?.courseId || filter.courseId === 'all' ? true : e.course_id === filter.courseId,
      )
      .filter((e) => (!filter?.status || filter.status === 'all' ? true : e.status === filter.status))
      .map((e) => {
        const p = this.profiles.get(e.student_id);
        const total = this.countPublishedLessonsInCourse(e.course_id);
        const done = Array.from(this.lessonProgress.values()).filter(
          (lp) =>
            lp.student_id === e.student_id &&
            lp.course_id === e.course_id &&
            lp.status === 'completed',
        ).length;
        return {
          ...e,
          course: this.courses.get(e.course_id),
          student_name: p?.full_name,
          student_email: p?.email,
          completed_lessons: done,
          total_lessons: total,
          progress_percent: total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0,
        };
      })
      .sort((a, b) => b.assigned_at.localeCompare(a.assigned_at));
  }

  async assignCoursesToStudent(
    studentId: string,
    courseIds: string[],
    audit: AuditContext,
  ): Promise<Enrollment[]> {
    const profile = this.profiles.get(studentId);
    if (!profile) throw new HttpError(404, 'STUDENT_NOT_FOUND', 'Tələbə tapılmadı.');
    const roles = this.roles.get(studentId);
    const hasApprovedApplication = Array.from(this.applications.values()).some(
      (a) => a.user_id === studentId && a.status === 'approved',
    );
    if (
      profile.account_status !== 'active' ||
      !roles?.has('student') ||
      roles.has('admin') ||
      !hasApprovedApplication
    ) {
      throw new HttpError(
        400,
        'STUDENT_NOT_ACTIVE',
        'Yalnız təsdiqlənmiş və aktiv tələbələrə kurs təyin edilə bilər.',
      );
    }

    const uniqueIds = Array.from(new Set(courseIds));
    for (const courseId of uniqueIds) {
      const found = this.courses.get(courseId);
      if (!found || found.status === 'archived') {
        throw new HttpError(404, 'COURSE_NOT_FOUND', `Kurs tapılmadı (${courseId}).`);
      }
    }

    const actionableIds = uniqueIds.filter((courseId) => {
      const existing = Array.from(this.enrollments.values()).find(
        (e) => e.student_id === studentId && e.course_id === courseId,
      );
      return !existing || existing.status !== 'active';
    });

    if (actionableIds.length === 0) {
      throw new HttpError(
        409,
        'ALREADY_ENROLLED',
        'Seçilmiş kurs(lar) artıq bu tələbəyə aktiv şəkildə təyin olunub.',
      );
    }

    const now = new Date().toISOString();
    const assigned: Enrollment[] = [];
    for (const courseId of actionableIds) {
      const existing = Array.from(this.enrollments.values()).find(
        (e) => e.student_id === studentId && e.course_id === courseId,
      );
      const record: Enrollment = existing
        ? {
            ...existing,
            status: 'active',
            assigned_by: audit.actorId,
            assigned_at: now,
            revoked_by: null,
            revoked_at: null,
            revoke_reason: null,
          }
        : {
            id: crypto.randomUUID(),
            student_id: studentId,
            course_id: courseId,
            status: 'active',
            assigned_by: audit.actorId,
            assigned_at: now,
            revoked_by: null,
            revoked_at: null,
            revoke_reason: null,
            completed_at: null,
          };
      this.enrollments.set(record.id, record);
      assigned.push({ ...record, course: this.courses.get(courseId) });

      this.recordAudit(audit, 'enrollment.assigned', 'enrollment', record.id, {
        student_id: studentId,
        course_id: courseId,
      });
    }
    return assigned;
  }

  async revokeEnrollment(
    enrollmentId: string,
    reason: string | undefined,
    audit: AuditContext,
  ): Promise<Enrollment> {
    const existing = this.enrollments.get(enrollmentId);
    if (!existing) throw new HttpError(404, 'ENROLLMENT_NOT_FOUND', 'Kurs təyinatı tapılmadı.');
    const now = new Date().toISOString();
    const updated: Enrollment = {
      ...existing,
      status: 'revoked',
      revoked_by: audit.actorId,
      revoked_at: now,
      revoke_reason: reason ?? null,
    };
    this.enrollments.set(enrollmentId, updated);
    this.recordAudit(audit, 'enrollment.revoked', 'enrollment', enrollmentId, {
      student_id: existing.student_id,
      course_id: existing.course_id,
      reason: reason ?? null,
    });
    return updated;
  }

  // --- Admin CMS ---
  async listAllCourses(): Promise<Course[]> {
    return Array.from(this.courses.values())
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((c) => this.enrichCourseCounts(c));
  }

  async createCourse(input: CourseUpsertInput, audit: AuditContext): Promise<Course> {
    if (Array.from(this.courses.values()).some((c) => c.slug === input.slug)) {
      throw new HttpError(409, 'SLUG_EXISTS', 'Bu slug artıq başqa kursda istifadə olunur.');
    }
    const now = new Date().toISOString();
    const course: Course = {
      id: crypto.randomUUID(),
      slug: input.slug,
      locale: input.locale,
      title: input.title,
      subtitle: input.subtitle ?? null,
      description: input.description,
      learning_objectives: input.learning_objectives,
      target_audience: input.target_audience ?? null,
      programming_language: input.programming_language,
      difficulty: input.difficulty,
      estimated_duration_minutes: input.estimated_duration_minutes,
      cover_image_path: input.cover_image_path ?? null,
      sort_order: input.sort_order,
      status: input.status,
      is_published: input.status === 'published',
      published_at: input.status === 'published' ? now : null,
      archived_at: input.status === 'archived' ? now : null,
      created_at: now,
      updated_at: now,
    };
    this.courses.set(course.id, course);
    this.recordAudit(audit, 'course.created', 'course', course.id, { slug: course.slug });
    return course;
  }

  async updateCourse(
    courseId: string,
    input: Partial<CourseUpsertInput>,
    audit: AuditContext,
  ): Promise<Course> {
    const existing = this.courses.get(courseId);
    if (!existing) throw new HttpError(404, 'COURSE_NOT_FOUND', 'Kurs tapılmadı.');
    const now = new Date().toISOString();
    const nextStatus = input.status ?? existing.status;
    const updated: Course = {
      ...existing,
      ...input,
      status: nextStatus,
      is_published: nextStatus === 'published',
      published_at:
        nextStatus === 'published' ? existing.published_at ?? now : existing.published_at,
      archived_at: nextStatus === 'archived' ? existing.archived_at ?? now : null,
      updated_at: now,
    };
    this.courses.set(courseId, updated);
    const action =
      input.status === 'published' && existing.status !== 'published'
        ? 'course.published'
        : input.status === 'draft' && existing.status === 'published'
          ? 'course.unpublished'
          : 'course.updated';
    this.recordAudit(audit, action, 'course', courseId, { status: nextStatus });
    return updated;
  }

  async deleteCourse(courseId: string, audit: AuditContext): Promise<void> {
    const existing = this.courses.get(courseId);
    if (!existing) throw new HttpError(404, 'COURSE_NOT_FOUND', 'Kurs tapılmadı.');
    const hasModules = Array.from(this.modules.values()).some((m) => m.course_id === courseId);
    const hasEnrollments = Array.from(this.enrollments.values()).some(
      (e) => e.course_id === courseId,
    );
    if (hasModules || hasEnrollments) {
      throw new HttpError(
        409,
        'COURSE_NOT_EMPTY',
        'Bu kursun daxilində modullar və ya tələbə təyinatları var. Təhlükəsizlik üçün əvvəlcə boşaldın və ya kursu "Arxivlə" statusuna keçirin.',
      );
    }
    this.courses.delete(courseId);
    this.recordAudit(audit, 'course.deleted', 'course', courseId, {
      slug: existing.slug,
      title: existing.title,
    });
  }

  async listCourseModules(courseId: string): Promise<ModuleItem[]> {
    const allLessons = Array.from(this.lessons.values()).filter((l) => l.status !== 'archived');
    return Array.from(this.modules.values())
      .filter((m) => m.course_id === courseId)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((m) => {
        const mLessons = allLessons.filter((l) => l.module_id === m.id);
        return {
          ...m,
          lesson_count: mLessons.length,
          published_lesson_count: mLessons.filter((l) => l.is_published).length,
        };
      });
  }

  async createModule(input: ModuleUpsertInput, audit: AuditContext): Promise<ModuleItem> {
    if (!this.courses.has(input.course_id)) {
      throw new HttpError(404, 'COURSE_NOT_FOUND', 'Kurs tapılmadı.');
    }
    const now = new Date().toISOString();
    const mod: ModuleItem = {
      id: crypto.randomUUID(),
      course_id: input.course_id,
      slug: input.slug,
      title: input.title,
      description: input.description ?? null,
      sort_order: input.sort_order,
      is_public: input.is_public,
      status: input.status,
      is_published: input.status === 'published',
      created_at: now,
      updated_at: now,
    };
    this.modules.set(mod.id, mod);
    this.recordAudit(audit, 'module.created', 'module', mod.id, {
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
    const existing = this.modules.get(moduleId);
    if (!existing) throw new HttpError(404, 'MODULE_NOT_FOUND', 'Modul tapılmadı.');
    const nextStatus = input.status ?? existing.status;
    const updated: ModuleItem = {
      ...existing,
      ...input,
      status: nextStatus,
      is_published: nextStatus === 'published',
      updated_at: new Date().toISOString(),
    };
    this.modules.set(moduleId, updated);
    const action =
      input.is_public !== undefined && input.is_public !== existing.is_public
        ? 'module.visibility_changed'
        : 'module.updated';
    this.recordAudit(audit, action, 'module', moduleId, {
      is_public: updated.is_public,
      status: updated.status,
    });
    return updated;
  }

  async deleteModule(moduleId: string, audit: AuditContext): Promise<void> {
    const existing = this.modules.get(moduleId);
    if (!existing) throw new HttpError(404, 'MODULE_NOT_FOUND', 'Modul tapılmadı.');
    const hasLessons = Array.from(this.lessons.values()).some((l) => l.module_id === moduleId);
    if (hasLessons) {
      throw new HttpError(
        409,
        'MODULE_NOT_EMPTY',
        'Bu modulun daxilində dərslər var. Əvvəlcə dərsləri silin və ya başqa modula köçürün, yaxud modulu arxivləyin.',
      );
    }
    this.modules.delete(moduleId);
    this.recordAudit(audit, 'module.deleted', 'module', moduleId, {
      title: existing.title,
      course_id: existing.course_id,
    });
  }

  async reorderCourseModules(
    courseId: string,
    orderedIds: string[],
    audit: AuditContext,
  ): Promise<ModuleItem[]> {
    const mods = Array.from(this.modules.values())
      .filter((m) => m.course_id === courseId)
      .sort((a, b) => a.sort_order - b.sort_order);
    const modMap = new Map(mods.map((m) => [m.id, m]));
    const validOrder = orderedIds.filter((id) => modMap.has(id));
    for (const m of mods) {
      if (!validOrder.includes(m.id)) validOrder.push(m.id);
    }
    validOrder.forEach((id, idx) => {
      const m = modMap.get(id)!;
      this.modules.set(id, { ...m, sort_order: idx + 1, updated_at: new Date().toISOString() });
    });
    this.recordAudit(audit, 'module.reordered', 'course', courseId, { count: validOrder.length });
    return this.listCourseModules(courseId);
  }

  async listModuleLessons(moduleId: string): Promise<LessonItem[]> {
    return Array.from(this.lessons.values())
      .filter((l) => l.module_id === moduleId)
      .sort((a, b) => a.sort_order - b.sort_order);
  }

  async createLesson(input: LessonUpsertInput, audit: AuditContext): Promise<LessonItem> {
    if (!this.modules.has(input.module_id)) {
      throw new HttpError(404, 'MODULE_NOT_FOUND', 'Modul tapılmadı.');
    }
    const now = new Date().toISOString();
    const lesson: LessonItem = {
      id: crypto.randomUUID(),
      module_id: input.module_id,
      slug: input.slug,
      title: input.title,
      summary: input.summary ?? null,
      estimated_minutes: input.estimated_minutes,
      sort_order: input.sort_order,
      status: input.status,
      is_published: input.status === 'published',
      created_at: now,
      updated_at: now,
    };
    this.lessons.set(lesson.id, lesson);
    this.recordAudit(audit, 'lesson.created', 'lesson', lesson.id, { module_id: lesson.module_id });
    return lesson;
  }

  async updateLesson(
    lessonId: string,
    input: Partial<LessonUpsertInput>,
    audit: AuditContext,
  ): Promise<LessonItem> {
    const existing = this.lessons.get(lessonId);
    if (!existing) throw new HttpError(404, 'LESSON_NOT_FOUND', 'Dərs tapılmadı.');
    if (input.module_id && !this.modules.has(input.module_id)) {
      throw new HttpError(404, 'MODULE_NOT_FOUND', 'Hədəf modul tapılmadı.');
    }
    let nextSortOrder = input.sort_order ?? existing.sort_order;
    if (input.module_id && input.module_id !== existing.module_id && input.sort_order === undefined) {
      const maxSort = Math.max(
        0,
        ...Array.from(this.lessons.values())
          .filter((l) => l.module_id === input.module_id)
          .map((l) => l.sort_order),
      );
      nextSortOrder = maxSort + 1;
    }
    const nextStatus = input.status ?? existing.status;
    const updated: LessonItem = {
      ...existing,
      ...input,
      sort_order: nextSortOrder,
      status: nextStatus,
      is_published: nextStatus === 'published',
      updated_at: new Date().toISOString(),
    };
    this.lessons.set(lessonId, updated);
    const action =
      input.status === 'published' && existing.status !== 'published'
        ? 'lesson.published'
        : input.status === 'draft' && existing.status === 'published'
          ? 'lesson.unpublished'
          : 'lesson.updated';
    this.recordAudit(audit, action, 'lesson', lessonId, {
      status: updated.status,
      module_id: updated.module_id,
    });
    return updated;
  }

  async deleteLesson(lessonId: string, audit: AuditContext): Promise<void> {
    const existing = this.lessons.get(lessonId);
    if (!existing) throw new HttpError(404, 'LESSON_NOT_FOUND', 'Dərs tapılmadı.');
    const hasProgress = Array.from(this.lessonProgress.values()).some(
      (lp) => lp.lesson_id === lessonId && !this.isDemoFixtureUser(lp.student_id),
    );
    if (hasProgress) {
      throw new HttpError(
        409,
        'LESSON_HAS_PROGRESS',
        'Bu dərs üzrə tələbə irəliləyiş tarixçəsi var. Məlumat itkisinin qarşısını almaq üçün dərsi "Qaralama" və ya "Arxivlə" statusuna keçirin.',
      );
    }
    for (const [bid, b] of this.blocks.entries()) {
      if (b.lesson_id === lessonId) this.blocks.delete(bid);
    }
    for (const [eid, ex] of this.exercises.entries()) {
      if (ex.lesson_id === lessonId) this.exercises.delete(eid);
    }
    for (const [qid, qz] of this.quizzes.entries()) {
      if (qz.lesson_id === lessonId) this.quizzes.delete(qid);
    }
    this.lessons.delete(lessonId);
    this.recordAudit(audit, 'lesson.deleted', 'lesson', lessonId, {
      title: existing.title,
      module_id: existing.module_id,
    });
  }

  async reorderModuleLessons(
    moduleId: string,
    orderedIds: string[],
    audit: AuditContext,
  ): Promise<LessonItem[]> {
    const lessons = Array.from(this.lessons.values())
      .filter((l) => l.module_id === moduleId)
      .sort((a, b) => a.sort_order - b.sort_order);
    const lesMap = new Map(lessons.map((l) => [l.id, l]));
    const validOrder = orderedIds.filter((id) => lesMap.has(id));
    for (const l of lessons) {
      if (!validOrder.includes(l.id)) validOrder.push(l.id);
    }
    validOrder.forEach((id, idx) => {
      const l = lesMap.get(id)!;
      this.lessons.set(id, { ...l, sort_order: idx + 1, updated_at: new Date().toISOString() });
    });
    this.recordAudit(audit, 'lesson.reordered', 'module', moduleId, { count: validOrder.length });
    return this.listModuleLessons(moduleId);
  }

  async listLessonBlocksAdmin(lessonId: string): Promise<AdminLessonEditorPayload> {
    const lesson = this.lessons.get(lessonId);
    if (!lesson) throw new HttpError(404, 'LESSON_NOT_FOUND', 'Dərs tapılmadı.');
    const parentModule = this.modules.get(lesson.module_id);
    const parentCourse = parentModule ? this.courses.get(parentModule.course_id) : undefined;

    const allCourses: AdminCourseHierarchyOption[] = Array.from(this.courses.values())
      .filter((c) => c.status !== 'archived')
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((c) => ({
        id: c.id,
        title: c.title,
        slug: c.slug,
        programming_language: c.programming_language,
        modules: Array.from(this.modules.values())
          .filter((m) => m.course_id === c.id && m.status !== 'archived')
          .sort((a, b) => a.sort_order - b.sort_order)
          .map((m) => ({
            id: m.id,
            title: m.title,
            slug: m.slug,
            sort_order: m.sort_order,
            is_public: m.is_public,
          })),
      }));

    const exercises = Array.from(this.exercises.values()).filter((e) => e.lesson_id === lessonId);
    const quizzes = Array.from(this.quizzes.values()).filter((q) => q.lesson_id === lessonId);
    const blocks = Array.from(this.blocks.values())
      .filter((b) => b.lesson_id === lessonId)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((b) => ({
        ...b,
        exercise: b.exercise_id
          ? (() => {
              const ex = this.exercises.get(b.exercise_id!);
              return ex ? stripExerciseForStudent(ex) : undefined;
            })()
          : undefined,
        quiz: b.quiz_id
          ? (() => {
              const qz = this.quizzes.get(b.quiz_id!);
              return qz ? stripQuizForStudent(qz) : undefined;
            })()
          : undefined,
      }));

    return {
      lesson,
      module: parentModule,
      course: parentCourse,
      all_courses: allCourses,
      blocks,
      exercises,
      quizzes,
    };
  }

  async createContentBlock(
    input: ContentBlockUpsertInput,
    audit: AuditContext,
  ): Promise<LessonContentBlock> {
    if (!this.lessons.has(input.lesson_id)) {
      throw new HttpError(404, 'LESSON_NOT_FOUND', 'Dərs tapılmadı.');
    }
    const block: LessonContentBlock = {
      id: crypto.randomUUID(),
      lesson_id: input.lesson_id,
      locale: input.locale,
      block_type: input.block_type,
      sort_order: input.sort_order,
      title: input.title ?? null,
      content: input.content,
      exercise_id: input.exercise_id ?? null,
      quiz_id: input.quiz_id ?? null,
      is_published: input.is_published,
    };
    this.blocks.set(block.id, block);
    this.recordAudit(audit, 'lesson_block.created', 'lesson_content_block', block.id, {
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
    const existing = this.blocks.get(blockId);
    if (!existing) throw new HttpError(404, 'BLOCK_NOT_FOUND', 'Blok tapılmadı.');
    const updated: LessonContentBlock = {
      ...existing,
      ...input,
      title: input.title !== undefined ? input.title ?? null : existing.title,
    };
    this.blocks.set(blockId, updated);
    this.recordAudit(audit, 'lesson_block.updated', 'lesson_content_block', blockId, {});
    return updated;
  }

  async deleteContentBlock(blockId: string, audit: AuditContext): Promise<void> {
    const existing = this.blocks.get(blockId);
    if (!existing) throw new HttpError(404, 'BLOCK_NOT_FOUND', 'Blok tapılmadı.');
    this.blocks.delete(blockId);
    this.recordAudit(audit, 'lesson_block.deleted', 'lesson_content_block', blockId, {
      lesson_id: existing.lesson_id,
    });
  }

  async reorderLessonBlocks(
    lessonId: string,
    orderedIds: string[],
    audit: AuditContext,
  ): Promise<LessonContentBlock[]> {
    const blocks = Array.from(this.blocks.values())
      .filter((b) => b.lesson_id === lessonId)
      .sort((a, b) => a.sort_order - b.sort_order);
    const bMap = new Map(blocks.map((b) => [b.id, b]));
    const validOrder = orderedIds.filter((id) => bMap.has(id));
    for (const b of blocks) {
      if (!validOrder.includes(b.id)) validOrder.push(b.id);
    }
    validOrder.forEach((id, idx) => {
      const b = bMap.get(id)!;
      this.blocks.set(id, { ...b, sort_order: idx + 1 });
    });
    this.recordAudit(audit, 'lesson_block.reordered', 'lesson', lessonId, {
      count: validOrder.length,
    });
    return Array.from(this.blocks.values())
      .filter((b) => b.lesson_id === lessonId)
      .sort((a, b) => a.sort_order - b.sort_order);
  }

  async createExercise(input: ExerciseUpsertInput, audit: AuditContext): Promise<PublicExercise> {
    const id = crypto.randomUUID();
    const exercise: SeedExercise = {
      id,
      lesson_id: input.lesson_id,
      locale: input.locale,
      title: input.title,
      instructions: input.instructions,
      programming_language: input.programming_language,
      starter_code: input.starter_code,
      solution_code: input.solution_code ?? '',
      hints: input.hints,
      execution_mode: input.execution_mode,
      time_limit_ms: input.time_limit_ms,
      max_output_chars: input.max_output_chars,
      test_cases: input.test_cases.map((tc, i) => ({
        id: crypto.randomUUID(),
        exercise_id: id,
        label: tc.label,
        stdin_input: tc.stdin_input,
        expected_stdout: tc.expected_stdout ?? null,
        assertion_code: tc.assertion_code ?? null,
        is_hidden: tc.is_hidden,
        sort_order: tc.sort_order || i + 1,
      })),
    };
    this.exercises.set(id, exercise);
    this.recordAudit(audit, 'exercise.created', 'exercise', id, { lesson_id: input.lesson_id });
    return stripExerciseForStudent(exercise);
  }

  async updateExercise(
    exerciseId: string,
    input: ExercisePatchInput,
    audit: AuditContext,
  ): Promise<PublicExercise & { solution_code?: string }> {
    const existing = this.exercises.get(exerciseId);
    if (!existing) throw new HttpError(404, 'EXERCISE_NOT_FOUND', 'Məşq tapılmadı.');
    const updated: SeedExercise = {
      ...existing,
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.instructions !== undefined ? { instructions: input.instructions } : {}),
      ...(input.programming_language !== undefined
        ? { programming_language: input.programming_language }
        : {}),
      ...(input.starter_code !== undefined ? { starter_code: input.starter_code } : {}),
      ...(input.solution_code !== undefined ? { solution_code: input.solution_code } : {}),
      ...(input.hints !== undefined ? { hints: input.hints } : {}),
      ...(input.execution_mode !== undefined ? { execution_mode: input.execution_mode } : {}),
      ...(input.time_limit_ms !== undefined ? { time_limit_ms: input.time_limit_ms } : {}),
      ...(input.max_output_chars !== undefined
        ? { max_output_chars: input.max_output_chars }
        : {}),
      test_cases: input.test_cases
        ? input.test_cases.map((tc, i) => ({
            id: crypto.randomUUID(),
            exercise_id: exerciseId,
            label: tc.label,
            stdin_input: tc.stdin_input,
            expected_stdout: tc.expected_stdout ?? null,
            assertion_code: tc.assertion_code ?? null,
            is_hidden: tc.is_hidden,
            sort_order: tc.sort_order || i + 1,
          }))
        : existing.test_cases,
    };
    this.exercises.set(exerciseId, updated);
    this.recordAudit(audit, 'exercise.updated', 'exercise', exerciseId, {
      lesson_id: updated.lesson_id,
    });
    return { ...stripExerciseForStudent(updated), solution_code: updated.solution_code };
  }

  async deleteExercise(exerciseId: string, audit: AuditContext): Promise<void> {
    const existing = this.exercises.get(exerciseId);
    if (!existing) throw new HttpError(404, 'EXERCISE_NOT_FOUND', 'Məşq tapılmadı.');
    if (this.exerciseAttempts.some((ea) => ea.exercise_id === exerciseId)) {
      throw new HttpError(
        409,
        'EXERCISE_HAS_ATTEMPTS',
        'Bu məşq üzrə tələbə cəhd tarixçəsi var. Məlumat itkisinin qarşısını almaq üçün məşqi silmək əvəzinə yeniləyin və ya dərsi qaralamaya keçirin.',
      );
    }
    for (const [bid, b] of this.blocks.entries()) {
      if (b.exercise_id === exerciseId) this.blocks.delete(bid);
    }
    this.exercises.delete(exerciseId);
    this.recordAudit(audit, 'exercise.deleted', 'exercise', exerciseId, {
      title: existing.title,
      lesson_id: existing.lesson_id,
    });
  }

  async createQuiz(input: QuizUpsertInput, audit: AuditContext): Promise<AdminQuiz> {
    const quizId = crypto.randomUUID();
    const quiz: AdminQuiz = {
      id: quizId,
      lesson_id: input.lesson_id,
      locale: input.locale,
      title: input.title,
      description: input.description ?? null,
      passing_score_percent: input.passing_score_percent,
      max_attempts: input.max_attempts ?? null,
      status: input.status,
      questions: input.questions.map((q, qi) => {
        const qId = crypto.randomUUID();
        return {
          id: qId,
          quiz_id: quizId,
          question_type: q.question_type,
          prompt: q.prompt,
          code_snippet: q.code_snippet ?? null,
          code_language: q.code_language ?? null,
          explanation: q.explanation ?? null,
          points: q.points,
          sort_order: q.sort_order || qi + 1,
          options: q.options.map((o, oi) => ({
            id: crypto.randomUUID(),
            question_id: qId,
            option_text: o.option_text,
            is_correct: o.is_correct,
            sort_order: o.sort_order || oi + 1,
          })),
        };
      }),
    };
    this.quizzes.set(quizId, quiz);
    this.recordAudit(audit, 'quiz.created', 'quiz', quizId, { lesson_id: input.lesson_id });
    return quiz;
  }

  async updateQuiz(
    quizId: string,
    input: QuizPatchInput,
    audit: AuditContext,
  ): Promise<AdminQuiz> {
    const existing = this.quizzes.get(quizId);
    if (!existing) throw new HttpError(404, 'QUIZ_NOT_FOUND', 'Quiz tapılmadı.');
    if (
      input.questions &&
      this.quizAttempts.some(
        (qa) => qa.quiz_id === quizId && !this.isDemoFixtureUser(qa.student_id),
      )
    ) {
      throw new HttpError(
        409,
        'QUIZ_HAS_ATTEMPTS',
        'Bu quiz üzrə tələbə cavab tarixçəsi var. Sual strukturunu sıfırlamaq əvəzinə yeni quiz yaradın.',
      );
    }

    const updated: AdminQuiz = {
      ...existing,
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
      ...(input.passing_score_percent !== undefined
        ? { passing_score_percent: input.passing_score_percent }
        : {}),
      ...(input.max_attempts !== undefined ? { max_attempts: input.max_attempts } : {}),
      ...(input.status !== undefined ? { status: input.status } : {}),
      questions: input.questions
        ? input.questions.map((q, qi) => {
            const qId = crypto.randomUUID();
            return {
              id: qId,
              quiz_id: quizId,
              question_type: q.question_type,
              prompt: q.prompt,
              code_snippet: q.code_snippet ?? null,
              code_language: q.code_language ?? null,
              explanation: q.explanation ?? null,
              points: q.points,
              sort_order: q.sort_order || qi + 1,
              options: q.options.map((o, oi) => ({
                id: crypto.randomUUID(),
                question_id: qId,
                option_text: o.option_text,
                is_correct: o.is_correct,
                sort_order: o.sort_order || oi + 1,
              })),
            };
          })
        : existing.questions,
    };
    this.quizzes.set(quizId, updated);
    this.recordAudit(audit, 'quiz.updated', 'quiz', quizId, { lesson_id: updated.lesson_id });
    return updated;
  }

  async deleteQuiz(quizId: string, audit: AuditContext): Promise<void> {
    const existing = this.quizzes.get(quizId);
    if (!existing) throw new HttpError(404, 'QUIZ_NOT_FOUND', 'Quiz tapılmadı.');
    if (this.quizAttempts.some((qa) => qa.quiz_id === quizId)) {
      throw new HttpError(
        409,
        'QUIZ_HAS_ATTEMPTS',
        'Bu quiz üzrə tələbə nəticələri var. Tarixçəni qorumaq üçün quizi silmək əvəzinə qaralama/arxiv statusuna keçirin.',
      );
    }
    for (const [bid, b] of this.blocks.entries()) {
      if (b.quiz_id === quizId) this.blocks.delete(bid);
    }
    this.quizzes.delete(quizId);
    this.recordAudit(audit, 'quiz.deleted', 'quiz', quizId, {
      title: existing.title,
      lesson_id: existing.lesson_id,
    });
  }

  async uploadMediaAsset(
    input: MediaUploadInput,
    audit: AuditContext,
  ): Promise<{ bucket: string; path: string; url: string }> {
    const cleanBase64 = input.data_base64.replace(/^data:[^;]+;base64,/, '');
    const buffer = Buffer.from(cleanBase64, 'base64');
    if (buffer.byteLength === 0 || buffer.byteLength > 5 * 1024 * 1024) {
      throw new HttpError(400, 'FILE_TOO_LARGE', 'Şəkil həcmi 5 MB-dan çox ola bilməz.');
    }
    const ext = input.mime_type.split('/')[1] ?? 'png';
    const pathStr = `cms/${Date.now()}-${crypto.randomBytes(3).toString('hex')}.${ext}`;
    const url = `/${input.bucket}/${pathStr}`;
    this.recordAudit(audit, 'media.uploaded', 'storage_object', null, {
      bucket: input.bucket,
      path: pathStr,
      bytes: buffer.byteLength,
    });
    return { bucket: input.bucket, path: pathStr, url };
  }

  // --- Admin Settings & Audit Logs ---
  async getAdminSettings(): Promise<AdminPlatformSettings> {
    return { ...this.settings };
  }

  async updateAdminSettings(
    input: PlatformSettingsUpdateInput,
    audit: AuditContext,
  ): Promise<AdminPlatformSettings> {
    const enabled = input.whatsapp_button_enabled && Boolean(input.whatsapp_phone);
    this.settings = {
      academy_name: input.academy_name,
      academy_tagline: input.academy_tagline,
      logo_storage_path: input.logo_storage_path ?? null,
      admin_login_email: input.admin_login_email || this.settings.admin_login_email || 'koderaaz@gmail.com',
      contact_email: input.contact_email ?? null,
      email_sender_name: input.email_sender_name || 'Kodera Academy',
      website_domain: input.website_domain ?? null,
      whatsapp_button_enabled: enabled,
      whatsapp_phone: enabled ? input.whatsapp_phone ?? null : null,
      raw_whatsapp_button_enabled: input.whatsapp_button_enabled,
      raw_whatsapp_phone: input.whatsapp_phone ?? null,
      whatsapp_button_label: input.whatsapp_button_label,
      whatsapp_message_template: input.whatsapp_message_template,
      alternative_contact_text: input.alternative_contact_text ?? null,
      registration_enabled: input.registration_enabled,
      default_public_modules_count: input.default_public_modules_count,
      email_provider_configured: false,
      email_provider_mode: 'local_sandbox_unconfigured',
      updated_by: audit.actorId,
      updated_at: new Date().toISOString(),
    };
    this.recordAudit(audit, 'settings.updated', 'platform_settings', null, {
      whatsapp_button_enabled: input.whatsapp_button_enabled,
      registration_enabled: input.registration_enabled,
    });
    return { ...this.settings };
  }

  async listAuditLogs(limitOrFilter: number | AuditLogFilter = 100): Promise<AuditLogEntry[]> {
    const filter: AuditLogFilter =
      typeof limitOrFilter === 'number' ? { limit: limitOrFilter } : limitOrFilter;
    const limit = filter.limit ?? 100;
    const actor = filter.actor?.trim().toLowerCase();
    const search = filter.search?.trim().toLowerCase();

    return this.auditLogs
      .filter((log) => {
        if (filter.action && filter.action !== 'all' && log.action !== filter.action) return false;
        if (
          filter.entityType &&
          filter.entityType !== 'all' &&
          log.entity_type !== filter.entityType
        ) {
          return false;
        }
        if (filter.fromDate && log.created_at < `${filter.fromDate}T00:00:00.000Z`) return false;
        if (filter.toDate && log.created_at > `${filter.toDate}T23:59:59.999Z`) return false;
        if (actor && actor !== 'all') {
          const emailMatch = (log.actor_email ?? '').toLowerCase().includes(actor);
          const idMatch = (log.actor_id ?? '').toLowerCase() === actor;
          if (!emailMatch && !idMatch) return false;
        }
        if (search) {
          return (
            log.action.toLowerCase().includes(search) ||
            log.entity_type.toLowerCase().includes(search) ||
            (log.actor_email ?? '').toLowerCase().includes(search) ||
            JSON.stringify(log.metadata ?? {}).toLowerCase().includes(search)
          );
        }
        return true;
      })
      .slice(0, limit);
  }
}
