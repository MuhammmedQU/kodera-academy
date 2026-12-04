import type {
  ProjectStatus,
  ProjectVerificationSource,
  StudentProjectProgressRecord,
} from '@shared/content/projects/types';
import type {
  ProjectTestEvidenceItem,
  StudentProjectProgressRow,
} from '@shared/types/domain';
import { apiRequest } from '@/lib/apiClient';

const STORAGE_PREFIX = 'kodera_student_projects_v1:';
const MAX_CODE_CHARS = 50_000;
const MAX_NOTES_CHARS = 4_000;

function getStorageKey(studentId?: string | null): string | null {
  if (!studentId) return null;
  return `${STORAGE_PREFIX}${studentId}`;
}

export function validateOptionalHttpsRepoUrl(raw: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) return { valid: true, normalized: '' };
  if (trimmed.length > 500) {
    return { valid: false, normalized: trimmed, error: 'Keçid 500 simvoldan uzun ola bilməz.' };
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return {
        valid: false,
        normalized: trimmed,
        error: 'Yalnız təhlükəsiz https:// keçidlərinə icazə verilir (məs., https://github.com/...).',
      };
    }
    return { valid: true, normalized: parsed.toString() };
  } catch {
    return {
      valid: false,
      normalized: trimmed,
      error: 'Keçid formatı yanlışdır. Nümunə: https://github.com/istifadeci/layihe',
    };
  }
}

export function mapProjectRowToRecord(
  row: StudentProjectProgressRow,
): StudentProjectProgressRecord {
  return {
    id: row.id,
    projectSlug: row.project_slug,
    status: row.status,
    savedCode: row.saved_code ?? '',
    submittedCode: row.submitted_code ?? null,
    checkedSteps: Array.isArray(row.checked_steps) ? row.checked_steps : [],
    repoUrl: row.repo_url ?? '',
    studentNotes: row.student_notes ?? '',
    passedTests: row.passed_tests ?? 0,
    totalTests: row.total_tests ?? 0,
    lastTestStatus: row.last_test_status ?? null,
    verificationSource: row.verification_source ?? 'none',
    serverVerified: Boolean(row.server_verified),
    lastRunAt: row.last_run_at ?? null,
    submittedAt: row.submitted_at ?? null,
    teacherFeedback: row.teacher_feedback ?? null,
    reviewedBy: row.reviewed_by ?? null,
    reviewedAt: row.reviewed_at ?? null,
    completedAt: row.completed_at ?? null,
    updatedAt: row.updated_at,
  };
}

export function readAllStudentProjectProgress(
  studentId?: string | null,
): Record<string, StudentProjectProgressRecord> {
  const key = getStorageKey(studentId);
  if (!key || typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Partial<StudentProjectProgressRecord>>;
    if (!parsed || typeof parsed !== 'object') return {};

    const clean: Record<string, StudentProjectProgressRecord> = {};
    for (const [slug, rec] of Object.entries(parsed)) {
      if (!rec || typeof rec !== 'object') continue;
      const status: ProjectStatus =
        rec.status === 'in_progress' ||
        rec.status === 'submitted' ||
        rec.status === 'needs_revision' ||
        rec.status === 'completed'
          ? rec.status
          : 'not_started';
      const verificationSource: ProjectVerificationSource =
        rec.verificationSource === 'client_reported' ||
        rec.verificationSource === 'server_sql_verified' ||
        rec.verificationSource === 'teacher_approved'
          ? rec.verificationSource
          : 'none';
      clean[slug] = {
        id: typeof rec.id === 'string' ? rec.id : undefined,
        projectSlug: slug,
        status,
        savedCode: typeof rec.savedCode === 'string' ? rec.savedCode.slice(0, MAX_CODE_CHARS) : '',
        submittedCode:
          typeof rec.submittedCode === 'string' ? rec.submittedCode.slice(0, MAX_CODE_CHARS) : null,
        checkedSteps: Array.isArray(rec.checkedSteps)
          ? rec.checkedSteps.filter((n): n is number => typeof n === 'number' && n >= 0)
          : [],
        repoUrl: typeof rec.repoUrl === 'string' ? rec.repoUrl.slice(0, 500) : '',
        studentNotes:
          typeof rec.studentNotes === 'string' ? rec.studentNotes.slice(0, MAX_NOTES_CHARS) : '',
        passedTests: typeof rec.passedTests === 'number' ? rec.passedTests : 0,
        totalTests: typeof rec.totalTests === 'number' ? rec.totalTests : 0,
        lastTestStatus:
          rec.lastTestStatus === 'passed' ||
          rec.lastTestStatus === 'failed' ||
          rec.lastTestStatus === 'error' ||
          rec.lastTestStatus === 'timeout'
            ? rec.lastTestStatus
            : null,
        verificationSource,
        serverVerified: Boolean(rec.serverVerified),
        lastRunAt: typeof rec.lastRunAt === 'string' ? rec.lastRunAt : null,
        submittedAt: typeof rec.submittedAt === 'string' ? rec.submittedAt : null,
        teacherFeedback: typeof rec.teacherFeedback === 'string' ? rec.teacherFeedback : null,
        reviewedBy: typeof rec.reviewedBy === 'string' ? rec.reviewedBy : null,
        reviewedAt: typeof rec.reviewedAt === 'string' ? rec.reviewedAt : null,
        completedAt: typeof rec.completedAt === 'string' ? rec.completedAt : null,
        updatedAt: typeof rec.updatedAt === 'string' ? rec.updatedAt : new Date().toISOString(),
      };
    }
    return clean;
  } catch {
    return {};
  }
}

