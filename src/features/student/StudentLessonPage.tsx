import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Database,
  ListTree,
  Terminal,
} from 'lucide-react';
import type {
  Course,
  CurriculumOutlineModule,
  ExerciseAttemptSummary,
  LessonViewPayload,
  PublicExercise,
  QuizAttemptResult,
} from '@shared/types/domain';
import { Alert, Badge, Button, ButtonLink, Card, CardContent, Spinner, useToast } from '@/components/ui';
import {
  LessonTeacherSupportCard,
  WhatsAppSupportButton,
} from '@/components/support/WhatsAppSupportButton';
import { useRegisterWhatsAppSupportContext } from '@/app/WhatsAppSupportContext';
import { LessonContentRenderer } from '@/features/lessons/LessonContentRenderer';
import type { PythonRunOutcome } from '@/features/lessons/ExerciseBlock';
import { apiRequest, ApiError } from '@/lib/apiClient';
import { preloadPythonRuntime, runPythonExercise } from '@/features/python-runner/pythonRunner';

interface CourseOutlineResponse {
  course: Course;
  outline: CurriculumOutlineModule[];
  is_enrolled: boolean;
}

export function StudentLessonPage() {
  const { showToast } = useToast();
  const { slug, lessonSlug } = useParams<{ slug: string; lessonSlug: string }>();
  const [payload, setPayload] = useState<LessonViewPayload | null>(null);
  const [outline, setOutline] = useState<CurriculumOutlineModule[]>([]);
  const [showOutline, setShowOutline] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [progressError, setProgressError] = useState<string | null>(null);
  const [savingProgress, setSavingProgress] = useState(false);

  useRegisterWhatsAppSupportContext(payload?.course.title, payload?.lesson.title);

  useEffect(() => {
    if (!slug || !lessonSlug) return;
    const controller = new AbortController();
    window.scrollTo({ top: 0 });
    setLoading(true);
    setError(null);
    setProgressError(null);

    Promise.all([
      apiRequest<LessonViewPayload>(
        `/api/student/courses/${encodeURIComponent(slug)}/lessons/${encodeURIComponent(lessonSlug)}`,
        { signal: controller.signal },
      ),
      apiRequest<CourseOutlineResponse>(`/api/student/courses/${encodeURIComponent(slug)}`, {
        signal: controller.signal,
      }).catch(() => null),
    ])
      .then(([lessonData, outlineData]) => {
        setPayload(lessonData);
        if (outlineData?.outline) setOutline(outlineData.outline);

        // Non-destructively record every lesson visit across devices (refreshes last_accessed_at without downgrading completed lessons)
        void apiRequest<{ status: LessonViewPayload['progress_status'] }>(
          `/api/student/lessons/${lessonData.lesson.id}/visit`,
          {
            method: 'POST',
          },
        )
          .then((visitRecord) => {
            if (controller.signal.aborted) return;
            if (lessonData.progress_status === 'not_started' && visitRecord?.status) {
              setPayload((prev) =>
                prev && prev.lesson.id === lessonData.lesson.id && prev.progress_status === 'not_started'
                  ? { ...prev, progress_status: visitRecord.status }
                  : prev,
              );
              setOutline((prev) =>
                prev.map((mod) => ({
                  ...mod,
                  lessons: mod.lessons.map((les) =>
                    les.id === lessonData.lesson.id && (!les.progress_status || les.progress_status === 'not_started')
                      ? { ...les, progress_status: visitRecord.status }
                      : les,
                  ),
                })),
              );
            }
          })
          .catch(() => {});
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err instanceof ApiError ? err.message : 'Dərs yüklənmədi.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [slug, lessonSlug]);

  useEffect(() => {
    if (!payload) return;
    const hasPyodideExercise = payload.blocks.some(
      (b) => b.block_type === 'exercise' && b.exercise?.execution_mode === 'pyodide_worker',
    );
    if (hasPyodideExercise) {
      preloadPythonRuntime();
    }
  }, [payload]);

  const handleToggleCompleted = async () => {
    if (!payload) return;
    setSavingProgress(true);
    setProgressError(null);
    const nextStatus = payload.progress_status === 'completed' ? 'in_progress' : 'completed';
    try {
      await apiRequest(`/api/student/lessons/${payload.lesson.id}/progress`, {
        method: 'PUT',
        body: { status: nextStatus },
      });
      setPayload((prev) => (prev ? { ...prev, progress_status: nextStatus } : prev));
      setOutline((prev) =>
        prev.map((mod) => ({
          ...mod,
          lessons: mod.lessons.map((les) =>
            les.id === payload.lesson.id ? { ...les, progress_status: nextStatus } : les,
          ),
        })),
      );
      if (nextStatus === 'completed') {
        showToast({
          title: 'Təbriklər! Dərs tamamlandı',
          description: payload.lesson.title,
          variant: 'success',
        });
      }
    } catch (err) {
      setProgressError(err instanceof ApiError ? err.message : 'İrəliləyiş yenilənmədi.');
    } finally {
      setSavingProgress(false);
    }
  };

  const handleRunPython = useCallback(
    async (
      code: string,
      exercise: PublicExercise,
      onStatus?: (stage: string) => void,
    ): Promise<PythonRunOutcome> => {
      return runPythonExercise(code, exercise, onStatus);
    },
    [],
  );

  const handleQuizSubmitted = useCallback((quizId: string, result: QuizAttemptResult) => {
    setPayload((prev) => {
      if (!prev) return prev;
      const existing = prev.previous_quiz_attempts[quizId] ?? [];
      return {
        ...prev,
        previous_quiz_attempts: {
          ...prev.previous_quiz_attempts,
          [quizId]: [
            {
              id: result.attempt_id,
              student_id: '',
              quiz_id: quizId,
              attempt_number: result.attempt_number,
              earned_points: result.earned_points,
              total_points: result.total_points,
              score_percent: result.score_percent,
              is_passed: result.is_passed,
              submitted_at: new Date().toISOString(),
            },
            ...existing,
          ],
        },
      };
    });
  }, []);

  const handleExerciseAttemptSaved = useCallback(
    (exerciseId: string, attempt: ExerciseAttemptSummary) => {
      setPayload((prev) => {
        if (!prev) return prev;
        const existing = prev.previous_exercise_attempts[exerciseId] ?? [];
        return {
          ...prev,
          previous_exercise_attempts: {
            ...prev.previous_exercise_attempts,
            [exerciseId]: [attempt, ...existing],
          },
        };
      });
    },
    [],
  );

  if (loading) return <Spinner label="Dərs yüklənir..." />;
  if (error || !payload) {
    return (
      <div className="space-y-4">
        <Alert variant="error" title="Dərs açılmadı">
          {error || 'Bu dərsə giriş icazəniz yoxdur.'}
        </Alert>
        <ButtonLink to="/dashboard/courses" variant="outline">
          <ArrowLeft className="h-4 w-4" />
          Mənim kurslarıma qayıt
        </ButtonLink>
      </div>
    );
  }

  const isCompleted = payload.progress_status === 'completed';
  const allOutlineLessons = outline.flatMap((m) => m.lessons);
  const completedOutlineCount = allOutlineLessons.filter(
    (l) => l.progress_status === 'completed',
  ).length;
  const coursePct =
    allOutlineLessons.length > 0
      ? Math.round((completedOutlineCount / allOutlineLessons.length) * 100)
      : null;

  const exerciseBlocks = payload.blocks.filter((b) => b.block_type === 'exercise' && b.exercise);
  const passedExercisesCount = exerciseBlocks.filter((b) =>
    (payload.previous_exercise_attempts[b.exercise!.id] ?? []).some((a) => a.status === 'passed'),
  ).length;

  const quizBlocks = payload.blocks.filter((b) => b.block_type === 'quiz' && b.quiz);
  const passedQuizzesCount = quizBlocks.filter((b) =>
    (payload.previous_quiz_attempts[b.quiz!.id] ?? []).some((a) => a.is_passed),
  ).length;

  return (
    <article className="mx-auto max-w-4xl space-y-8">
      <div className="space-y-3 border-b border-zinc-200 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to={`/dashboard/courses/${payload.course.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4338CA] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {payload.course.title} / {payload.module.title}
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            {coursePct !== null && (
              <Badge variant="brand">
                Kurs irəliləyişi: {completedOutlineCount}/{allOutlineLessons.length} ({coursePct}%)
              </Badge>
            )}
            <Badge variant="neutral">
              <Clock className="h-3 w-3" />
              {payload.lesson.estimated_minutes} dəq
            </Badge>
            {isCompleted && (
              <Badge variant="success">
                <CheckCircle2 className="h-3 w-3" />
                Tamamlanıb
              </Badge>
            )}
            {outline.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowOutline((prev) => !prev)}
              >
                <ListTree className="h-3.5 w-3.5" />
                {showOutline ? 'Mündəricatı gizlət' : 'Mündəricat'}
              </Button>
            )}
            {payload.course.programming_language === 'python' && (
              <ButtonLink
                to="/dashboard/lab"
                state={{
                  tab: 'python',
                  courseTitle: payload.course.title,
                  lessonTitle: payload.lesson.title,
                }}
                variant="outline"
                size="sm"
                data-testid="lesson-open-lab-link"
              >
                <Terminal className="h-3.5 w-3.5 text-[#4338CA]" />
                Laboratoriyada sına
              </ButtonLink>
            )}
            {payload.course.programming_language === 'sql' && (
              <ButtonLink
                to="/dashboard/lab?tab=sql"
                state={{
                  tab: 'sql',
                  courseTitle: payload.course.title,
                  lessonTitle: payload.lesson.title,
                }}
                variant="outline"
                size="sm"
                data-testid="lesson-open-sql-lab-link"
              >
                <Database className="h-3.5 w-3.5 text-[#4338CA]" />
                SQL Playground-da sına
              </ButtonLink>
            )}
            <WhatsAppSupportButton
              courseTitle={payload.course.title}
              lessonTitle={payload.lesson.title}
              label="Müəllimdən soruş"
              size="sm"
              variant="subtle"
              testId="lesson-header-whatsapp-support-link"
            />
          </div>
        </div>

        <h1 className="font-display text-2xl font-extrabold text-[#18181B] sm:text-3xl">
          {payload.lesson.title}
        </h1>
        {payload.lesson.summary && (
          <p className="text-sm leading-relaxed text-zinc-600">{payload.lesson.summary}</p>
        )}
      </div>

      {showOutline && outline.length > 0 && (
        <Card className="border-[#4338CA]/25 bg-[#FAFAF9]">
          <CardContent className="max-h-80 space-y-3 overflow-y-auto p-4">
            <p className="font-display text-xs font-bold tracking-wide text-[#312E81] uppercase">
              Kurs Mündəricatı
            </p>
            {outline.map((mod) => (
              <div key={mod.id} className="space-y-1">
                <p className="text-xs font-bold text-[#18181B]">{mod.title}</p>
                <div className="grid gap-1 sm:grid-cols-2">
                  {mod.lessons.map((les) => {
                    const active = les.id === payload.lesson.id;
                    const done = les.progress_status === 'completed';
                    return (
                      <Link
                        key={les.id}
                        to={
                          les.slug
                            ? `/dashboard/courses/${payload.course.slug}/lessons/${les.slug}`
                            : '#'
                        }
                        onClick={() => setShowOutline(false)}
                        className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs ${
                          active
                            ? 'bg-[#EEF2FF] font-bold text-[#312E81]'
                            : 'text-zinc-700 hover:bg-white'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        ) : (
                          <Circle className="h-3.5 w-3.5 shrink-0 text-zinc-300" />
                        )}
                        <span className="truncate">{les.title}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <LessonContentRenderer
        blocks={payload.blocks}
        courseTitle={payload.course.title}
        lessonTitle={payload.lesson.title}
        canTrackStudentActions={true}
        previousQuizAttempts={payload.previous_quiz_attempts}
        previousExerciseAttempts={payload.previous_exercise_attempts}
        onRunPython={handleRunPython}
        onQuizSubmitted={handleQuizSubmitted}
        onExerciseAttemptSaved={handleExerciseAttemptSaved}
      />

      <LessonTeacherSupportCard
        courseTitle={payload.course.title}
        lessonTitle={payload.lesson.title}
      />

      <div className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-5">
        <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-display text-sm font-bold text-[#18181B]">
              {isCompleted ? 'Bu dərsi tamamlamısınız!' : 'Dərsi bitirdiniz?'}
            </p>
            <p className="text-xs text-zinc-600">
              İrəliləyiş faizinizin yenilənməsi üçün dərsi tamamlandı kimi işarələyin.
            </p>
            {(exerciseBlocks.length > 0 || quizBlocks.length > 0) && (
              <div className="flex flex-wrap gap-2 pt-1 text-xs">
                {exerciseBlocks.length > 0 && (
                  <Badge
                    variant={
                      passedExercisesCount === exerciseBlocks.length ? 'success' : 'neutral'
                    }
                  >
                    Məşqlər: {passedExercisesCount}/{exerciseBlocks.length} keçilib
                  </Badge>
                )}
                {quizBlocks.length > 0 && (
                  <Badge variant={passedQuizzesCount === quizBlocks.length ? 'success' : 'neutral'}>
                    Quiz: {passedQuizzesCount}/{quizBlocks.length} keçilib
                  </Badge>
                )}
              </div>
            )}
          </div>
          <Button
            variant={isCompleted ? 'outline' : 'primary'}
            isLoading={savingProgress}
            onClick={handleToggleCompleted}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isCompleted ? 'Tamamlandı (geri al)' : 'Dərsi tamamlandı kimi işarələ'}
          </Button>
        </div>
        {progressError && <Alert variant="error">{progressError}</Alert>}
      </div>

      <nav
        aria-label="Dərs naviqasiyası"
        className="flex flex-wrap items-center justify-between gap-3 pt-2"
      >
        {payload.prev_lesson?.slug ? (
          <ButtonLink
            to={`/dashboard/courses/${payload.course.slug}/lessons/${payload.prev_lesson.slug}`}
            variant="outline"
            className="max-w-full"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">Əvvəlki: {payload.prev_lesson.title}</span>
          </ButtonLink>
        ) : (
          <span />
        )}

        {payload.next_lesson?.slug && (
          <ButtonLink
            to={`/dashboard/courses/${payload.course.slug}/lessons/${payload.next_lesson.slug}`}
            variant="primary"
            className="max-w-full"
          >
            <span className="truncate">Növbəti: {payload.next_lesson.title}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </ButtonLink>
        )}
      </nav>
    </article>
  );
}
