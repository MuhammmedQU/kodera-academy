import { ALL_PROJECTS, getProjectBySlug } from '../../src/shared/content/projects/index.js';
import { SQL_PRACTICE_EXERCISES, getSqlExerciseById } from '../../src/features/sql-runner/sqlExercises.js';
import type {
  Course,
  Enrollment,
  ExerciseAttemptSummary,
  LessonProgressRecord,
  ProgressStatus,
  QuizAttemptSummary,
  SqlExerciseAttemptRecord,
  StudentCodeDraft,
  StudentCourseRoadmap,
  StudentCourseWithProgress,
  StudentLastOpenedProjectSummary,
  StudentPendingAssignment,
  StudentProgressOverview,
  StudentProjectProgressRow,
  StudentRecentActivityItem,
  StudentRecommendedLesson,
  StudentRoadmapModule,
  StudentUnfinishedExercise,
  StudentUnfinishedQuiz,
  StudentVisitedLessonSummary,
} from '../../src/shared/types/domain.js';

export interface LearningPlanModuleInput {
  id: string;
  course_id: string;
  title: string;
  sort_order: number;
}

export interface LearningPlanLessonInput {
  id: string;
  module_id: string;
  slug: string;
  title: string;
  sort_order: number;
  estimated_minutes: number;
}

export interface LearningPlanQuizInput {
  id: string;
  lesson_id: string;
  title: string;
  passing_score_percent: number;
}

export interface LearningPlanExerciseInput {
  id: string;
  lesson_id: string;
  title: string;
  programming_language: string;
}

export interface StudentProgressCalculationInput {
  enrolledCourses: Array<{ enrollment: Enrollment; course: Course }>;
  modules: LearningPlanModuleInput[];
  lessons: LearningPlanLessonInput[];
  progressRecords: LessonProgressRecord[];
  quizzes: LearningPlanQuizInput[];
  exercises: LearningPlanExerciseInput[];
  quizAttempts: QuizAttemptSummary[];
  exerciseAttempts: ExerciseAttemptSummary[];
  codeDrafts?: StudentCodeDraft[];
  sqlExerciseAttempts?: SqlExerciseAttemptRecord[];
  projectProgress?: StudentProjectProgressRow[];
}

interface OrderedLessonContext {
  course: Course;
  module: LearningPlanModuleInput;
  lesson: LearningPlanLessonInput;
  progress: LessonProgressRecord | undefined;
}

function attemptStatusLabelAz(status: ExerciseAttemptSummary['status']): {
  label: string;
  variant: StudentRecentActivityItem['status_variant'];
} {
  switch (status) {
    case 'passed':
      return { label: 'Keçdi', variant: 'success' };
    case 'timeout':
      return { label: 'Vaxt bitdi', variant: 'amber' };
    case 'error':
      return { label: 'İcra xətası', variant: 'danger' };
    default:
      return { label: 'Keçmədi', variant: 'danger' };
  }
}

/**
 * Pure deterministic builder shared by SupabaseRepository and LocalSandboxRepository
 * so student courses, progress percentages, last-visited lesson, personal learning plan,
 * roadmap, and recent activity behave identically in production and tests.
 */
