import type {
  AdminApplicationView,
  AdminDashboardStats,
  AdminLessonEditorPayload,
  AdminPlatformSettings,
  AdminQuiz,
  AdminStudentDetailView,
  AdminStudentView,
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
  QuizAttemptResult,
  QuizAttemptSummary,
  StudentCourseWithProgress,
} from '../../src/shared/types/domain.js';
import type {
  ApplicationReviewInput,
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
  QuizPatchInput,
  QuizSubmitInput,
  QuizUpsertInput,
  ReapplyInput,
  RegisterInput,
} from './types.js';

export interface AuditContext {
  actorId: string | null;
  actorRole: 'admin' | 'system';
  ipAddress: string | null;
  userAgent: string | null;
}

export interface AuditLogFilter {
  limit?: number;
  action?: string;
  entityType?: string;
  actor?: string;
  fromDate?: string;
  toDate?: string;
  search?: string;
}

export interface KoderaRepository {
  // Rate limiting
  checkRateLimit(
    bucketKey: string,
    action: string,
    windowSeconds: number,
    maxRequests: number,
  ): Promise<boolean>;

  // Auth & session
  resolveUserByToken(token: string): Promise<AuthSessionUser | null>;
  registerStudent(
    input: RegisterInput,
    meta: { ipAddress: string; userAgent: string },
  ): Promise<{
    access_token?: string;
    requires_email_verification: boolean;
    reference_code: string;
    user?: AuthSessionUser;
  }>;
  reapplyApplication(
    userId: string,
    input: ReapplyInput,
    meta: { ipAddress: string; userAgent: string },
  ): Promise<{
    reference_code: string;
    user: AuthSessionUser;
  }>;
  loginWithOAuthSandbox?(
    input: OAuthSandboxInput,
    meta: { ipAddress: string; userAgent: string },
  ): Promise<{
    access_token: string;
    user: AuthSessionUser;
    is_new_registration: boolean;
    linked_existing_account: boolean;
  }>;
  loginSandbox?(
    email: string,
    password: string,
  ): Promise<{ access_token: string; user: AuthSessionUser }>;
  loginWithPassword?(
    email: string,
    password: string,
    mode: 'student' | 'admin',
  ): Promise<{ access_token: string; user: AuthSessionUser }>;
  reconcileStudentLogin?(
    email: string,
    password: string,
  ): Promise<{ reconciled: boolean; user: AuthSessionUser }>;
  logoutSandbox?(token: string): Promise<void>;
  requestPasswordReset(email: string): Promise<void>;
  resendVerificationEmail(email: string): Promise<void>;

  // Public read
  getPublicSettings(): Promise<PublicPlatformSettings>;
  listPublishedCourses(): Promise<Course[]>;
  getCourseBySlug(
    slug: string,
    viewer: AuthSessionUser | null,
    accessToken?: string,
  ): Promise<{
    course: Course;
    outline: CurriculumOutlineModule[];
    is_enrolled: boolean;
  } | null>;
  getLessonView(
    courseSlug: string,
    lessonSlug: string,
    viewer: AuthSessionUser | null,
    accessToken?: string,
  ): Promise<
    | { status: 'ok'; payload: LessonViewPayload }
    | { status: 'not_found' }
    | { status: 'forbidden'; course: Course; moduleTitle: string }
  >;

  // Student operations
  listStudentCourses(studentId: string, accessToken?: string): Promise<StudentCourseWithProgress[]>;
  getStudentProgressOverview(
    studentId: string,
    accessToken?: string,
  ): Promise<{
    courses: StudentCourseWithProgress[];
    completed_lessons: Array<{
      lesson_id: string;
      lesson_title: string;
      lesson_slug: string;
      course_slug: string;
      course_title: string;
      completed_at: string;
    }>;
    quiz_attempts: QuizAttemptSummary[];
    exercise_attempts: ExerciseAttemptSummary[];
  }>;
  upsertLessonProgress(
    studentId: string,
    lessonId: string,
    input: LessonProgressUpdateInput,
  ): Promise<LessonProgressRecord>;
  recordExerciseAttempt(
    studentId: string,
    exerciseId: string,
    input: ExerciseAttemptCreateInput,
  ): Promise<ExerciseAttemptSummary>;
  submitQuizAttempt(
    studentId: string,
    quizId: string,
    input: QuizSubmitInput,
    accessToken?: string,
  ): Promise<QuizAttemptResult>;
  updateOwnProfile(
    studentId: string,
    input: ProfileUpdateInput,
    accessToken?: string,
  ): Promise<Profile>;

