import type { ServerResponse } from 'node:http';
import {
  codeDraftUpsertSchema,
  exerciseAttemptCreateSchema,
  lessonProgressUpdateSchema,
  profileUpdateSchema,
  projectDraftSaveSchema,
  projectSubmitSchema,
  quizSubmitSchema,
  sqlExerciseAttemptSubmitSchema,
} from '../../src/shared/validation/schemas.js';
import { requireActiveStudent, requireAuthenticated } from '../lib/auth.js';
import { HttpError, sendJson, type ApiRequest } from '../lib/http.js';
import type { KoderaRepository } from '../lib/repository.js';

const UUID_PATTERN = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
const LESSON_PROGRESS_RE = new RegExp(`^lessons/(${UUID_PATTERN})/progress$`, 'i');
const LESSON_VISIT_RE = new RegExp(`^lessons/(${UUID_PATTERN})/visit$`, 'i');
const EXERCISE_ATTEMPT_RE = new RegExp(`^exercises/(${UUID_PATTERN})/attempts$`, 'i');
const QUIZ_SUBMIT_RE = new RegExp(`^quizzes/(${UUID_PATTERN})/submit$`, 'i');
const SQL_EXERCISE_ATTEMPT_RE = /^sql-exercises\/([a-z0-9-]+)\/attempts$/i;
const PROJECT_BY_SLUG_RE = /^projects\/([a-z0-9-]+)$/i;
const PROJECT_DRAFT_RE = /^projects\/([a-z0-9-]+)\/draft$/i;
const PROJECT_SUBMIT_RE = /^projects\/([a-z0-9-]+)\/submit$/i;

