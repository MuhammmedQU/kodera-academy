export type SqlDatasetId = 'academy_demo' | 'ecommerce_demo' | 'company_demo' | 'library_demo';

export type ProjectDifficulty = 'beginner' | 'intermediate' | 'advanced';
export type ProjectLanguage = 'python' | 'sql' | 'python_sql';
export type ProjectValidationMode = 'auto_tests' | 'hybrid' | 'teacher_review';
export type ProjectStatus = 'not_started' | 'in_progress' | 'submitted' | 'needs_revision' | 'completed';
export type ProjectVerificationSource =
  | 'none'
  | 'client_reported'
  | 'server_sql_verified'
  | 'teacher_approved';

export interface ProjectPythonTestCase {
  id: string;
  label: string;
  stdin_input: string;
  expected_stdout: string | null;
  assertion_code: string | null;
}

export interface ProjectSqlCheck {
  id: string;
  label: string;
  /** SQL query executed against the isolated SQLite database after running student SQL. */
  verificationQuery: string;
  minRows?: number;
  expectedExactValue?: string | number;
  requiredPatterns?: Array<{
    pattern: string;
    messageAz: string;
  }>;
}

export interface ProjectDefinition {
  id: string;
  slug: string;
  order: number;
  title: string;
  difficulty: ProjectDifficulty;
  language: ProjectLanguage;
  topics: string[];
  estimatedHours: number;
  shortDescription: string;
  learningObjectives: string[];
  requiredConcepts: string[];
  functionalRequirements: string[];
  steps: string[];
  expectedBehavior: string;
  acceptanceCriteria: string[];
  bonusChallenges: string[];
  /** Progressive hints revealed one-by-one; NEVER includes complete solutions. */
  hints: string[];
  validationMode: ProjectValidationMode;
  editorLanguage: 'python' | 'sql';
  starterCode: string;
  defaultStdin?: string;
  /** Optional SQL Playground dataset recommendation for SQL / Python+SQL projects. */
  recommendedSqlDataset?: SqlDatasetId;
  /** Deterministic browser Python test cases executed inside Pyodide Web Worker. */
  pythonTestCases?: ProjectPythonTestCase[];
  /** Deterministic browser SQL checks executed inside isolated sql.js Web Worker. */
  sqlChecks?: ProjectSqlCheck[];
  /** Clear explanation of what runs in-browser vs what a teacher reviews for hybrid/teacher_review projects. */
  runtimeNote?: string;
}

export interface StudentProjectProgressRecord {
  id?: string;
  projectSlug: string;
  status: ProjectStatus;
  savedCode: string;
  submittedCode?: string | null;
  checkedSteps: number[];
  repoUrl: string;
  studentNotes: string;
  passedTests: number;
  totalTests: number;
  lastTestStatus: 'passed' | 'failed' | 'error' | 'timeout' | null;
  verificationSource?: ProjectVerificationSource;
  serverVerified?: boolean;
  lastRunAt: string | null;
  submittedAt: string | null;
  teacherFeedback?: string | null;
  reviewedBy?: string | null;
  reviewedAt?: string | null;
  completedAt: string | null;
  updatedAt: string;
}

export const PROJECT_DIFFICULTY_LABELS: Record<ProjectDifficulty, string> = {
  beginner: 'Başlanğıc',
  intermediate: 'Orta',
  advanced: 'İrəli',
};

export const PROJECT_LANGUAGE_LABELS: Record<ProjectLanguage, string> = {
  python: 'Python',
  sql: 'SQL',
  python_sql: 'Python + SQL',
};

export const PROJECT_VALIDATION_LABELS: Record<ProjectValidationMode, string> = {
  auto_tests: 'Avtomatik testlər',
  hybrid: 'Avtomatik testlər + Müəllim yoxlaması',
  teacher_review: 'Müəllim yoxlaması',
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  not_started: 'Başlanmayıb',
  in_progress: 'Davam edir',
  submitted: 'Göndərilib',
  needs_revision: 'Düzəliş tələb olunur',
  completed: 'Tamamlanıb',
};

export const PROJECT_VERIFICATION_LABELS: Record<ProjectVerificationSource, string> = {
  none: 'Yoxlanılmayıb',
  client_reported: 'Brauzer nəticəsi (müəllim təsdiqi gözləyir)',
  server_sql_verified: 'Server SQL təsdiqli',
  teacher_approved: 'Müəllim tərəfindən təsdiqlənib',
};
