import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Globe, ListTree, Lock, PlayCircle, ShieldCheck } from 'lucide-react';
import type {
  Course,
  CurriculumOutlineModule,
  ExerciseAttemptSummary,
  LessonViewPayload,
  PublicExercise,
  QuizAttemptResult,
} from '@shared/types/domain';
import { Alert, Badge, Button, ButtonLink, Card, CardContent, Spinner } from '@/components/ui';
import {
  LessonTeacherSupportCard,
  WhatsAppSupportButton,
} from '@/components/support/WhatsAppSupportButton';
import { useOptionalAuth } from '@/app/AuthContext';
import { usePlatformSettings } from '@/app/SettingsContext';
import { useRegisterWhatsAppSupportContext } from '@/app/WhatsAppSupportContext';
import { LessonContentRenderer } from '@/features/lessons/LessonContentRenderer';
import { RegistrationInvitationCard } from '@/features/lessons/RegistrationInvitationCard';
import type { PythonRunOutcome } from '@/features/lessons/ExerciseBlock';
import { preloadPythonRuntime, runPythonExercise } from '@/features/python-runner/pythonRunner';
import { apiRequest, ApiError } from '@/lib/apiClient';

interface PublicOutlineData {
  course: Course;
  outline: CurriculumOutlineModule[];
  is_enrolled: boolean;
}