export function readStudentProjectProgress(
  studentId: string | null | undefined,
  projectSlug: string,
): StudentProjectProgressRecord | null {
  const all = readAllStudentProjectProgress(studentId);
  return all[projectSlug] ?? null;
}

export function saveStudentProjectProgress(
  studentId: string | null | undefined,
  projectSlug: string,
  patch: Partial<Omit<StudentProjectProgressRecord, 'projectSlug'>>,
): StudentProjectProgressRecord {
  const all = readAllStudentProjectProgress(studentId);
  const existing = all[projectSlug];
  const now = new Date().toISOString();

  const next: StudentProjectProgressRecord = {
    id: patch.id !== undefined ? patch.id : existing?.id,
    projectSlug,
    status: patch.status ?? existing?.status ?? 'not_started',
    savedCode: (patch.savedCode ?? existing?.savedCode ?? '').slice(0, MAX_CODE_CHARS),
    submittedCode:
      patch.submittedCode !== undefined
        ? patch.submittedCode
        : (existing?.submittedCode ?? null),
    checkedSteps: patch.checkedSteps ?? existing?.checkedSteps ?? [],
    repoUrl: (patch.repoUrl ?? existing?.repoUrl ?? '').slice(0, 500),
    studentNotes: (patch.studentNotes ?? existing?.studentNotes ?? '').slice(0, MAX_NOTES_CHARS),
    passedTests: patch.passedTests ?? existing?.passedTests ?? 0,
    totalTests: patch.totalTests ?? existing?.totalTests ?? 0,
    lastTestStatus:
      patch.lastTestStatus !== undefined
        ? patch.lastTestStatus
        : (existing?.lastTestStatus ?? null),
    verificationSource:
      patch.verificationSource !== undefined
        ? patch.verificationSource
        : (existing?.verificationSource ?? 'none'),
    serverVerified:
      patch.serverVerified !== undefined
        ? patch.serverVerified
        : (existing?.serverVerified ?? false),
    lastRunAt: patch.lastRunAt !== undefined ? patch.lastRunAt : (existing?.lastRunAt ?? null),
    submittedAt:
      patch.submittedAt !== undefined ? patch.submittedAt : (existing?.submittedAt ?? null),
    teacherFeedback:
      patch.teacherFeedback !== undefined
        ? patch.teacherFeedback
        : (existing?.teacherFeedback ?? null),
    reviewedBy: patch.reviewedBy !== undefined ? patch.reviewedBy : (existing?.reviewedBy ?? null),
    reviewedAt: patch.reviewedAt !== undefined ? patch.reviewedAt : (existing?.reviewedAt ?? null),
    completedAt:
      patch.completedAt !== undefined ? patch.completedAt : (existing?.completedAt ?? null),
    updatedAt: patch.updatedAt ?? now,
  };

  all[projectSlug] = next;
  const key = getStorageKey(studentId);
  if (key && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(key, JSON.stringify(all));
    } catch {
      // Ignore storage quota / private mode failures
    }
  }
  return next;
}

export function cacheServerProjectRows(
  studentId: string | null | undefined,
  rows: StudentProjectProgressRow[],
): Record<string, StudentProjectProgressRecord> {
  const all = readAllStudentProjectProgress(studentId);
  for (const row of rows) {
    all[row.project_slug] = mapProjectRowToRecord(row);
  }
  const key = getStorageKey(studentId);
  if (key && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(key, JSON.stringify(all));
    } catch {
      // Ignore storage quota / private mode failures
    }
  }
  return all;
}

export async function fetchStudentProjectsApi(
  signal?: AbortSignal,
): Promise<StudentProjectProgressRow[]> {
  return apiRequest<StudentProjectProgressRow[]>('/api/student/projects', { signal });
}

export async function fetchStudentProjectApi(
  projectSlug: string,
  signal?: AbortSignal,
): Promise<StudentProjectProgressRow | null> {
  const res = await apiRequest<{ progress: StudentProjectProgressRow | null }>(
    `/api/student/projects/${encodeURIComponent(projectSlug)}`,
    { signal },
  );
  return res.progress ?? null;
}

export async function saveStudentProjectDraftApi(
  projectSlug: string,
  payload: {
    saved_code: string;
    checked_steps?: number[];
    repo_url?: string | null;
    student_notes?: string | null;
  },
): Promise<StudentProjectProgressRow> {
  return apiRequest<StudentProjectProgressRow>(
    `/api/student/projects/${encodeURIComponent(projectSlug)}/draft`,
    {
      method: 'PUT',
      body: payload,
    },
  );
}

export async function submitStudentProjectApi(
  projectSlug: string,
  payload: {
    submitted_code: string;
    checked_steps?: number[];
    repo_url?: string | null;
    student_notes?: string | null;
    test_evidence?: ProjectTestEvidenceItem[];
  },
): Promise<StudentProjectProgressRow> {
  return apiRequest<StudentProjectProgressRow>(
    `/api/student/projects/${encodeURIComponent(projectSlug)}/submit`,
    {
      method: 'POST',
      body: payload,
    },
  );
}