export async function handleStudentRoute(
  req: ApiRequest,
  res: ServerResponse,
  repo: KoderaRepository,
): Promise<void> {
  const subPath = req.pathname.replace(/^\/api\/student\/?/, '').replace(/\/$/, '');

  // PATCH /api/student/profile — strictly ACTIVE users only, rate-limited
  if (req.method === 'PATCH' && subPath === 'profile') {
    const { user, token } = await requireAuthenticated(req, repo);
    if (user.profile.account_status !== 'active' || (!user.isAdmin && !user.isActiveStudent)) {
      throw new HttpError(
        403,
        'ACCOUNT_NOT_ACTIVE',
        'Profil məlumatları yalnız təsdiqlənmiş aktiv hesablar tərəfindən yenilənə bilər.',
      );
    }
    const allowed = await repo.checkRateLimit(`profile:${user.profile.id}`, 'profile_update', 60, 20);
    if (!allowed) {
      throw new HttpError(429, 'RATE_LIMIT_EXCEEDED', 'Çox tez-tez profil yeniləmə sorğusu göndərirsiniz.');
    }
    const input = profileUpdateSchema.parse(req.body);
    const updated = await repo.updateOwnProfile(user.profile.id, input, token);
    sendJson(res, 200, updated);
    return;
  }

  // All remaining student LMS routes strictly require an APPROVED + active student account
  const { user, token } = await requireActiveStudent(req, repo);

  // GET /api/student/courses
  if (req.method === 'GET' && subPath === 'courses') {
    const courses = await repo.listStudentCourses(user.profile.id, token);
    sendJson(res, 200, courses);
    return;
  }

  // GET /api/student/progress
  if (req.method === 'GET' && subPath === 'progress') {
    const overview = await repo.getStudentProgressOverview(user.profile.id, token);
    sendJson(res, 200, overview);
    return;
  }

  // GET /api/student/courses/:slug
  const courseMatch = subPath.match(/^courses\/([a-z0-9-]+)$/);
  if (req.method === 'GET' && courseMatch) {
    const detail = await repo.getCourseBySlug(courseMatch[1]!, user, token);
    if (!detail) throw new HttpError(404, 'COURSE_NOT_FOUND', 'Kurs tapılmadı.');
    if (!detail.is_enrolled) {
      throw new HttpError(
        403,
        'COURSE_NOT_ASSIGNED',
        'Bu kurs hesabınıza təyin edilməyib. Yalnız administrator tərəfindən təyin edilən kurslara daxil ola bilərsiniz.',
      );
    }
    sendJson(res, 200, detail);
    return;
  }

  // GET /api/student/courses/:slug/lessons/:lessonSlug
  const lessonMatch = subPath.match(/^courses\/([a-z0-9-]+)\/lessons\/([a-z0-9-]+)$/);
  if (req.method === 'GET' && lessonMatch) {
    const resLesson = await repo.getLessonView(lessonMatch[1]!, lessonMatch[2]!, user, token);
    if (resLesson.status === 'not_found') {
      throw new HttpError(404, 'LESSON_NOT_FOUND', 'Dərs tapılmadı.');
    }
    if (resLesson.status === 'forbidden' || !resLesson.payload.is_enrolled) {
      throw new HttpError(403, 'COURSE_NOT_ASSIGNED', 'Bu kurs hesabınıza təyin edilməyib.');
    }
    sendJson(res, 200, resLesson.payload);
    return;
  }

  // POST /api/student/lessons/:lessonId/visit — non-destructive last-visited sync across devices
  const visitMatch = subPath.match(LESSON_VISIT_RE);
  if (req.method === 'POST' && visitMatch) {
    const allowed = await repo.checkRateLimit(`visit:${user.profile.id}`, 'lesson_visit', 60, 120);
    if (!allowed) {
      throw new HttpError(429, 'RATE_LIMIT_EXCEEDED', 'Çox tez-tez dərs ziyarət sorğusu göndərirsiniz.');
    }
    const record = await repo.recordLessonVisit(user.profile.id, visitMatch[1]!, token);
    sendJson(res, 200, record);
    return;
  }

  // PUT /api/student/lessons/:lessonId/progress
  const progMatch = subPath.match(LESSON_PROGRESS_RE);
  if (req.method === 'PUT' && progMatch) {
    const allowed = await repo.checkRateLimit(`progress:${user.profile.id}`, 'lesson_progress', 60, 60);
    if (!allowed) {
      throw new HttpError(429, 'RATE_LIMIT_EXCEEDED', 'Çox tez-tez irəliləyiş sorğusu göndərirsiniz.');
    }
    const input = lessonProgressUpdateSchema.parse(req.body);
    const record = await repo.upsertLessonProgress(user.profile.id, progMatch[1]!, input, token);
    sendJson(res, 200, record);
    return;
  }

  // POST /api/student/exercises/:exerciseId/attempts
  const exMatch = subPath.match(EXERCISE_ATTEMPT_RE);
  if (req.method === 'POST' && exMatch) {
    const allowed = await repo.checkRateLimit(
      `exercise:${user.profile.id}`,
      'exercise_attempt',
      60,
      30,
    );
    if (!allowed) {
      throw new HttpError(429, 'RATE_LIMIT_EXCEEDED', 'Çox tez-tez cəhd göndərirsiniz.');
    }
    const input = exerciseAttemptCreateSchema.parse(req.body);
    const record = await repo.recordExerciseAttempt(user.profile.id, exMatch[1]!, input);
    sendJson(res, 201, record);
    return;
  }

  // POST /api/student/quizzes/:quizId/submit
  const quizMatch = subPath.match(QUIZ_SUBMIT_RE);
  if (req.method === 'POST' && quizMatch) {
    const allowed = await repo.checkRateLimit(`quiz:${user.profile.id}`, 'quiz_submit', 60, 20);
    if (!allowed) {
      throw new HttpError(429, 'RATE_LIMIT_EXCEEDED', 'Çox sayda quiz göndərişi edildi.');
    }
    const input = quizSubmitSchema.parse(req.body);
    const result = await repo.submitQuizAttempt(user.profile.id, quizMatch[1]!, input, token);
    sendJson(res, 201, result);
    return;
  }

  // --- Phase 2 Stage 5: Cross-Device Code Drafts ---
  // GET /api/student/drafts
  if (req.method === 'GET' && subPath === 'drafts') {
    const drafts = await repo.listStudentCodeDrafts(user.profile.id, token);
    sendJson(res, 200, drafts);
    return;
  }

  // PUT /api/student/drafts
  if (req.method === 'PUT' && subPath === 'drafts') {
    const allowed = await repo.checkRateLimit(`draft:${user.profile.id}`, 'code_draft_upsert', 60, 60);
    if (!allowed) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Çox tez-tez kod qaralaması yadda saxlanılır. Bir az sonra yenidən cəhd edin.',
      );
    }
    const input = codeDraftUpsertSchema.parse(req.body);
    const saved = await repo.upsertStudentCodeDraft(user.profile.id, input, token);
    sendJson(res, 200, saved);
    return;
  }

  // --- Phase 2 Stage 5: Server-Validated SQL Practice Exercises ---
  // GET /api/student/sql-exercises
  if (req.method === 'GET' && subPath === 'sql-exercises') {
    const summary = await repo.getStudentSqlExercisesSummary(user.profile.id, token);
    sendJson(res, 200, summary);
    return;
  }

  // POST /api/student/sql-exercises/:exerciseId/attempts
  const sqlExMatch = subPath.match(SQL_EXERCISE_ATTEMPT_RE);
  if (req.method === 'POST' && sqlExMatch) {
    const allowed = await repo.checkRateLimit(
      `sql-ex:${user.profile.id}`,
      'sql_exercise_attempt',
      60,
      30,
    );
    if (!allowed) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Çox tez-tez SQL məşq yoxlaması göndərirsiniz. Bir dəqiqə gözləyin.',
      );
    }
    const input = sqlExerciseAttemptSubmitSchema.parse(req.body);
    const attempt = await repo.submitSqlExerciseAttempt(
      user.profile.id,
      sqlExMatch[1]!.toLowerCase(),
      input,
    );
    sendJson(res, 201, attempt);
    return;
  }

  // --- Phase 2 Stage 5: Cross-Device Project Progress & Submissions ---
  // GET /api/student/projects
  if (req.method === 'GET' && subPath === 'projects') {
    const rows = await repo.listStudentProjects(user.profile.id, token);
    sendJson(res, 200, rows);
    return;
  }

  // GET /api/student/projects/:slug
  const projMatch = subPath.match(PROJECT_BY_SLUG_RE);
  if (req.method === 'GET' && projMatch) {
    const row = await repo.getStudentProject(user.profile.id, projMatch[1]!.toLowerCase(), token);
    sendJson(res, 200, { progress: row });
    return;
  }

  // PUT /api/student/projects/:slug/draft
  const projDraftMatch = subPath.match(PROJECT_DRAFT_RE);
  if (req.method === 'PUT' && projDraftMatch) {
    const allowed = await repo.checkRateLimit(
      `proj-draft:${user.profile.id}`,
      'project_draft_save',
      60,
      60,
    );
    if (!allowed) {
      throw new HttpError(429, 'RATE_LIMIT_EXCEEDED', 'Çox tez-tez layihə qaralaması yadda saxlanılır.');
    }
    const input = projectDraftSaveSchema.parse(req.body);
    const saved = await repo.saveStudentProjectDraft(
      user.profile.id,
      projDraftMatch[1]!.toLowerCase(),
      input,
    );
    sendJson(res, 200, saved);
    return;
  }

  // POST /api/student/projects/:slug/submit
  const projSubmitMatch = subPath.match(PROJECT_SUBMIT_RE);
  if (req.method === 'POST' && projSubmitMatch) {
    const allowed = await repo.checkRateLimit(
      `proj-submit:${user.profile.id}`,
      'project_submit',
      60,
      20,
    );
    if (!allowed) {
      throw new HttpError(429, 'RATE_LIMIT_EXCEEDED', 'Çox tez-tez layihə göndərişi edirsiniz.');
    }
    const input = projectSubmitSchema.parse(req.body);
    const submitted = await repo.submitStudentProject(
      user.profile.id,
      projSubmitMatch[1]!.toLowerCase(),
      input,
    );
    sendJson(res, 200, submitted);
    return;
  }

  throw new HttpError(404, 'NOT_FOUND', 'Tələbə endpoint-i tapılmadı.');
}
