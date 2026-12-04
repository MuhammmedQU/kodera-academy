// Shared domain types aligned 1:1 with Kodera PostgreSQL schema (Phase 2)

export type AppRole = 'student' | 'admin';
export type AccountStatus = 'pending' | 'active' | 'rejected' | 'suspended' | 'archived';
export type ApplicationStatus = 'pending' | 'approved' | 'rejected';
export type ApplicationStatusCode = 'PENDING' | 'APPROVED' | 'REJECTED';
export type CourseDifficulty = 'beginner' | 'intermediate' | 'advanced';
export type ContentStatus = 'draft' | 'published' | 'archived';
export type EnrollmentStatus = 'active' | 'revoked' | 'completed';
export type ProgressStatus = 'not_started' | 'in_progress' | 'completed';
export type AttemptStatus = 'passed' | 'failed' | 'error' | 'timeout';
export type ExerciseExecutionMode = 'pyodide_worker' | 'sqlite_worker' | 'static_review';
export type QuizQuestionType = 'single_choice' | 'multiple_choice' | 'true_false';
export type CodeDraftScope = 'python_sandbox' | 'sql_playground' | 'lesson_exercise' | 'project';
export type ProjectProgressStatus =
  | 'not_started'
  | 'in_progress'
  | 'submitted'
  | 'needs_revision'
  | 'completed';
export type ProjectVerificationSource =
  | 'none'
  | 'client_reported'
  | 'server_sql_verified'
  | 'teacher_approved';

