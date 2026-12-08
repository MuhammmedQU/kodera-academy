import { beforeEach, describe, expect, it } from 'vitest';
import { buildInitialSeedContent, SEED_IDS } from '@server/content/initialSeed';
import { callApi, createTestSandbox, loginAs } from './testHttp';

const quiz12 = buildInitialSeedContent().quizzes.find((q) => q.id === SEED_IDS.QUIZ_PY_1_2)!;
const quiz12AllCorrect = quiz12.questions.map((q) => ({
  question_id: q.id,
  selected_option_ids: q.options.filter((o) => o.is_correct).map((o) => o.id),
}));

describe('Phase 6 — Student Dashboard, Course Isolation, Progress & Quiz Grading Security', () => {
  beforeEach(() => {
    createTestSandbox();
  });

  it('shows student ONLY their assigned course (Python) and blocks unassigned course (SQL)', async () => {
    const token = await loginAs('student@kodera.local');

    const listRes = await callApi({ url: '/api/student/courses', token });
    expect(listRes.status).toBe(200);
    const courses = (listRes.body as { data: Array<{ course: { slug: string } }> }).data;
    expect(courses.map((c) => c.course.slug)).toEqual(['python-esaslari']);

    // Assigned course curriculum succeeds
    const pyRes = await callApi({ url: '/api/student/courses/python-esaslari', token });
    expect(pyRes.status).toBe(200);

    // Unassigned course curriculum returns 403
    const sqlRes = await callApi({ url: '/api/student/courses/sql-verilenler-bazasi', token });
    expect(sqlRes.status).toBe(403);
  });

  it('never leaks quiz answer keys (is_correct) or exercise solutions in lesson payload, and grades strictly server-side', async () => {
    const token = await loginAs('student@kodera.local');

    const lessonRes = await callApi({
      url: '/api/student/courses/python-esaslari/lessons/ilk-python-kodu-print',
      token,
    });
    expect(lessonRes.status).toBe(200);
    const rawJson = JSON.stringify(lessonRes.body);
    expect(rawJson).not.toContain('is_correct');
    expect(rawJson).not.toContain('solution_code');

    // Submit wrong option -> server calculates 0%
    const wrongSubmit = await callApi({
      method: 'POST',
      url: `/api/student/quizzes/${SEED_IDS.QUIZ_PY_1_2}/submit`,
      token,
      body: {
        answers: [
          {
            question_id: SEED_IDS.Q_PY_1_2_1,
            selected_option_ids: [SEED_IDS.OPT_PY_1_2_1B],
          },
        ],
      },
    });
    expect(wrongSubmit.status).toBe(201);
    const wrongData = (wrongSubmit.body as {
      data: { score_percent: number; is_passed: boolean; feedback: Array<{ explanation: string }> };
    }).data;
    expect(wrongData.score_percent).toBe(0);
    expect(wrongData.is_passed).toBe(false);
    expect(wrongData.feedback[0]?.explanation).toBeTruthy();

    // Submit correct options for all questions -> server calculates 100%
    const rightSubmit = await callApi({
      method: 'POST',
      url: `/api/student/quizzes/${SEED_IDS.QUIZ_PY_1_2}/submit`,
      token,
      body: {
        answers: quiz12AllCorrect,
      },
    });
    expect(rightSubmit.status).toBe(201);
    const rightData = (rightSubmit.body as { data: { score_percent: number; is_passed: boolean } })
      .data;
    expect(rightData.score_percent).toBe(100);
    expect(rightData.is_passed).toBe(true);
  });

  it('tracks lesson completion and blocks progress writes for unassigned courses', async () => {
    const token = await loginAs('student@kodera.local');

    // Complete assigned Python lesson -> 200
    const completeRes = await callApi({
      method: 'PUT',
      url: `/api/student/lessons/${SEED_IDS.LES_PY_1_1}/progress`,
      token,
      body: { status: 'completed' },
    });
    expect(completeRes.status).toBe(200);

    // Attempt to mark unassigned SQL lesson completed -> 403
    const sqlProg = await callApi({
      method: 'PUT',
      url: `/api/student/lessons/${SEED_IDS.LES_SQL_1_1}/progress`,
      token,
      body: { status: 'completed' },
    });
    expect(sqlProg.status).toBe(403);

    // Progress overview reflects 1 completed lesson
    const overview = await callApi({ url: '/api/student/progress', token });
    expect(overview.status).toBe(200);
    const completed = (overview.body as { data: { completed_lessons: unknown[] } }).data
      .completed_lessons;
    expect(completed).toHaveLength(1);
  });

  it('records last-visited lessons across devices without downgrading completed lessons or creating duplicate records', async () => {
    const token = await loginAs('student@kodera.local');

    // 1. Visiting Lesson 1.1 creates an in_progress record
    const firstVisit = await callApi({
      method: 'POST',
      url: `/api/student/lessons/${SEED_IDS.LES_PY_1_1}/visit`,
      token,
    });
    expect(firstVisit.status).toBe(200);
    const firstVisitData = (firstVisit.body as {
      data: { id: string; status: string; completed_at: string | null; last_accessed_at: string };
    }).data;
    expect(firstVisitData.status).toBe('in_progress');
    expect(firstVisitData.completed_at).toBeNull();

    // 2. Completing Lesson 1.1 sets status = 'completed' and completed_at
    const completeRes = await callApi({
      method: 'PUT',
      url: `/api/student/lessons/${SEED_IDS.LES_PY_1_1}/progress`,
      token,
      body: { status: 'completed' },
    });
    expect(completeRes.status).toBe(200);
    const completedData = (completeRes.body as {
      data: { id: string; status: string; completed_at: string | null };
    }).data;
    expect(completedData.id).toBe(firstVisitData.id);
    expect(completedData.status).toBe('completed');
    expect(completedData.completed_at).toBeTruthy();

    // 3. Revisiting completed Lesson 1.1 MUST preserve 'completed' status & original completed_at (no downgrade, no duplicate)
    const revisitCompleted = await callApi({
      method: 'POST',
      url: `/api/student/lessons/${SEED_IDS.LES_PY_1_1}/visit`,
      token,
    });
    expect(revisitCompleted.status).toBe(200);
    const revisitedData = (revisitCompleted.body as {
      data: { id: string; status: string; completed_at: string | null };
    }).data;
    expect(revisitedData.id).toBe(firstVisitData.id);
    expect(revisitedData.status).toBe('completed');
    expect(revisitedData.completed_at).toBe(completedData.completed_at);

    // 4. Attempting to visit an unassigned SQL lesson is strictly blocked with 403
    const unassignedVisit = await callApi({
      method: 'POST',
      url: `/api/student/lessons/${SEED_IDS.LES_SQL_1_1}/visit`,
      token,
    });
    expect(unassignedVisit.status).toBe(403);

    // 5. Visiting Lesson 1.2 marks it as in_progress and updates last_visited_lesson & next_recommended_lesson
    const secondVisit = await callApi({
      method: 'POST',
      url: `/api/student/lessons/${SEED_IDS.LES_PY_1_2}/visit`,
      token,
    });
    expect(secondVisit.status).toBe(200);

    // 6. Progress overview reflects exact Phase 1 stats, personal learning plan, roadmap, and recent activity
    const overviewRes = await callApi({ url: '/api/student/progress', token });
    expect(overviewRes.status).toBe(200);
    const overview = (overviewRes.body as {
      data: {
        completed_lessons: Array<{ lesson_id: string }>;
        stats: {
          enrolled_courses: number;
          completed_lessons: number;
          total_lessons: number;
          overall_progress_percent: number;
          quizzes_passed: number;
          total_quizzes: number;
          exercises_passed: number;
          total_exercises: number;
          pending_assignments_count: number;
        };
        last_visited_lesson: { lesson_id: string; status: string; course_slug: string } | null;
        learning_plan: {
          next_recommended_lesson: { lesson_id: string; reason: string } | null;
          unfinished_quizzes: Array<{ quiz_id: string; course_slug: string }>;
          unfinished_exercises: Array<{ exercise_id: string; course_slug: string }>;
          roadmap: Array<{ course_slug: string; modules: Array<{ status: string }> }>;
        };
        recent_activity: Array<{ type: string }>;
      };
    }).data;

    expect(overview.completed_lessons).toHaveLength(1);
    expect(overview.stats.enrolled_courses).toBe(1);
    expect(overview.stats.completed_lessons).toBe(1);
    expect(overview.stats.total_lessons).toBeGreaterThan(10);
    expect(overview.stats.overall_progress_percent).toBe(
      Math.round((1 / overview.stats.total_lessons) * 100),
    );
    expect(overview.stats.total_quizzes).toBeGreaterThan(0);
    expect(overview.stats.total_exercises).toBeGreaterThan(0);
    expect(overview.stats.pending_assignments_count).toBe(0);

    expect(overview.last_visited_lesson?.lesson_id).toBe(SEED_IDS.LES_PY_1_2);
    expect(overview.last_visited_lesson?.status).toBe('in_progress');
    expect(overview.last_visited_lesson?.course_slug).toBe('python-esaslari');

    expect(overview.learning_plan.next_recommended_lesson?.lesson_id).toBe(SEED_IDS.LES_PY_1_2);
    expect(overview.learning_plan.next_recommended_lesson?.reason).toBe('resume_in_progress');

    // Unassigned SQL course must NEVER leak into roadmap, unfinished quizzes, or unfinished exercises
    expect(overview.learning_plan.roadmap.map((r) => r.course_slug)).toEqual(['python-esaslari']);
    expect(
      overview.learning_plan.unfinished_quizzes.every((q) => q.course_slug === 'python-esaslari'),
    ).toBe(true);
    expect(
      overview.learning_plan.unfinished_exercises.every((e) => e.course_slug === 'python-esaslari'),
    ).toBe(true);
    expect(overview.learning_plan.unfinished_quizzes.some((q) => q.quiz_id === SEED_IDS.QUIZ_PY_1_2)).toBe(
      true,
    );
    expect(overview.recent_activity.length).toBeGreaterThanOrEqual(2);

    // 7. Passing QUIZ_PY_1_2 removes it from unfinished_quizzes and increments quizzes_passed
    const passQuiz = await callApi({
      method: 'POST',
      url: `/api/student/quizzes/${SEED_IDS.QUIZ_PY_1_2}/submit`,
      token,
      body: {
        answers: quiz12AllCorrect,
      },
    });
    expect(passQuiz.status).toBe(201);

    const afterQuizRes = await callApi({ url: '/api/student/progress', token });
    const afterQuiz = (afterQuizRes.body as {
      data: {
        stats: { quizzes_passed: number; average_quiz_score: number | null };
        learning_plan: { unfinished_quizzes: Array<{ quiz_id: string }> };
      };
    }).data;
    expect(afterQuiz.stats.quizzes_passed).toBe(1);
    expect(afterQuiz.stats.average_quiz_score).toBe(100);
    expect(afterQuiz.learning_plan.unfinished_quizzes.some((q) => q.quiz_id === SEED_IDS.QUIZ_PY_1_2)).toBe(
      false,
    );
  });
});
