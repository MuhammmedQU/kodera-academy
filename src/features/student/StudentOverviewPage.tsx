import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardList,
  Clock,
  Code2,
  Compass,
  HelpCircle,
  History,
  PlayCircle,
} from 'lucide-react';
import type { StudentProgressOverview } from '@shared/types/domain';
import {
  Alert,
  Badge,
  ButtonLink,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Spinner,
} from '@/components/ui';
import { useAuth } from '@/app/AuthContext';
import { apiRequest, ApiError } from '@/lib/apiClient';
import { formatDateAz, formatDurationAz } from '@/lib/formatters';

export function StudentOverviewPage() {
  const { user } = useAuth();
  const [overview, setOverview] = useState<StudentProgressOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pendingTab, setPendingTab] = useState<'quizzes' | 'exercises' | 'assignments'>('quizzes');

  useEffect(() => {
    const controller = new AbortController();
    apiRequest<StudentProgressOverview>('/api/student/progress', { signal: controller.signal })
      .then(setOverview)
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err instanceof ApiError ? err.message : 'Tələbə paneli məlumatları yüklənmədi.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  if (loading) return <Spinner label="Tələbə paneliniz hazırlanır..." />;

  const courses = overview?.courses ?? [];
  const stats = overview?.stats ?? {
    enrolled_courses: courses.length,
    completed_courses: 0,
    completed_lessons: 0,
    total_lessons: 0,
    overall_progress_percent: 0,
    completed_study_minutes: 0,
    quizzes_passed: 0,
    total_quizzes: 0,
    average_quiz_score: null,
    exercises_passed: 0,
    total_exercises: 0,
    pending_assignments_count: 0,
  };
  const lastVisited = overview?.last_visited_lesson ?? null;
  const learningPlan = overview?.learning_plan;
  const nextRecommended = learningPlan?.next_recommended_lesson ?? null;
  const unfinishedQuizzes = learningPlan?.unfinished_quizzes ?? [];
  const unfinishedExercises = learningPlan?.unfinished_exercises ?? [];
  const pendingAssignments = learningPlan?.pending_assignments ?? [];
  const roadmap = learningPlan?.roadmap ?? [];
  const recentQuizzes = (overview?.quiz_attempts ?? []).slice(0, 5);
  const recentActivity = overview?.recent_activity ?? [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-extrabold text-[#18181B] sm:text-3xl">
            Xoş gəldiniz, {user?.profile.full_name}!
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Təyin olunmuş kurslarınız, şəxsi öyrənmə planınız, irəliləyişiniz və son nəticələriniz
            burada avtomatik sinxronlaşdırılır.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink to="/dashboard/courses" variant="outline" size="sm">
            <BookOpen className="h-4 w-4" />
            Kurslarım
          </ButtonLink>
          <ButtonLink to="/dashboard/progress" variant="outline" size="sm">
            <Award className="h-4 w-4" />
            Ətraflı nəticələr
          </ButtonLink>
        </div>
      </div>

      {error && <Alert variant="error">{error}</Alert>}

      {/* Learning Statistics Strip */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" data-testid="student-stats-grid">
        <Card>
          <CardContent className="flex items-center justify-between gap-3 p-5">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-zinc-500 uppercase">Təyinli kurslar</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
                {stats.enrolled_courses}
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">
                {stats.completed_courses > 0
                  ? `${stats.completed_courses} kurs tamamlanıb`
                  : 'Aktiv tədris planı'}
              </p>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4338CA]">
              <BookOpen className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between gap-3 p-5">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-zinc-500 uppercase">Tamamlanmış dərs</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
                {stats.completed_lessons} / {stats.total_lessons}
              </p>
              <p className="mt-0.5 text-xs font-medium text-emerald-700">
                Ümumi irəliləyiş: {stats.overall_progress_percent}%
              </p>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between gap-3 p-5">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-zinc-500 uppercase">Quiz nəticələri</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
                {stats.quizzes_passed} / {stats.total_quizzes}
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">
                {stats.average_quiz_score !== null
                  ? `Orta bal: ${stats.average_quiz_score}%`
                  : 'Hələ quiz tamamlanmayıb'}
              </p>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
              <Award className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between gap-3 p-5">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-zinc-500 uppercase">Praktik məşqlər</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
                {stats.exercises_passed} / {stats.total_exercises}
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">
                {stats.completed_study_minutes > 0
                  ? `Təhsil vaxtı: ${formatDurationAz(stats.completed_study_minutes)}`
                  : 'Kod yazaraq öyrənin'}
              </p>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <Code2 className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Next Recommended Lesson + Last Visited Lesson */}
      {(nextRecommended || lastVisited) && (
        <div className="grid gap-4 lg:grid-cols-3">
          {nextRecommended ? (
            <Card
              data-testid="next-recommended-lesson-card"
              className={`border-[#4338CA]/30 bg-gradient-to-r from-[#EEF2FF] via-white to-white ${
                lastVisited ? 'lg:col-span-2' : 'lg:col-span-3'
              }`}
            >
              <CardContent className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="brand">
                      {nextRecommended.reason === 'resume_in_progress'
                        ? 'Qaldığın yerdən davam et'
                        : 'Növbəti tövsiyə olunan dərs'}
                    </Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                      <Clock className="h-3.5 w-3.5" />
                      {nextRecommended.estimated_minutes} dəq
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#18181B]">
                    {nextRecommended.lesson_title}
                  </h2>
                  <p className="text-sm text-zinc-600">
                    {nextRecommended.course_title} • {nextRecommended.module_title}
                  </p>
                </div>
                <ButtonLink
                  to={`/dashboard/courses/${nextRecommended.course_slug}/lessons/${nextRecommended.lesson_slug}`}
                  variant="primary"
                  className="shrink-0"
                >
                  <PlayCircle className="h-4 w-4" />
                  Dərsə davam et
                </ButtonLink>
              </CardContent>
            </Card>
          ) : courses.length > 0 ? (
            <Card
              className={`border-emerald-200 bg-emerald-50/60 ${
                lastVisited ? 'lg:col-span-2' : 'lg:col-span-3'
              }`}
            >
              <CardContent className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <Badge variant="success">Bütün dərslər tamamlandı!</Badge>
                  <h2 className="font-display text-lg font-bold text-emerald-950">
                    Təyin olunmuş bütün dərsləri bitirmisiniz
                  </h2>
                  <p className="text-sm text-emerald-900/80">
                    İstənilən dərsi təkrar aça və ya tamamlanmamış quiz və məşqləri nəzərdən keçirə
                    bilərsiniz.
                  </p>
                </div>
                <ButtonLink to="/dashboard/progress" variant="outline" className="shrink-0">
                  Nəticələrə bax
                </ButtonLink>
              </CardContent>
            </Card>
          ) : null}

          {lastVisited && (
            <Card data-testid="last-visited-lesson-card" className="border-zinc-200 bg-white">
              <CardContent className="flex h-full flex-col justify-between gap-3 p-5">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 uppercase">
                      <History className="h-3.5 w-3.5 text-[#4338CA]" />
                      Son ziyarət edilən dərs
                    </span>
                    <Badge variant={lastVisited.status === 'completed' ? 'success' : 'brand'}>
                      {lastVisited.status === 'completed' ? 'Tamamlanıb' : 'Davam edir'}
                    </Badge>
                  </div>
                  <p className="font-display text-sm font-bold text-[#18181B]">
                    {lastVisited.lesson_title}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {lastVisited.course_title} • {formatDateAz(lastVisited.last_accessed_at)}
                  </p>
                </div>
                <ButtonLink
                  to={`/dashboard/courses/${lastVisited.course_slug}/lessons/${lastVisited.lesson_slug}`}
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  Yenidən aç
                  <ArrowRight className="h-3.5 w-3.5" />
                </ButtonLink>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Enrolled Courses */}
      {courses.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="Hələ hesabınıza kurs təyin olunmayıb"
          description="Hesabınız təsdiqlənib və aktivdir. Administrator sizə kurs təyin etdikdə kurslarınız və şəxsi öyrənmə planınız burada görünəcək. Bu müddətdə ictimai pulsuz dərsləri oxuya bilərsiniz."
          action={
            <ButtonLink to="/courses" variant="outline">
              İctimai kurslara bax
            </ButtonLink>
          }
        />
      ) : (
        <>
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#18181B]">Mənim Kurslarım</h2>
              <Link
                to="/dashboard/courses"
                className="text-sm font-semibold text-[#4338CA] hover:underline"
              >
                Hamısına bax
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {courses.map((item) => (
                <Card key={item.enrollment.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="brand">
                        {item.course.programming_language.toUpperCase()}
                      </Badge>
                      <span className="text-xs font-semibold text-zinc-600">
                        {item.progress_percent}% tamamlandı
                      </span>
                    </div>
                    <CardTitle as="h3" className="mt-1">
                      {item.course.title}
                    </CardTitle>
                    <CardDescription>
                      {item.completed_lessons} / {item.total_lessons} dərs tamamlanıb
                      {item.last_visited_lesson_title
                        ? ` • Son baxılan: ${item.last_visited_lesson_title}`
                        : ''}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div
                      role="progressbar"
                      aria-valuenow={item.progress_percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${item.course.title} irəliləyişi`}
                      className="h-2 w-full overflow-hidden rounded-full bg-zinc-100"
                    >
                      <div
                        className="h-full rounded-full bg-[#4338CA] transition-all"
                        style={{ width: `${item.progress_percent}%` }}
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <ButtonLink
                        to={`/dashboard/courses/${item.course.slug}`}
                        variant="outline"
                        size="sm"
                      >
                        Kurikulum
                      </ButtonLink>
                      {item.next_lesson_slug && (
                        <ButtonLink
                          to={`/dashboard/courses/${item.course.slug}/lessons/${item.next_lesson_slug}`}
                          variant="primary"
                          size="sm"
                        >
                          Davam et
                          <ArrowRight className="h-4 w-4" />
                        </ButtonLink>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Personal Learning Plan: Roadmap + Pending / Unfinished Tasks */}
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#18181B]">
                Şəxsi Öyrənmə Planı
              </h2>
              <p className="mt-0.5 text-sm text-zinc-600">
                Addım-addım modul yol xəritəniz, tamamlanmamış quiz-lər, praktik məşqlər və
                gözləyən tapşırıqlar.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Simple Learning Roadmap */}
              <Card data-testid="learning-roadmap-card">
                <CardHeader>
                  <CardTitle as="h3" className="flex items-center gap-2 text-base">
                    <Compass className="h-5 w-5 text-[#4338CA]" />
                    Öyrənmə Yol Xəritəsi
                  </CardTitle>
                  <CardDescription>
                    Tamamlanmış, cari və qarşıdakı modullar üzrə ardıcıl plan
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  {roadmap.map((courseMap) => (
                    <div key={courseMap.course_id} className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Link
                          to={`/dashboard/courses/${courseMap.course_slug}`}
                          className="font-display text-sm font-bold text-[#18181B] hover:text-[#4338CA]"
                        >
                          {courseMap.course_title}
                        </Link>
                        <span className="text-xs font-semibold text-[#4338CA]">
                          {courseMap.completed_lessons}/{courseMap.total_lessons} dərs (
                          {courseMap.progress_percent}%)
                        </span>
                      </div>

                      <ol className="space-y-2">
                        {courseMap.modules.map((mod) => (
                          <li
                            key={mod.module_id}
                            className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3 text-xs ${
                              mod.status === 'completed'
                                ? 'border-emerald-200/80 bg-emerald-50/50'
                                : mod.status === 'in_progress'
                                  ? 'border-[#4338CA]/35 bg-[#EEF2FF]/45'
                                  : 'border-zinc-200/80 bg-[#FAFAF9]'
                            }`}
                          >
                            <div className="flex min-w-0 flex-1 items-center gap-2.5">
                              {mod.status === 'completed' ? (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                              ) : mod.status === 'in_progress' ? (
                                <PlayCircle className="h-4 w-4 shrink-0 text-[#4338CA]" />
                              ) : (
                                <Circle className="h-4 w-4 shrink-0 text-zinc-300" />
                              )}
                              <div className="min-w-0">
                                <p className="truncate font-semibold text-[#18181B]">
                                  {mod.module_title}
                                </p>
                                <p className="text-[11px] text-zinc-500">
                                  {mod.completed_lessons} / {mod.total_lessons} dərs (
                                  {mod.progress_percent}%)
                                </p>
                              </div>
                            </div>

                            {mod.status === 'completed' ? (
                              <Badge variant="success">Tamamlandı</Badge>
                            ) : mod.next_lesson_slug ? (
                              <Link
                                to={`/dashboard/courses/${courseMap.course_slug}/lessons/${mod.next_lesson_slug}`}
                                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 font-semibold text-[#4338CA] shadow-2xs ring-1 ring-[#4338CA]/20 hover:bg-[#EEF2FF]"
                              >
                                {mod.status === 'in_progress' ? 'Davam et' : 'Başla'}
                                <ArrowRight className="h-3 w-3" />
                              </Link>
                            ) : null}
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Unfinished Quizzes, Exercises & Pending Assignments */}
              <Card data-testid="pending-tasks-card">
                <CardHeader>
                  <CardTitle as="h3" className="flex items-center gap-2 text-base">
                    <ClipboardList className="h-5 w-5 text-[#F59E0B]" />
                    Tamamlanmamış Tapşırıqlar
                  </CardTitle>
                  <CardDescription>
                    Keçilməmiş quiz-lər, praktik məşqlər və gözləyən layihə tapşırıqları
                  </CardDescription>
                  <div
                    role="tablist"
                    aria-label="Tamamlanmamış tapşırıq kateqoriyaları"
                    className="mt-2 flex flex-wrap gap-1.5"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={pendingTab === 'quizzes'}
                      onClick={() => setPendingTab('quizzes')}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        pendingTab === 'quizzes'
                          ? 'bg-[#4338CA] text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      }`}
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      Quiz-lər ({unfinishedQuizzes.length})
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={pendingTab === 'exercises'}
                      onClick={() => setPendingTab('exercises')}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        pendingTab === 'exercises'
                          ? 'bg-[#4338CA] text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      }`}
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      Məşqlər ({unfinishedExercises.length})
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={pendingTab === 'assignments'}
                      onClick={() => setPendingTab('assignments')}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        pendingTab === 'assignments'
                          ? 'bg-[#4338CA] text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      }`}
                    >
                      <ClipboardList className="h-3.5 w-3.5" />
                      Tapşırıqlar ({pendingAssignments.length})
                    </button>
                  </div>
                </CardHeader>
                <CardContent>
                  {pendingTab === 'quizzes' && (
                    <div className="space-y-2.5">
                      {unfinishedQuizzes.length === 0 ? (
                        <p className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-emerald-900">
                          Əla! Təyin olunmuş kurslarınızdakı bütün quiz-lərdən keçmisiniz.
                        </p>
                      ) : (
                        <>
                          {unfinishedQuizzes.slice(0, 6).map((q) => (
                            <div
                              key={q.quiz_id}
                              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-[#FAFAF9] p-3 text-xs"
                            >
                              <div className="min-w-0 flex-1">
                                <p className="truncate font-semibold text-[#18181B]">
                                  {q.quiz_title}
                                </p>
                                <p className="truncate text-zinc-500">
                                  {q.course_title} • {q.lesson_title}
                                </p>
                                <p className="mt-0.5 text-[11px] text-zinc-500">
                                  Keçid balı: {q.passing_score_percent}%
                                  {q.best_score_percent !== null
                                    ? ` • Ən yaxşı nəticə: ${q.best_score_percent}% (${q.attempts_count} cəhd)`
                                    : ' • Hələ cəhd edilməyib'}
                                </p>
                              </div>
                              <Link
                                to={`/dashboard/courses/${q.course_slug}/lessons/${q.lesson_slug}`}
                                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 font-semibold text-[#4338CA] ring-1 ring-zinc-200 hover:bg-[#EEF2FF]"
                              >
                                Dərsə keç
                                <ArrowRight className="h-3 w-3" />
                              </Link>
                            </div>
                          ))}
                          {unfinishedQuizzes.length > 6 && (
                            <p className="text-center text-xs text-zinc-500">
                              + daha {unfinishedQuizzes.length - 6} tamamlanmamış quiz
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  )}

                  {pendingTab === 'exercises' && (
                    <div className="space-y-2.5">
                      {unfinishedExercises.length === 0 ? (
                        <p className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-emerald-900">
                          Əla! Təyin olunmuş kurslarınızdakı bütün praktik məşqləri həll etmisiniz.
                        </p>
                      ) : (
                        <>
                          {unfinishedExercises.slice(0, 6).map((ex) => (
                            <div
                              key={ex.exercise_id}
                              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-[#FAFAF9] p-3 text-xs"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <p className="truncate font-semibold text-[#18181B]">
                                    {ex.exercise_title}
                                  </p>
                                  <Badge variant="amber">
                                    {ex.programming_language.toUpperCase()}
                                  </Badge>
                                </div>
                                <p className="truncate text-zinc-500">
                                  {ex.course_title} • {ex.lesson_title}
                                </p>
                                <p className="mt-0.5 text-[11px] text-zinc-500">
                                  {ex.attempts_count > 0
                                    ? `${ex.attempts_count} cəhd edilib — bütün testləri keçməyə davam edin`
                                    : 'Hələ həll edilməyib'}
                                </p>
                              </div>
                              <Link
                                to={`/dashboard/courses/${ex.course_slug}/lessons/${ex.lesson_slug}`}
                                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 font-semibold text-[#4338CA] ring-1 ring-zinc-200 hover:bg-[#EEF2FF]"
                              >
                                Kod yaz
                                <ArrowRight className="h-3 w-3" />
                              </Link>
                            </div>
                          ))}
                          {unfinishedExercises.length > 6 && (
                            <p className="text-center text-xs text-zinc-500">
                              + daha {unfinishedExercises.length - 6} tamamlanmamış praktik məşq
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  )}

                  {pendingTab === 'assignments' && (
                    <div className="space-y-2.5">
                      {pendingAssignments.length === 0 ? (
                        <div className="rounded-xl border border-zinc-200 bg-[#FAFAF9] p-4 text-xs leading-relaxed text-zinc-600">
                          <p className="font-semibold text-[#18181B]">
                            Hazırda gözləyən müəllim tapşırığı yoxdur.
                          </p>
                          <p className="mt-1">
                            Müəllim tərəfindən verilən praktiki layihə tapşırıqları və son
                            təslim tarixləri burada izlənəcək. Hazırda dərslərdəki praktik məşqləri
                            və quiz-ləri tamamlamağa davam edə bilərsiniz.
                          </p>
                        </div>
                      ) : (
                        pendingAssignments.map((asg) => (
                          <div
                            key={asg.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-[#FAFAF9] p-3 text-xs"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-semibold text-[#18181B]">{asg.title}</p>
                              <p className="text-zinc-500">
                                {asg.course_title}
                                {asg.due_at ? ` • Son tarix: ${formatDateAz(asg.due_at)}` : ''}
                              </p>
                            </div>
                            <Badge variant="amber">Gözləyir</Badge>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Quiz Results & Recent Activity Feed */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle as="h3" className="flex items-center gap-2 text-base">
                    <Award className="h-5 w-5 text-[#4338CA]" />
                    Son Quiz Nəticələri
                  </CardTitle>
                  <Link
                    to="/dashboard/progress"
                    className="text-xs font-semibold text-[#4338CA] hover:underline"
                  >
                    Tam tarixçə
                  </Link>
                </div>
                <CardDescription>Server tərəfindən qiymətləndirilmiş son cəhdlər</CardDescription>
              </CardHeader>
              <CardContent>
                {recentQuizzes.length === 0 ? (
                  <p className="text-sm text-zinc-500">
                    Hələ quiz göndərməmisiniz. Dərslərdəki quiz-ləri həll etdikcə nəticələriniz
                    burada görünəcək.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {recentQuizzes.map((att) => (
                      <div
                        key={att.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FAFAF9] p-3 text-sm"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#18181B]">
                            {att.quiz_title || 'Quiz'} (Cəhd #{att.attempt_number})
                          </p>
                          <p className="text-xs text-zinc-500">{formatDateAz(att.submitted_at)}</p>
                        </div>
                        <Badge variant={att.is_passed ? 'success' : 'amber'}>
                          {att.score_percent}% ({att.earned_points}/{att.total_points})
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card data-testid="recent-activity-card">
              <CardHeader>
                <CardTitle as="h3" className="flex items-center gap-2 text-base">
                  <Activity className="h-5 w-5 text-emerald-600" />
                  Son Fəaliyyətlər
                </CardTitle>
                <CardDescription>
                  Tamamlanmış və ziyarət edilmiş dərslər, quiz-lər və məşq cəhdləri
                </CardDescription>
              </CardHeader>
              <CardContent>
                {recentActivity.length === 0 ? (
                  <p className="text-sm text-zinc-500">
                    Hələ öyrənmə fəaliyyətiniz qeydə alınmayıb. İlk dərsinizi açaraq başlayın.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {recentActivity.slice(0, 8).map((ev) => (
                      <div
                        key={ev.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FAFAF9] p-3 text-sm"
                      >
                        <div className="min-w-0 flex-1">
                          {ev.course_slug && ev.lesson_slug ? (
                            <Link
                              to={`/dashboard/courses/${ev.course_slug}/lessons/${ev.lesson_slug}`}
                              className="block truncate font-semibold text-[#18181B] hover:text-[#4338CA]"
                            >
                              {ev.title}
                            </Link>
                          ) : (
                            <p className="truncate font-semibold text-[#18181B]">{ev.title}</p>
                          )}
                          <p className="truncate text-xs text-zinc-500">
                            {ev.subtitle} • {formatDateAz(ev.occurred_at)}
                          </p>
                        </div>
                        <Badge variant={ev.status_variant}>{ev.status_label}</Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