export interface StudentCodeDraft {
  id: string;
  student_id: string;
  scope_type: CodeDraftScope;
  scope_key: string;
  language: 'python' | 'sql';
  code: string;
  stdin_text: string | null;
  dataset_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface SqlExerciseAttemptRecord {
  id: string;
  student_id: string;
  exercise_slug: string;
  dataset_id: string;
  submitted_sql: string;
  status: AttemptStatus;
  is_passed: boolean;
  server_verified: boolean;
  rows_affected: number;
  error_message: string | null;
  validation_summary: string | null;
  execution_time_ms: number | null;
  created_at: string;
}

export interface StudentSqlExercisesSummary {
  solved_exercise_ids: string[];
  total_exercises: number;
  recent_attempts: SqlExerciseAttemptRecord[];
}

export interface ProjectTestEvidenceItem {
  label: string;
  passed: boolean;
  error?: string | null;
}

export interface StudentProjectProgressRow {
  id: string;
  student_id: string;
  project_slug: string;
  validation_mode: 'auto_tests' | 'hybrid' | 'teacher_review';
  status: ProjectProgressStatus;
  saved_code: string;
  submitted_code: string | null;
  checked_steps: number[];
  repo_url: string | null;
  student_notes: string | null;
  passed_tests: number;
  total_tests: number;
  last_test_status: AttemptStatus | null;
  test_evidence: ProjectTestEvidenceItem[];
  verification_source: ProjectVerificationSource;
  server_verified: boolean;
  last_run_at: string | null;
  submitted_at: string | null;
  teacher_feedback: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdminProjectSubmissionView {
  submission: StudentProjectProgressRow;
  student: {
    id: string;
    full_name: string;
    email: string;
    account_status: AccountStatus;
  };
  project: {
    slug: string;
    title: string;
    difficulty: CourseDifficulty;
    language: 'python' | 'sql' | 'python_sql';
    validation_mode: 'auto_tests' | 'hybrid' | 'teacher_review';
  };
  reviewer_name?: string | null;
}

export type ContentBlockType =
  | 'heading'
  | 'paragraph'
  | 'image'
  | 'code'
  | 'explanation'
  | 'example'
  | 'note'
  | 'warning'
  | 'exercise'
  | 'quiz'
  | 'summary';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  learning_goals: string | null;
  avatar_url: string | null;
  preferred_locale: string;
  account_status: AccountStatus;
  archived_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: string;
  user_id: string;
  reference_code: string;
  status: ApplicationStatus;
  submitted_at: string;
  reviewed_by: string | null;
  reviewed_at: string | null;
  rejection_reason: string | null;
  created_at: string;
  updated_at: string;
}

export interface ApplicationNote {
  id: string;
  application_id: string;
  author_id: string | null;
  author_name?: string | null;
  note: string;
  created_at: string;
}

export interface AuthSessionUser {
  profile: Profile;
  roles: AppRole[];
  isAdmin: boolean;
  isActiveStudent: boolean;
  application: Application | null;
  application_history?: Application[];
}

export type EmailProviderMode =
  | 'custom_smtp'
  | 'supabase_auth_default'
  | 'local_sandbox_unconfigured';

export interface PublicPlatformSettings {
  academy_name: string;
  academy_tagline: string;
  logo_storage_path: string | null;
  contact_email: string | null;
  email_sender_name?: string;
  website_domain?: string | null;
  whatsapp_button_enabled: boolean;
  whatsapp_phone: string | null;
  whatsapp_button_label: string;
  whatsapp_message_template: string;
  alternative_contact_text: string | null;
  registration_enabled: boolean;
  default_public_modules_count: number;
}

export interface AdminPlatformSettings extends PublicPlatformSettings {
  admin_login_email: string;
  email_sender_name: string;
  website_domain: string | null;
  raw_whatsapp_button_enabled: boolean;
  raw_whatsapp_phone: string | null;
  email_provider_configured: boolean;
  email_provider_mode: EmailProviderMode;
  updated_by: string | null;
  updated_at: string;
}

export interface Course {
  id: string;
  slug: string;
  locale: string;
  title: string;
  subtitle: string | null;
  description: string;
  learning_objectives: string[];
  target_audience: string | null;
  programming_language: string;
  difficulty: CourseDifficulty;
  estimated_duration_minutes: number;
  cover_image_path: string | null;
  sort_order: number;
  status: ContentStatus;
  is_published: boolean;
  published_at: string | null;
  archived_at: string | null;
  created_at: string;
  updated_at: string;
  public_module_count?: number;
  total_module_count?: number;
  total_lesson_count?: number;
  first_public_lesson_slug?: string | null;
}

export interface ModuleItem {
  id: string;
  course_id: string;
  slug: string;
  title: string;
  description: string | null;
  sort_order: number;
  is_public: boolean;
  status: ContentStatus;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  lesson_count?: number;
  published_lesson_count?: number;
}

export interface LessonItem {
  id: string;
  module_id: string;
  slug: string;
  title: string;
  summary: string | null;
  estimated_minutes: number;
  sort_order: number;
  status: ContentStatus;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface CurriculumOutlineLesson {
  id: string;
  slug: string | null;
  title: string;
  sort_order: number;
  estimated_minutes: number;
  progress_status?: ProgressStatus;
}

export interface CurriculumOutlineModule {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  sort_order: number;
  is_public: boolean;
  can_access: boolean;
  lessons: CurriculumOutlineLesson[];
}

export interface LessonContentBlock {
  id: string;
  lesson_id: string;
  locale: string;
  block_type: ContentBlockType;
  sort_order: number;
  title: string | null;
  content: Record<string, unknown>;
  exercise_id: string | null;
  quiz_id: string | null;
  is_published: boolean;
  exercise?: PublicExercise;
  quiz?: PublicQuiz;
}

export interface ExerciseTestCase {
  id: string;
  exercise_id: string;
  label: string;
  stdin_input: string;
  expected_stdout: string | null;
  assertion_code: string | null;
  is_hidden: boolean;
  sort_order: number;
}

export interface PublicExercise {
  id: string;
  lesson_id: string;
  locale: string;
  title: string;
  instructions: string;
  programming_language: string;
  starter_code: string;
  hints: string[];
  execution_mode: ExerciseExecutionMode;
  time_limit_ms: number;
  max_output_chars: number;
  test_cases: ExerciseTestCase[];
}

export interface PublicQuizOption {
  id: string;
  question_id: string;
  option_text: string;
  sort_order: number;
}

export interface PublicQuizQuestion {
  id: string;
  quiz_id: string;
  question_type: QuizQuestionType;
  prompt: string;
  code_snippet: string | null;
  code_language: string | null;
  points: number;
  sort_order: number;
  options: PublicQuizOption[];
}

export interface PublicQuiz {
  id: string;
  lesson_id: string;
  locale: string;
  title: string;
  description: string | null;
  passing_score_percent: number;
  max_attempts: number | null;
  questions: PublicQuizQuestion[];
}

export interface AdminQuizOption extends PublicQuizOption {
  is_correct: boolean;
}

export interface AdminQuizQuestion extends Omit<PublicQuizQuestion, 'options'> {
  explanation: string | null;
  options: AdminQuizOption[];
}

export interface AdminQuiz extends Omit<PublicQuiz, 'questions'> {
  status: ContentStatus;
  questions: AdminQuizQuestion[];
}

export interface QuizSubmissionFeedback {
  question_id: string;
  is_correct: boolean;
  points_awarded: number;
  explanation: string | null;
}

export interface QuizAttemptResult {
  attempt_id: string;
  attempt_number: number;
  earned_points: number;
  total_points: number;
  score_percent: number;
  is_passed: boolean;
  feedback: QuizSubmissionFeedback[];
}

export interface QuizAttemptSummary {
  id: string;
  student_id: string;
  quiz_id: string;
  quiz_title?: string;
  attempt_number: number;
  earned_points: number;
  total_points: number;
  score_percent: number;
  is_passed: boolean;
  submitted_at: string;
}

export interface ExerciseAttemptSummary {
  id: string;
  student_id: string;
  exercise_id: string;
  exercise_title?: string;
  submitted_code: string;
  status: AttemptStatus;
  passed_tests: number;
  total_tests: number;
  stdout: string | null;
  stderr: string | null;
  execution_time_ms: number | null;
  created_at: string;
}

export interface Enrollment {
  id: string;
  student_id: string;
  course_id: string;
  status: EnrollmentStatus;
  assigned_by: string | null;
  assigned_at: string;
  revoked_by: string | null;
  revoked_at: string | null;
  revoke_reason: string | null;
  completed_at: string | null;
  course?: Course;
  student_name?: string;
  student_email?: string;
  completed_lessons?: number;
  total_lessons?: number;
  progress_percent?: number;
}

export interface LessonProgressRecord {
  id: string;
  student_id: string;
  course_id: string;
  lesson_id: string;
  status: ProgressStatus;
  started_at: string;
  completed_at: string | null;
  last_accessed_at: string;
}

export interface StudentVisitedLessonSummary {
  lesson_id: string;
  lesson_slug: string;
  lesson_title: string;
  module_title: string;
  course_id: string;
  course_slug: string;
  course_title: string;
  status: ProgressStatus;
  last_accessed_at: string;
}

export interface StudentCourseWithProgress {
  enrollment: Enrollment;
  course: Course;
  total_lessons: number;
  completed_lessons: number;
  in_progress_lessons?: number;
  progress_percent: number;
  next_lesson_slug: string | null;
  next_lesson_title: string | null;
  next_lesson_module_title?: string | null;
  last_visited_lesson_slug?: string | null;
  last_visited_lesson_title?: string | null;
  last_visited_at?: string | null;
}

export interface StudentLearningStats {
  enrolled_courses: number;
  completed_courses: number;
  completed_lessons: number;
  total_lessons: number;
  overall_progress_percent: number;
  completed_study_minutes: number;
  quizzes_passed: number;
  total_quizzes: number;
  average_quiz_score: number | null;
  exercises_passed: number;
  total_exercises: number;
  pending_assignments_count: number;
  saved_drafts_count?: number;
  sql_exercises_solved?: number;
  total_sql_exercises?: number;
  projects_started?: number;
  projects_submitted?: number;
  projects_needs_revision?: number;
  projects_completed?: number;
  projects_client_reported?: number;
  total_projects?: number;
}

export interface StudentRecommendedLesson {
  lesson_id: string;
  lesson_slug: string;
  lesson_title: string;
  module_title: string;
  course_id: string;
  course_slug: string;
  course_title: string;
  estimated_minutes: number;
  reason: 'resume_in_progress' | 'next_incomplete';
}

export interface StudentUnfinishedQuiz {
  quiz_id: string;
  quiz_title: string;
  passing_score_percent: number;
  best_score_percent: number | null;
  attempts_count: number;
  lesson_id: string;
  lesson_slug: string;
  lesson_title: string;
  course_slug: string;
  course_title: string;
}

export interface StudentUnfinishedExercise {
  exercise_id: string;
  exercise_title: string;
  programming_language: string;
  attempts_count: number;
  last_status: AttemptStatus | null;
  lesson_id: string;
  lesson_slug: string;
  lesson_title: string;
  course_slug: string;
  course_title: string;
}

export interface StudentPendingAssignment {
  id: string;
  title: string;
  course_slug: string;
  course_title: string;
  project_slug?: string;
  due_at: string | null;
  status: 'pending' | 'submitted' | 'needs_revision';
  teacher_feedback?: string | null;
}

export interface StudentRoadmapModule {
  module_id: string;
  module_title: string;
  sort_order: number;
  total_lessons: number;
  completed_lessons: number;
  progress_percent: number;
  status: 'completed' | 'in_progress' | 'upcoming';
  next_lesson_slug: string | null;
  next_lesson_title: string | null;
}

export interface StudentCourseRoadmap {
  course_id: string;
  course_slug: string;
  course_title: string;
  programming_language: string;
  total_lessons: number;
  completed_lessons: number;
  progress_percent: number;
  modules: StudentRoadmapModule[];
}

export interface StudentRecentActivityItem {
  id: string;
  type:
    | 'lesson_completed'
    | 'lesson_visited'
    | 'quiz_submitted'
    | 'exercise_attempted'
    | 'sql_exercise_attempted'
    | 'project_updated'
    | 'project_submitted'
    | 'project_reviewed'
    | 'project_completed';
  title: string;
  subtitle: string;
  course_slug: string;
  lesson_slug: string | null;
  project_slug?: string | null;
  target_path?: string | null;
  status_label: string;
  status_variant: 'success' | 'brand' | 'amber' | 'danger' | 'neutral';
  occurred_at: string;
}

export interface StudentLastOpenedProjectSummary {
  project_slug: string;
  project_title: string;
  difficulty: CourseDifficulty;
  status: ProjectProgressStatus;
  verification_source: ProjectVerificationSource;
  server_verified: boolean;
  passed_tests: number;
  total_tests: number;
  teacher_feedback: string | null;
  updated_at: string;
}

export interface StudentLearningPlan {
  next_recommended_lesson: StudentRecommendedLesson | null;
  unfinished_quizzes: StudentUnfinishedQuiz[];
  unfinished_exercises: StudentUnfinishedExercise[];
  pending_assignments: StudentPendingAssignment[];
  roadmap: StudentCourseRoadmap[];
}

export interface StudentProgressOverview {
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
  stats: StudentLearningStats;
  last_visited_lesson: StudentVisitedLessonSummary | null;
  last_opened_project?: StudentLastOpenedProjectSummary | null;
  saved_drafts?: StudentCodeDraft[];
  sql_solved_exercise_ids?: string[];
  project_submissions?: StudentProjectProgressRow[];
  learning_plan: StudentLearningPlan;
  recent_activity: StudentRecentActivityItem[];
}

export interface LessonViewPayload {
  course: Course;
  module: ModuleItem;
  lesson: LessonItem;
  blocks: LessonContentBlock[];
  prev_lesson: { slug: string | null; title: string; is_locked: boolean } | null;
  next_lesson: { slug: string | null; title: string; is_locked: boolean } | null;
  is_last_public_lesson: boolean;
  is_enrolled: boolean;
  progress_status: ProgressStatus;
  previous_quiz_attempts: Record<string, QuizAttemptSummary[]>;
  previous_exercise_attempts: Record<string, ExerciseAttemptSummary[]>;
}

export interface AuditLogEntry {
  id: string;
  actor_id: string | null;
  actor_email?: string | null;
  actor_role: 'admin' | 'system';
  action: string;
  entity_type: string;
  entity_id: string | null;
  metadata: Record<string, unknown>;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface AdminRecentStudentSummary {
  id: string;
  full_name: string;
  email: string;
  account_status: AccountStatus;
  created_at: string;
}

export interface AdminRecentApplicationSummary {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  reference_code: string;
  status: ApplicationStatus;
  submitted_at: string;
}

export interface AdminDashboardStats {
  total_registered_users: number;
  pending_applications: number;
  approved_applications: number;
  rejected_applications: number;
  active_students: number;
  suspended_accounts: number;
  suspended_students: number;
  active_enrollments: number;
  completed_enrollments?: number;
  revoked_enrollments?: number;
  published_courses: number;
  draft_courses?: number;
  total_courses: number;
  total_modules: number;
  published_lessons: number;
  total_lessons: number;
  completed_lessons: number;
  pending_project_reviews?: number;
  recent_audit_logs: AuditLogEntry[];
  recent_students?: AdminRecentStudentSummary[];
  recent_applications?: AdminRecentApplicationSummary[];
  service_role_write_ready?: boolean;
}

export interface AdminApplicationView {
  application: Application;
  profile: Profile;
  notes: ApplicationNote[];
  prior_applications_count?: number;
  all_applications?: Application[];
  notification_delivery?: {
    in_app_notified: boolean;
    email_sent: boolean;
    email_note: string;
  };
}

export interface AdminStudentView {
  profile: Profile;
  roles: AppRole[];
  application: Application | null;
  enrollments: Enrollment[];
  completed_lessons_count: number;
  total_assigned_lessons_count?: number;
  last_activity_at?: string | null;
}

export interface AdminStudentDetailView extends AdminStudentView {
  all_applications: Application[];
  lesson_progress: Array<{
    lesson_id: string;
    lesson_title: string;
    lesson_slug: string;
    course_id: string;
    course_title: string;
    course_slug: string;
    status: ProgressStatus;
    completed_at: string | null;
    last_accessed_at: string;
  }>;
  quiz_attempts: QuizAttemptSummary[];
  exercise_attempts: ExerciseAttemptSummary[];
}

export interface AdminCourseHierarchyOption {
  id: string;
  title: string;
  slug: string;
  programming_language: string;
  modules: Array<{
    id: string;
    title: string;
    slug: string;
    sort_order: number;
    is_public: boolean;
  }>;
}

export interface AdminLessonEditorPayload {
  lesson: LessonItem;
  module?: ModuleItem;
  course?: Course;
  all_courses?: AdminCourseHierarchyOption[];
  blocks: LessonContentBlock[];
  exercises: Array<PublicExercise & { solution_code?: string; status?: ContentStatus }>;
  quizzes: AdminQuiz[];
}