export function buildStudentCoursesWithProgress(input: {
  enrolledCourses: Array<{ enrollment: Enrollment; course: Course }>;
  modules: LearningPlanModuleInput[];
  lessons: LearningPlanLessonInput[];
  progressRecords: LessonProgressRecord[];
}): StudentCourseWithProgress[] {
  const progressByLessonId = new Map<string, LessonProgressRecord>();
  for (const rec of input.progressRecords) {
    const existing = progressByLessonId.get(rec.lesson_id);
    if (!existing || rec.last_accessed_at > existing.last_accessed_at) {
      progressByLessonId.set(rec.lesson_id, rec);
    }
  }

  const results: StudentCourseWithProgress[] = [];

  for (const { enrollment, course } of input.enrolledCourses) {
    const courseModules = input.modules
      .filter((m) => m.course_id === course.id)
      .sort((a, b) => a.sort_order - b.sort_order);

    const orderedLessons: Array<{ module: LearningPlanModuleInput; lesson: LearningPlanLessonInput }> =
      [];
    for (const mod of courseModules) {
      const modLessons = input.lessons
        .filter((l) => l.module_id === mod.id)
        .sort((a, b) => a.sort_order - b.sort_order);
      for (const les of modLessons) {
        orderedLessons.push({ module: mod, lesson: les });
      }
    }

    const total = orderedLessons.length;
    let completedCount = 0;
    let inProgressCount = 0;

    let latestInProgress: {
      module: LearningPlanModuleInput;
      lesson: LearningPlanLessonInput;
      lastAccessedAt: string;
    } | null = null;

    let latestVisited: {
      module: LearningPlanModuleInput;
      lesson: LearningPlanLessonInput;
      lastAccessedAt: string;
    } | null = null;

    for (const item of orderedLessons) {
      const rec = progressByLessonId.get(item.lesson.id);
      if (!rec) continue;
      if (rec.status === 'completed') {
        completedCount += 1;
      } else if (rec.status === 'in_progress') {
        inProgressCount += 1;
        if (!latestInProgress || rec.last_accessed_at > latestInProgress.lastAccessedAt) {
          latestInProgress = { ...item, lastAccessedAt: rec.last_accessed_at };
        }
      }

      if (
        rec.status !== 'not_started' &&
        (!latestVisited || rec.last_accessed_at > latestVisited.lastAccessedAt)
      ) {
        latestVisited = { ...item, lastAccessedAt: rec.last_accessed_at };
      }
    }

    const firstIncomplete = orderedLessons.find(
      (item) => progressByLessonId.get(item.lesson.id)?.status !== 'completed',
    );
    const nextItem = latestInProgress ?? firstIncomplete ?? orderedLessons[0] ?? null;

    results.push({
      enrollment,
      course,
      total_lessons: total,
      completed_lessons: completedCount,
      in_progress_lessons: inProgressCount,
      progress_percent: total > 0 ? Math.round((completedCount / total) * 100) : 0,
      next_lesson_slug: nextItem?.lesson.slug ?? null,
      next_lesson_title: nextItem?.lesson.title ?? null,
      next_lesson_module_title: nextItem?.module.title ?? null,
      last_visited_lesson_slug: latestVisited?.lesson.slug ?? null,
      last_visited_lesson_title: latestVisited?.lesson.title ?? null,
      last_visited_at: latestVisited?.lastAccessedAt ?? null,
    });
  }

  return results;
}