  // Admin operations
  getAdminStats(accessToken?: string): Promise<AdminDashboardStats>;
  listApplications(
    filter?: { status?: string; search?: string; fromDate?: string; toDate?: string },
    accessToken?: string,
  ): Promise<AdminApplicationView[]>;
  reviewApplication(
    applicationId: string,
    input: ApplicationReviewInput,
    audit: AuditContext,
    accessToken?: string,
  ): Promise<AdminApplicationView>;
  addApplicationNote(
    applicationId: string,
    note: string,
    audit: AuditContext,
  ): Promise<ApplicationNote>;

  listStudents(
    filter?: { status?: string; search?: string; courseId?: string },
    accessToken?: string,
  ): Promise<AdminStudentView[]>;
  getStudentDetail(studentId: string, accessToken?: string): Promise<AdminStudentDetailView>;
  updateStudentAccountStatus(
    studentId: string,
    accountStatus: 'active' | 'suspended',
    reason: string | undefined,
    audit: AuditContext,
  ): Promise<Profile>;

  listEnrollments(
    filter?: { studentId?: string; courseId?: string; status?: string },
    accessToken?: string,
  ): Promise<Enrollment[]>;
  assignCoursesToStudent(
    studentId: string,
    courseIds: string[],
    audit: AuditContext,
  ): Promise<Enrollment[]>;
  revokeEnrollment(
    enrollmentId: string,
    reason: string | undefined,
    audit: AuditContext,
  ): Promise<Enrollment>;

  // Admin CMS
  listAllCourses(accessToken?: string): Promise<Course[]>;
  createCourse(input: CourseUpsertInput, audit: AuditContext): Promise<Course>;
  updateCourse(
    courseId: string,
    input: Partial<CourseUpsertInput>,
    audit: AuditContext,
  ): Promise<Course>;
  deleteCourse(courseId: string, audit: AuditContext): Promise<void>;

  listCourseModules(courseId: string, accessToken?: string): Promise<ModuleItem[]>;
  createModule(input: ModuleUpsertInput, audit: AuditContext): Promise<ModuleItem>;
  updateModule(
    moduleId: string,
    input: Partial<ModuleUpsertInput>,
    audit: AuditContext,
  ): Promise<ModuleItem>;
  deleteModule(moduleId: string, audit: AuditContext): Promise<void>;
  reorderCourseModules(
    courseId: string,
    orderedIds: string[],
    audit: AuditContext,
  ): Promise<ModuleItem[]>;

  listModuleLessons(moduleId: string, accessToken?: string): Promise<LessonItem[]>;
  createLesson(input: LessonUpsertInput, audit: AuditContext): Promise<LessonItem>;
  updateLesson(
    lessonId: string,
    input: Partial<LessonUpsertInput>,
    audit: AuditContext,
  ): Promise<LessonItem>;
  deleteLesson(lessonId: string, audit: AuditContext): Promise<void>;
  reorderModuleLessons(
    moduleId: string,
    orderedIds: string[],
    audit: AuditContext,
  ): Promise<LessonItem[]>;

  listLessonBlocksAdmin(
    lessonId: string,
    accessToken?: string,
  ): Promise<AdminLessonEditorPayload>;
  createContentBlock(
    input: ContentBlockUpsertInput,
    audit: AuditContext,
  ): Promise<LessonContentBlock>;
  updateContentBlock(
    blockId: string,
    input: Partial<ContentBlockUpsertInput>,
    audit: AuditContext,
  ): Promise<LessonContentBlock>;
  deleteContentBlock(blockId: string, audit: AuditContext): Promise<void>;
  reorderLessonBlocks(
    lessonId: string,
    orderedIds: string[],
    audit: AuditContext,
  ): Promise<LessonContentBlock[]>;

  createExercise(input: ExerciseUpsertInput, audit: AuditContext): Promise<PublicExercise>;
  updateExercise(
    exerciseId: string,
    input: ExercisePatchInput,
    audit: AuditContext,
  ): Promise<PublicExercise & { solution_code?: string }>;
  deleteExercise(exerciseId: string, audit: AuditContext): Promise<void>;

  createQuiz(input: QuizUpsertInput, audit: AuditContext): Promise<AdminQuiz>;
  updateQuiz(quizId: string, input: QuizPatchInput, audit: AuditContext): Promise<AdminQuiz>;
  deleteQuiz(quizId: string, audit: AuditContext): Promise<void>;

  uploadMediaAsset(
    input: MediaUploadInput,
    audit: AuditContext,
  ): Promise<{ bucket: string; path: string; url: string }>;

  // Admin settings & audit logs
  getAdminSettings(accessToken?: string): Promise<AdminPlatformSettings>;
  updateAdminSettings(
    input: PlatformSettingsUpdateInput,
    audit: AuditContext,
  ): Promise<AdminPlatformSettings>;
  listAuditLogs(
    limitOrFilter?: number | AuditLogFilter,
    accessToken?: string,
  ): Promise<AuditLogEntry[]>;
}