export function PublicLessonPage() {
  const { slug, lessonSlug } = useParams<{ slug: string; lessonSlug: string }>();
  const auth = useOptionalAuth();
  const viewer = auth?.user ?? null;
  const { settings } = usePlatformSettings();
  const [payload, setPayload] = useState<LessonViewPayload | null>(null);
  const [outline, setOutline] = useState<CurriculumOutlineModule[]>([]);
  const [showOutline, setShowOutline] = useState(false);
  const [restrictedInfo, setRestrictedInfo] = useState<{
    courseTitle?: string;
    moduleTitle?: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useRegisterWhatsAppSupportContext(payload?.course.title, payload?.lesson.title);

  useEffect(() => {
    if (!slug || !lessonSlug) return;
    const controller = new AbortController();
    window.scrollTo({ top: 0 });
    setLoading(true);
    setError(null);
    setRestrictedInfo(null);
    setPayload(null);

    apiRequest<PublicOutlineData>(`/api/public/courses/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
    })
      .then((res) => setOutline(res.outline))
      .catch(() => {});

    apiRequest<LessonViewPayload>(
      `/api/public/courses/${encodeURIComponent(slug)}/lessons/${encodeURIComponent(lessonSlug)}`,
      { signal: controller.signal },
    )
      .then(setPayload)
      .catch((err) => {
        if (controller.signal.aborted) return;
        if (err instanceof ApiError && err.status === 403 && err.code === 'LESSON_RESTRICTED') {
          const details = err.details as
            | { course_title?: string; module_title?: string }
            | undefined;
          setRestrictedInfo({
            courseTitle: details?.course_title,
            moduleTitle: details?.module_title,
          });
        } else {
          setError(err instanceof ApiError ? err.message : 'Dərs yüklənmədi.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [slug, lessonSlug, viewer?.profile.id, viewer?.isActiveStudent]);

  useEffect(() => {
    if (!payload) return;
    const hasPyodideExercise = payload.blocks.some(
      (b) => b.block_type === 'exercise' && b.exercise?.execution_mode === 'pyodide_worker',
    );
    if (hasPyodideExercise) {
      preloadPythonRuntime();
    }
  }, [payload]);

  const handleRunPython = useCallback(
    (
      code: string,
      exercise: PublicExercise,
      onStatus?: (stage: string) => void,
    ): Promise<PythonRunOutcome> => runPythonExercise(code, exercise, onStatus),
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

  if (loading) return <Spinner fullPage label="Dərs yüklənir..." />;

  if (restrictedInfo) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6">
        <Link
          to={`/courses/${slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4338CA] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kurs proqramına qayıt
        </Link>
        <RegistrationInvitationCard
          courseTitle={restrictedInfo.courseTitle}
          restrictedModuleTitle={restrictedInfo.moduleTitle}
        />
      </div>
    );
  }

  if (error || !payload) {
    return (
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-14">
        <Alert variant="error">{error || 'Dərs tapılmadı.'}</Alert>
        <ButtonLink to="/courses" variant="outline">
          Kurslara qayıt
        </ButtonLink>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6">
      <div className="space-y-3 border-b border-zinc-200 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to={`/courses/${payload.course.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4338CA] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {payload.course.title} • {payload.module.title}
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            {payload.module.is_public && (
              <Badge variant="amber">
                <Globe className="h-3 w-3" />
                Pulsuz giriş dərsi
              </Badge>
            )}
            <Badge variant="neutral">
              <Clock className="h-3 w-3" />
              {payload.lesson.estimated_minutes} dəq
            </Badge>
            {outline.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowOutline((prev) => !prev)}
              >
                <ListTree className="h-3.5 w-3.5" />
                {showOutline ? 'Kurikulumu gizlət' : 'Kurikulum'}
              </Button>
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
        <Card className="border-zinc-200 bg-[#FAFAF9]">
          <CardContent className="max-h-80 space-y-3 overflow-y-auto p-4">
            <p className="font-display text-xs font-bold tracking-wide text-zinc-600 uppercase">
              Kurs Mündəricatı (İctimai və Məhdud Modullar)
            </p>
            {outline.map((mod) => (
              <div key={mod.id} className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#18181B]">{mod.title}</p>
                  {mod.can_access ? (
                    <Badge variant="amber">Açıq</Badge>
                  ) : (
                    <Badge variant="neutral">
                      <Lock className="h-3 w-3" /> Təsdiqli tələbələr üçün
                    </Badge>
                  )}
                </div>
                <div className="grid gap-1 sm:grid-cols-2">
                  {mod.lessons.map((les) => {
                    const active = les.id === payload.lesson.id;
                    if (!mod.can_access || !les.slug) {
                      return (
                        <div
                          key={les.id}
                          className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-zinc-400"
                        >
                          <Lock className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{les.title}</span>
                        </div>
                      );
                    }
                    return (
                      <Link
                        key={les.id}
                        to={`/courses/${payload.course.slug}/lessons/${les.slug}`}
                        onClick={() => setShowOutline(false)}
                        className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs ${
                          active
                            ? 'bg-[#EEF2FF] font-bold text-[#312E81]'
                            : 'text-zinc-700 hover:bg-white'
                        }`}
                      >
                        <PlayCircle className="h-3.5 w-3.5 shrink-0 text-[#4338CA]" />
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
        canTrackStudentActions={payload.is_enrolled}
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

      {viewer?.isAdmin && (
        <Alert variant="info" title="Administrator önizləmə rejimi">
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs">
              Bu dərsi administrator hesabı ilə önizləyirsiniz. Tələbə WhatsApp dəstək düymələri
              administrator görünüşündə göstərilmir.
            </span>
            <ButtonLink
              to={`/admin/lessons/${payload.lesson.id}/editor`}
              variant="secondary"
              size="sm"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              CMS Redaktorunda aç
            </ButtonLink>
          </div>
        </Alert>
      )}

      {payload.is_enrolled && (
        <Alert variant="success" title="Bu kurs hesabınıza təyin olunub">
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs">
              Dərsi tamamlandı kimi işarələmək və tam irəliləyişi izləmək üçün Tələbə Paneli
              görünüşündə davam edə bilərsiniz.
            </span>
            <ButtonLink
              to={`/dashboard/courses/${payload.course.slug}/lessons/${payload.lesson.slug}`}
              variant="primary"
              size="sm"
            >
              Tələbə Panelində aç
              <ArrowRight className="h-3.5 w-3.5" />
            </ButtonLink>
          </div>
        </Alert>
      )}

      {payload.is_last_public_lesson && (
        <div className="pt-4">
          <RegistrationInvitationCard courseTitle={payload.course.title} />
        </div>
      )}

      <nav
        aria-label="İctimai dərs naviqasiyası"
        className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-6"
      >
        {payload.prev_lesson && !payload.prev_lesson.is_locked && payload.prev_lesson.slug ? (
          <ButtonLink
            to={`/courses/${payload.course.slug}/lessons/${payload.prev_lesson.slug}`}
            variant="outline"
            className="max-w-full"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">Əvvəlki: {payload.prev_lesson.title}</span>
          </ButtonLink>
        ) : (
          <ButtonLink to={`/courses/${payload.course.slug}`} variant="ghost">
            Kurs proqramı
          </ButtonLink>
        )}

        {payload.next_lesson && !payload.next_lesson.is_locked && payload.next_lesson.slug ? (
          <ButtonLink
            to={`/courses/${payload.course.slug}/lessons/${payload.next_lesson.slug}`}
            variant="primary"
            className="max-w-full"
          >
            <span className="truncate">Növbəti: {payload.next_lesson.title}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </ButtonLink>
        ) : payload.next_lesson?.is_locked && viewer?.isActiveStudent ? (
          <ButtonLink to="/dashboard" variant="outline">
            <Lock className="h-4 w-4 shrink-0" />
            Növbəti modul üçün kurs təyinatı lazımdır
          </ButtonLink>
        ) : payload.next_lesson?.is_locked && viewer && !viewer.isAdmin ? (
          <ButtonLink to="/application-status" variant="accent">
            <Lock className="h-4 w-4 shrink-0" />
            Müraciət statusuna bax
          </ButtonLink>
        ) : payload.next_lesson?.is_locked && !viewer && settings.registration_enabled ? (
          <ButtonLink to="/register" variant="accent">
            <Lock className="h-4 w-4 shrink-0" />
            Növbəti modul üçün qeydiyyat et
          </ButtonLink>
        ) : null}
      </nav>
    </article>
  );
}