export function buildStudentProgressOverview(
  input: StudentProgressCalculationInput,
): StudentProgressOverview {
  const courses = buildStudentCoursesWithProgress(input);

  const progressByLessonId = new Map<string, LessonProgressRecord>();
  for (const rec of input.progressRecords) {
    const existing = progressByLessonId.get(rec.lesson_id);
    if (!existing || rec.last_accessed_at > existing.last_accessed_at) {
      progressByLessonId.set(rec.lesson_id, rec);
    }
  }

  const orderedContextList: OrderedLessonContext[] = [];
  const lessonContextById = new Map<string, OrderedLessonContext>();
  const roadmap: StudentCourseRoadmap[] = [];

  for (const { course } of input.enrolledCourses) {
    const courseModules = input.modules
      .filter((m) => m.course_id === course.id)
      .sort((a, b) => a.sort_order - b.sort_order);

    const roadmapModules: StudentRoadmapModule[] = [];
    let courseTotalLessons = 0;
    let courseCompletedLessons = 0;
    let assignedCurrentModule = false;

    for (const mod of courseModules) {
      const modLessons = input.lessons
        .filter((l) => l.module_id === mod.id)
        .sort((a, b) => a.sort_order - b.sort_order);

      let modCompleted = 0;
      let modHasInProgress = false;
      let modNextIncomplete: LearningPlanLessonInput | null = null;

      for (const les of modLessons) {
        const progress = progressByLessonId.get(les.id);
        const ctx: OrderedLessonContext = { course, module: mod, lesson: les, progress };
        orderedContextList.push(ctx);
        lessonContextById.set(les.id, ctx);

        if (progress?.status === 'completed') {
          modCompleted += 1;
        } else {
          if (!modNextIncomplete) modNextIncomplete = les;
          if (progress?.status === 'in_progress') modHasInProgress = true;
        }
      }

      courseTotalLessons += modLessons.length;
      courseCompletedLessons += modCompleted;

      let modStatus: StudentRoadmapModule['status'] = 'upcoming';
      if (modLessons.length > 0 && modCompleted === modLessons.length) {
        modStatus = 'completed';
      } else if (modCompleted > 0 || modHasInProgress || !assignedCurrentModule) {
        modStatus = 'in_progress';
        assignedCurrentModule = true;
      }

      roadmapModules.push({
        module_id: mod.id,
        module_title: mod.title,
        sort_order: mod.sort_order,
        total_lessons: modLessons.length,
        completed_lessons: modCompleted,
        progress_percent:
          modLessons.length > 0 ? Math.round((modCompleted / modLessons.length) * 100) : 0,
        status: modStatus,
        next_lesson_slug: modNextIncomplete?.slug ?? modLessons[0]?.slug ?? null,
        next_lesson_title: modNextIncomplete?.title ?? modLessons[0]?.title ?? null,
      });
    }

    roadmap.push({
      course_id: course.id,
      course_slug: course.slug,
      course_title: course.title,
      programming_language: course.programming_language,
      total_lessons: courseTotalLessons,
      completed_lessons: courseCompletedLessons,
      progress_percent:
        courseTotalLessons > 0
          ? Math.round((courseCompletedLessons / courseTotalLessons) * 100)
          : 0,
      modules: roadmapModules,
    });
  }

  // Completed lessons sorted by completed_at DESC (strictly scoped to student's enrolled published lessons)
  const completedLessons = orderedContextList
    .filter((ctx) => ctx.progress?.status === 'completed' && Boolean(ctx.progress.completed_at))
    .sort((a, b) => (b.progress!.completed_at ?? '').localeCompare(a.progress!.completed_at ?? ''))
    .map((ctx) => ({
      lesson_id: ctx.lesson.id,
      lesson_title: ctx.lesson.title,
      lesson_slug: ctx.lesson.slug,
      course_slug: ctx.course.slug,
      course_title: ctx.course.title,
      completed_at: ctx.progress!.completed_at!,
    }));

  // Last visited lesson across all enrolled published lessons
  let lastVisitedCtx: OrderedLessonContext | null = null;
  for (const ctx of orderedContextList) {
    const rec = ctx.progress;
    if (!rec || rec.status === 'not_started') continue;
    if (
      !lastVisitedCtx ||
      rec.last_accessed_at > (lastVisitedCtx.progress?.last_accessed_at ?? '')
    ) {
      lastVisitedCtx = ctx;
    }
  }

  const lastVisitedLesson: StudentVisitedLessonSummary | null = lastVisitedCtx
    ? {
        lesson_id: lastVisitedCtx.lesson.id,
        lesson_slug: lastVisitedCtx.lesson.slug,
        lesson_title: lastVisitedCtx.lesson.title,
        module_title: lastVisitedCtx.module.title,
        course_id: lastVisitedCtx.course.id,
        course_slug: lastVisitedCtx.course.slug,
        course_title: lastVisitedCtx.course.title,
        status: lastVisitedCtx.progress!.status as ProgressStatus,
        last_accessed_at: lastVisitedCtx.progress!.last_accessed_at,
      }
    : null;

  // Next recommended lesson: most recently visited in-progress lesson -> else first incomplete lesson
  let latestInProgressCtx: OrderedLessonContext | null = null;
  let firstIncompleteCtx: OrderedLessonContext | null = null;
  for (const ctx of orderedContextList) {
    if (ctx.progress?.status === 'completed') continue;
    if (!firstIncompleteCtx) firstIncompleteCtx = ctx;
    if (ctx.progress?.status === 'in_progress') {
      if (
        !latestInProgressCtx ||
        ctx.progress.last_accessed_at > (latestInProgressCtx.progress?.last_accessed_at ?? '')
      ) {
        latestInProgressCtx = ctx;
      }
    }
  }

  const chosenNext = latestInProgressCtx ?? firstIncompleteCtx;
  const nextRecommendedLesson: StudentRecommendedLesson | null = chosenNext
    ? {
        lesson_id: chosenNext.lesson.id,
        lesson_slug: chosenNext.lesson.slug,
        lesson_title: chosenNext.lesson.title,
        module_title: chosenNext.module.title,
        course_id: chosenNext.course.id,
        course_slug: chosenNext.course.slug,
        course_title: chosenNext.course.title,
        estimated_minutes: chosenNext.lesson.estimated_minutes,
        reason: latestInProgressCtx ? 'resume_in_progress' : 'next_incomplete',
      }
    : null;

  // Quiz aggregations scoped to enrolled published lessons
  const quizOrderIndex = new Map<string, number>();
  orderedContextList.forEach((ctx, idx) => quizOrderIndex.set(ctx.lesson.id, idx));

  const enrolledQuizzes = input.quizzes
    .filter((q) => lessonContextById.has(q.lesson_id))
    .sort(
      (a, b) =>
        (quizOrderIndex.get(a.lesson_id) ?? Number.MAX_SAFE_INTEGER) -
        (quizOrderIndex.get(b.lesson_id) ?? Number.MAX_SAFE_INTEGER),
    );
  const enrolledQuizById = new Map(enrolledQuizzes.map((q) => [q.id, q]));

  const quizAttemptsByQuizId = new Map<string, QuizAttemptSummary[]>();
  for (const att of input.quizAttempts) {
    const existing = quizAttemptsByQuizId.get(att.quiz_id) ?? [];
    existing.push(att);
    quizAttemptsByQuizId.set(att.quiz_id, existing);
  }

  let quizzesPassedCount = 0;
  const bestScoresForAttemptedQuizzes: number[] = [];
  const unfinishedQuizzes: StudentUnfinishedQuiz[] = [];

  for (const quiz of enrolledQuizzes) {
    const attempts = quizAttemptsByQuizId.get(quiz.id) ?? [];
    const passed = attempts.some((a) => a.is_passed);
    const bestScore =
      attempts.length > 0 ? Math.max(...attempts.map((a) => Number(a.score_percent))) : null;

    if (bestScore !== null) {
      bestScoresForAttemptedQuizzes.push(bestScore);
    }

    if (passed) {
      quizzesPassedCount += 1;
    } else {
      const ctx = lessonContextById.get(quiz.lesson_id)!;
      unfinishedQuizzes.push({
        quiz_id: quiz.id,
        quiz_title: quiz.title,
        passing_score_percent: quiz.passing_score_percent,
        best_score_percent: bestScore !== null ? Math.round(bestScore) : null,
        attempts_count: attempts.length,
        lesson_id: ctx.lesson.id,
        lesson_slug: ctx.lesson.slug,
        lesson_title: ctx.lesson.title,
        course_slug: ctx.course.slug,
        course_title: ctx.course.title,
      });
    }
  }

  // Exercise aggregations scoped to enrolled published lessons
  const enrolledExercises = input.exercises
    .filter((ex) => lessonContextById.has(ex.lesson_id))
    .sort(
      (a, b) =>
        (quizOrderIndex.get(a.lesson_id) ?? Number.MAX_SAFE_INTEGER) -
        (quizOrderIndex.get(b.lesson_id) ?? Number.MAX_SAFE_INTEGER),
    );
  const enrolledExerciseById = new Map(enrolledExercises.map((ex) => [ex.id, ex]));

  const exerciseAttemptsByExerciseId = new Map<string, ExerciseAttemptSummary[]>();
  for (const att of input.exerciseAttempts) {
    const existing = exerciseAttemptsByExerciseId.get(att.exercise_id) ?? [];
    existing.push(att);
    exerciseAttemptsByExerciseId.set(att.exercise_id, existing);
  }

  let exercisesPassedCount = 0;
  const unfinishedExercises: StudentUnfinishedExercise[] = [];

  for (const ex of enrolledExercises) {
    const attempts = (exerciseAttemptsByExerciseId.get(ex.id) ?? []).sort((a, b) =>
      b.created_at.localeCompare(a.created_at),
    );
    const passed = attempts.some((a) => a.status === 'passed');
    if (passed) {
      exercisesPassedCount += 1;
    } else {
      const ctx = lessonContextById.get(ex.lesson_id)!;
      unfinishedExercises.push({
        exercise_id: ex.id,
        exercise_title: ex.title,
        programming_language: ex.programming_language,
        attempts_count: attempts.length,
        last_status: attempts[0]?.status ?? null,
        lesson_id: ctx.lesson.id,
        lesson_slug: ctx.lesson.slug,
        lesson_title: ctx.lesson.title,
        course_slug: ctx.course.slug,
        course_title: ctx.course.title,
      });
    }
  }

  // Learning statistics
  const totalLessons = courses.reduce((sum, c) => sum + c.total_lessons, 0);
  const totalCompletedLessons = courses.reduce((sum, c) => sum + c.completed_lessons, 0);
  const completedCoursesCount = courses.filter(
    (c) => c.total_lessons > 0 && c.completed_lessons === c.total_lessons,
  ).length;
  const completedStudyMinutes = orderedContextList
    .filter((ctx) => ctx.progress?.status === 'completed')
    .reduce((sum, ctx) => sum + (ctx.lesson.estimated_minutes || 0), 0);

  const averageQuizScore =
    bestScoresForAttemptedQuizzes.length > 0
      ? Math.round(
          bestScoresForAttemptedQuizzes.reduce((sum, v) => sum + v, 0) /
            bestScoresForAttemptedQuizzes.length,
        )
      : null;

  // Unified chronological recent activity feed (latest 12 events)
  const activityEvents: StudentRecentActivityItem[] = [];

  for (const ctx of orderedContextList) {
    const rec = ctx.progress;
    if (!rec || rec.status === 'not_started') continue;
    if (rec.status === 'completed' && rec.completed_at) {
      activityEvents.push({
        id: `lesson-completed-${ctx.lesson.id}`,
        type: 'lesson_completed',
        title: ctx.lesson.title,
        subtitle: `${ctx.course.title} • Dərs tamamlandı`,
        course_slug: ctx.course.slug,
        lesson_slug: ctx.lesson.slug,
        status_label: 'Tamamlandı',
        status_variant: 'success',
        occurred_at: rec.completed_at,
      });
      // If the student revisited a completed lesson significantly later, surface that visit too
      if (rec.last_accessed_at && rec.last_accessed_at > rec.completed_at) {
        const diffMs =
          new Date(rec.last_accessed_at).getTime() - new Date(rec.completed_at).getTime();
        if (Number.isFinite(diffMs) && diffMs > 60_000) {
          activityEvents.push({
            id: `lesson-revisited-${ctx.lesson.id}`,
            type: 'lesson_visited',
            title: ctx.lesson.title,
            subtitle: `${ctx.course.title} • Təkrar baxıldı`,
            course_slug: ctx.course.slug,
            lesson_slug: ctx.lesson.slug,
            status_label: 'Təkrar baxış',
            status_variant: 'neutral',
            occurred_at: rec.last_accessed_at,
          });
        }
      }
    } else if (rec.status === 'in_progress') {
      activityEvents.push({
        id: `lesson-visited-${ctx.lesson.id}`,
        type: 'lesson_visited',
        title: ctx.lesson.title,
        subtitle: `${ctx.course.title} • Öyrənilir`,
        course_slug: ctx.course.slug,
        lesson_slug: ctx.lesson.slug,
        status_label: 'Davam edir',
        status_variant: 'brand',
        occurred_at: rec.last_accessed_at,
      });
    }
  }

  for (const att of input.quizAttempts.slice(0, 15)) {
    const q = enrolledQuizById.get(att.quiz_id);
    const ctx = q ? lessonContextById.get(q.lesson_id) : undefined;
    activityEvents.push({
      id: `quiz-${att.id}`,
      type: 'quiz_submitted',
      title: att.quiz_title || q?.title || 'Quiz',
      subtitle: ctx
        ? `${ctx.course.title} • Cəhd #${att.attempt_number}`
        : `Quiz cəhdi #${att.attempt_number}`,
      course_slug: ctx?.course.slug ?? '',
      lesson_slug: ctx?.lesson.slug ?? null,
      status_label: `${Math.round(Number(att.score_percent))}%`,
      status_variant: att.is_passed ? 'success' : 'amber',
      occurred_at: att.submitted_at,
    });
  }

  for (const att of input.exerciseAttempts.slice(0, 15)) {
    const ex = enrolledExerciseById.get(att.exercise_id);
    const ctx = ex ? lessonContextById.get(ex.lesson_id) : undefined;
    const statusMeta = attemptStatusLabelAz(att.status);
    activityEvents.push({
      id: `exercise-${att.id}`,
      type: 'exercise_attempted',
      title: att.exercise_title || ex?.title || 'Praktik məşq',
      subtitle: ctx
        ? `${ctx.course.title} • ${att.passed_tests}/${att.total_tests} test`
        : `${att.passed_tests}/${att.total_tests} test`,
      course_slug: ctx?.course.slug ?? '',
      lesson_slug: ctx?.lesson.slug ?? null,
      status_label: statusMeta.label,
      status_variant: statusMeta.variant,
      occurred_at: att.created_at,
    });
  }

  // Phase 2 aggregations: SQL practice exercises, saved code drafts, and 24-project progress
  const codeDrafts = (input.codeDrafts ?? [])
    .slice()
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at));

  const sqlAttempts = (input.sqlExerciseAttempts ?? [])
    .slice()
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
  const sqlSolvedSet = new Set<string>();
  for (const att of sqlAttempts) {
    if (att.is_passed && att.server_verified) {
      sqlSolvedSet.add(att.exercise_slug);
    }
  }
  const sqlSolvedExerciseIds = Array.from(sqlSolvedSet);

  const projectRows = (input.projectProgress ?? [])
    .slice()
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at));

  const projectsStartedCount = projectRows.filter((p) => p.status !== 'not_started').length;
  const projectsSubmittedCount = projectRows.filter((p) => p.status === 'submitted').length;
  const projectsNeedsRevisionCount = projectRows.filter(
    (p) => p.status === 'needs_revision',
  ).length;
  const projectsCompletedCount = projectRows.filter(
    (p) =>
      p.status === 'completed' &&
      (p.verification_source === 'teacher_approved' ||
        (p.verification_source === 'server_sql_verified' && p.server_verified)),
  ).length;
  const projectsClientReportedCount = projectRows.filter(
    (p) => p.status === 'submitted' && p.verification_source === 'client_reported',
  ).length;

  const latestProjectRow = projectRows.find((p) => p.status !== 'not_started') ?? null;
  const latestProjectDef = latestProjectRow
    ? getProjectBySlug(latestProjectRow.project_slug)
    : undefined;
  const lastOpenedProject: StudentLastOpenedProjectSummary | null =
    latestProjectRow && latestProjectDef
      ? {
          project_slug: latestProjectRow.project_slug,
          project_title: latestProjectDef.title,
          difficulty: latestProjectDef.difficulty,
          status: latestProjectRow.status,
          verification_source: latestProjectRow.verification_source ?? 'none',
          server_verified: Boolean(latestProjectRow.server_verified),
          passed_tests: latestProjectRow.passed_tests,
          total_tests: latestProjectRow.total_tests,
          teacher_feedback: latestProjectRow.teacher_feedback,
          updated_at: latestProjectRow.updated_at,
        }
      : null;

  const pendingAssignments: StudentPendingAssignment[] = projectRows
    .filter((row) => row.status === 'needs_revision' || row.status === 'submitted')
    .sort((a, b) => {
      // Surface teacher revision requests first so students see actionable feedback immediately
      if (a.status === 'needs_revision' && b.status !== 'needs_revision') return -1;
      if (b.status === 'needs_revision' && a.status !== 'needs_revision') return 1;
      return b.updated_at.localeCompare(a.updated_at);
    })
    .map((row) => {
      const def = getProjectBySlug(row.project_slug);
      return {
        id: row.id,
        title: def?.title ?? row.project_slug,
        course_slug: '',
        course_title: 'Layihə Kitabxanası',
        project_slug: row.project_slug,
        due_at: null,
        status: row.status === 'needs_revision' ? 'needs_revision' : 'submitted',
        teacher_feedback: row.teacher_feedback,
      };
    });

  for (const att of sqlAttempts.slice(0, 10)) {
    const sqlEx = getSqlExerciseById(att.exercise_slug);
    activityEvents.push({
      id: `sql-ex-${att.id}`,
      type: 'sql_exercise_attempted',
      title: sqlEx?.title ?? att.exercise_slug,
      subtitle: `SQL Playground • ${sqlEx?.topic ?? att.dataset_id}`,
      course_slug: '',
      lesson_slug: null,
      target_path: '/dashboard/lab?tab=sql',
      status_label: att.is_passed ? 'Keçdi' : 'Keçmədi',
      status_variant: att.is_passed ? 'success' : 'danger',
      occurred_at: att.created_at,
    });
  }

  for (const row of projectRows.slice(0, 10)) {
    const def = getProjectBySlug(row.project_slug);
    const title = def?.title ?? row.project_slug;
    const targetPath = `/dashboard/projects/${row.project_slug}`;

    if (
      row.reviewed_at &&
      row.teacher_feedback &&
      (!row.submitted_at || row.reviewed_at >= row.submitted_at)
    ) {
      activityEvents.push({
        id: `project-reviewed-${row.id}-${row.reviewed_at}`,
        type: 'project_reviewed',
        title,
        subtitle:
          row.status === 'completed'
            ? 'Müəllim layihəni təsdiqlədi'
            : 'Müəllim düzəliş rəyi göndərdi',
        course_slug: '',
        lesson_slug: null,
        project_slug: row.project_slug,
        target_path: targetPath,
        status_label: row.status === 'completed' ? 'Təsdiqləndi' : 'Düzəliş lazımdır',
        status_variant: row.status === 'completed' ? 'success' : 'amber',
        occurred_at: row.reviewed_at,
      });
    } else if (row.status === 'completed' && row.completed_at) {
      activityEvents.push({
        id: `project-completed-${row.id}`,
        type: 'project_completed',
        title,
        subtitle: `Layihə tamamlandı • ${row.passed_tests}/${row.total_tests} test`,
        course_slug: '',
        lesson_slug: null,
        project_slug: row.project_slug,
        target_path: targetPath,
        status_label: 'Tamamlandı',
        status_variant: 'success',
        occurred_at: row.completed_at,
      });
    } else if (row.status === 'submitted' && row.submitted_at) {
      activityEvents.push({
        id: `project-submitted-${row.id}`,
        type: 'project_submitted',
        title,
        subtitle:
          row.verification_source === 'server_sql_verified'
            ? 'Server SQL təsdiqli • Müəllim yoxlamasına göndərildi'
            : 'Brauzer nəticəsi bildirildi • Müəllim təsdiqi gözləyir',
        course_slug: '',
        lesson_slug: null,
        project_slug: row.project_slug,
        target_path: targetPath,
        status_label: 'Göndərilib',
        status_variant: 'brand',
        occurred_at: row.submitted_at,
      });
    } else if (row.status === 'in_progress') {
      activityEvents.push({
        id: `project-updated-${row.id}`,
        type: 'project_updated',
        title,
        subtitle: 'Layihə qaralaması yeniləndi',
        course_slug: '',
        lesson_slug: null,
        project_slug: row.project_slug,
        target_path: targetPath,
        status_label: 'Davam edir',
        status_variant: 'neutral',
        occurred_at: row.updated_at,
      });
    }
  }

  const recentActivity = activityEvents
    .sort((a, b) => b.occurred_at.localeCompare(a.occurred_at))
    .slice(0, 12);

  return {
    courses,
    completed_lessons: completedLessons,
    quiz_attempts: input.quizAttempts,
    exercise_attempts: input.exerciseAttempts,
    stats: {
      enrolled_courses: courses.length,
      completed_courses: completedCoursesCount,
      completed_lessons: totalCompletedLessons,
      total_lessons: totalLessons,
      overall_progress_percent:
        totalLessons > 0 ? Math.round((totalCompletedLessons / totalLessons) * 100) : 0,
      completed_study_minutes: completedStudyMinutes,
      quizzes_passed: quizzesPassedCount,
      total_quizzes: enrolledQuizzes.length,
      average_quiz_score: averageQuizScore,
      exercises_passed: exercisesPassedCount,
      total_exercises: enrolledExercises.length,
      pending_assignments_count: pendingAssignments.length,
      saved_drafts_count: codeDrafts.length,
      sql_exercises_solved: sqlSolvedExerciseIds.length,
      total_sql_exercises: SQL_PRACTICE_EXERCISES.length,
      projects_started: projectsStartedCount,
      projects_submitted: projectsSubmittedCount,
      projects_needs_revision: projectsNeedsRevisionCount,
      projects_completed: projectsCompletedCount,
      projects_client_reported: projectsClientReportedCount,
      total_projects: ALL_PROJECTS.length,
    },
    last_visited_lesson: lastVisitedLesson,
    last_opened_project: lastOpenedProject,
    saved_drafts: codeDrafts.slice(0, 8),
    sql_solved_exercise_ids: sqlSolvedExerciseIds,
    project_submissions: projectRows,
    learning_plan: {
      next_recommended_lesson: nextRecommendedLesson,
      unfinished_quizzes: unfinishedQuizzes,
      unfinished_exercises: unfinishedExercises,
      pending_assignments: pendingAssignments,
      roadmap,
    },
    recent_activity: recentActivity,
  };
}
