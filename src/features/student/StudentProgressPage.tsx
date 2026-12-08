import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  Database,
  FolderKanban,
  History,
} from 'lucide-react';
import {
  getProjectBySlug,
  PROJECT_STATUS_LABELS,
  PROJECT_VERIFICATION_LABELS,
} from '@shared/content/projects';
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
  Spinner,
} from '@/components/ui';
import { apiRequest, ApiError } from '@/lib/apiClient';
import { formatAttemptStatusAz, formatDateAz, formatDurationAz } from '@/lib/formatters';

export function StudentProgressPage() {
  const [data, setData] = useState<StudentProgressOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    apiRequest<StudentProgressOverview>('/api/student/progress', { signal: controller.signal })
      .then(setData)
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err instanceof ApiError ? err.message : 'İrəliləyiş yüklənmədi.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  if (loading) return <Spinner label="İrəliləyiş məlumatları yüklənir..." />;
  if (error || !data) return <Alert variant="error">{error || 'Məlumat tapılmadı.'}</Alert>;

  const { stats, last_visited_lesson: lastVisited } = data;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-[#18181B]">
          Öyrənmə İrəliləyişi və Nəticələr
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Tamamlanmış dərsləriniz, quiz ballarınız, praktik məşq cəhdləriniz və cihazlararası
          sinxronlaşdırılmış öyrənmə statistikası.
        </p>
      </div>

      {/* Summary Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs font-semibold text-zinc-500 uppercase">Ümumi irəliləyiş</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#4338CA]">
              {stats.overall_progress_percent}%
            </p>
            <p className="text-xs text-zinc-500">
              {stats.completed_lessons} / {stats.total_lessons} dərs tamamlandı
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs font-semibold text-zinc-500 uppercase">Keçilən quiz-lər</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
              {stats.quizzes_passed} / {stats.total_quizzes}
            </p>
            <p className="text-xs text-zinc-500">
              {stats.average_quiz_score !== null
                ? `Orta bal: ${stats.average_quiz_score}%`
                : 'Cəhd edilməyib'}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs font-semibold text-zinc-500 uppercase">Həll edilən məşqlər</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
              {stats.exercises_passed} / {stats.total_exercises}
            </p>
            <p className="text-xs text-zinc-500">Praktik kod tapşırıqları</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs font-semibold text-zinc-500 uppercase">Tamamlanan tədris vaxtı</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
              {stats.completed_study_minutes > 0
                ? formatDurationAz(stats.completed_study_minutes)
                : '0 dəq'}
            </p>
            <p className="text-xs text-zinc-500">Təxmini öyrənmə müddəti</p>
          </CardContent>
        </Card>
      </div>

      {lastVisited && (
        <Card className="border-[#4338CA]/25 bg-[#EEF2FF]/35">
          <CardContent className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#312E81] uppercase">
                  <History className="h-3.5 w-3.5" />
                  Son ziyarət etdiyiniz dərs
                </span>
                <Badge variant={lastVisited.status === 'completed' ? 'success' : 'brand'}>
                  {lastVisited.status === 'completed' ? 'Tamamlanıb' : 'Davam edir'}
                </Badge>
              </div>
              <p className="font-display text-base font-bold text-[#18181B]">
                {lastVisited.lesson_title}
              </p>
              <p className="text-xs text-zinc-600">
                {lastVisited.course_title} • {lastVisited.module_title} •{' '}
                {formatDateAz(lastVisited.last_accessed_at)}
              </p>
            </div>
            <ButtonLink
              to={`/dashboard/courses/${lastVisited.course_slug}/lessons/${lastVisited.lesson_slug}`}
              variant="primary"
              size="sm"
              className="shrink-0"
            >
              Dərsi aç
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </CardContent>
        </Card>
      )}

      {data.courses.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle as="h2" className="flex items-center gap-2 text-base">
              <BookOpen className="h-5 w-5 text-[#4338CA]" />
              Kurslar üzrə ümumi irəliləyiş ({data.courses.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.courses.map((item) => (
              <div key={item.enrollment.id} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <Link
                    to={`/dashboard/courses/${item.course.slug}`}
                    className="font-semibold text-[#18181B] hover:text-[#4338CA]"
                  >
                    {item.course.title}
                  </Link>
                  <span className="text-xs font-semibold text-[#4338CA]">
                    {item.completed_lessons} / {item.total_lessons} dərs ({item.progress_percent}%)
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={item.progress_percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${item.course.title} irəliləyişi`}
                  className="h-2 w-full overflow-hidden rounded-full bg-zinc-100"
                >
                  <div
                    className="h-full rounded-full bg-[#4338CA]"
                    style={{ width: `${item.progress_percent}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle as="h2" className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            Tamamlanmış Dərslər ({data.completed_lessons.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.completed_lessons.length === 0 ? (
            <p className="text-sm text-zinc-500">Hələ tamamlanmış dərs yoxdur.</p>
          ) : (
            <div className="divide-y divide-zinc-100">
              {data.completed_lessons.map((item) => (
                <div
                  key={item.lesson_id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                >
                  <div>
                    <Link
                      to={`/dashboard/courses/${item.course_slug}/lessons/${item.lesson_slug}`}
                      className="font-semibold text-[#18181B] hover:text-[#4338CA]"
                    >
                      {item.lesson_title}
                    </Link>
                    <p className="text-xs text-zinc-500">{item.course_title}</p>
                  </div>
                  <span className="text-xs text-zinc-400">{formatDateAz(item.completed_at)}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle as="h2" className="flex items-center gap-2 text-base">
              <Award className="h-5 w-5 text-[#4338CA]" />
              Quiz Nəticələri ({data.quiz_attempts.length})
            </CardTitle>
            <CardDescription>Server tərəfindən qiymətləndirilmiş cəhdlər</CardDescription>
          </CardHeader>
          <CardContent>
            {data.quiz_attempts.length === 0 ? (
              <p className="text-sm text-zinc-500">Hələ quiz cəhdiniz yoxdur.</p>
            ) : (
              <div className="space-y-2.5">
                {data.quiz_attempts.map((att) => (
                  <div
                    key={att.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FAFAF9] p-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[#18181B]">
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

        <Card>
          <CardHeader>
            <CardTitle as="h2" className="flex items-center gap-2 text-base">
              <Code2 className="h-5 w-5 text-[#F59E0B]" />
              Məşq Cəhdləri ({data.exercise_attempts.length})
            </CardTitle>
            <CardDescription>Brauzer Python icrası nəticələri</CardDescription>
          </CardHeader>
          <CardContent>
            {data.exercise_attempts.length === 0 ? (
              <p className="text-sm text-zinc-500">Hələ məşq cəhdiniz yoxdur.</p>
            ) : (
              <div className="space-y-2.5">
                {data.exercise_attempts.map((att) => (
                  <div
                    key={att.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FAFAF9] p-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[#18181B]">
                        {att.exercise_title || 'Praktik məşq'}
                      </p>
                      <p className="text-xs text-zinc-500">
                        Testlər: {att.passed_tests} / {att.total_tests} •{' '}
                        {formatDateAz(att.created_at)}
                      </p>
                    </div>
                    <Badge
                      variant={
                        att.status === 'passed'
                          ? 'success'
                          : att.status === 'timeout'
                            ? 'amber'
                            : 'danger'
                      }
                    >
                      {formatAttemptStatusAz(att.status)}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Phase 2: Server-Verified SQL Exercises & Project Submissions */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle as="h2" className="flex items-center gap-2 text-base">
                <FolderKanban className="h-5 w-5 text-[#4338CA]" />
                Layihə İrəliləyişi ({stats.projects_completed ?? 0} / {stats.total_projects ?? 24})
              </CardTitle>
              <Link
                to="/dashboard/projects"
                className="text-xs font-semibold text-[#4338CA] hover:underline"
              >
                Kataloqa keç
              </Link>
            </div>
            <CardDescription>
              Server tərəfindən yoxlanılan layihə statusları və müəllim rəyləri
            </CardDescription>
          </CardHeader>
          <CardContent>
            {(data.project_submissions ?? []).length === 0 ? (
              <p className="text-sm text-zinc-500">
                Hələ layihə başlamamısınız. 24 real layihədən birini seçib başlaya bilərsiniz.
              </p>
            ) : (
              <div className="space-y-2.5">
                {(data.project_submissions ?? []).map((row) => {
                  const def = getProjectBySlug(row.project_slug);
                  return (
                    <div
                      key={row.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FAFAF9] p-3 text-sm"
                    >
                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/dashboard/projects/${row.project_slug}`}
                          className="block truncate font-semibold text-[#18181B] hover:text-[#4338CA]"
                        >
                          {def?.title ?? row.project_slug}
                        </Link>
                        <p className="text-xs text-zinc-500">
                          {row.total_tests > 0
                            ? `Testlər: ${row.passed_tests}/${row.total_tests} • `
                            : ''}
                          {formatDateAz(row.updated_at)}
                        </p>
                        {row.teacher_feedback && (
                          <p className="mt-1 line-clamp-2 text-xs text-zinc-700">
                            <span className="font-semibold">Müəllim rəyi:</span>{' '}
                            {row.teacher_feedback}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {row.verification_source !== 'none' && (
                          <Badge
                            variant={
                              row.verification_source === 'teacher_approved'
                                ? 'success'
                                : row.verification_source === 'server_sql_verified'
                                  ? 'brand'
                                  : 'amber'
                            }
                          >
                            {PROJECT_VERIFICATION_LABELS[row.verification_source]}
                          </Badge>
                        )}
                        <Badge
                          variant={
                            row.status === 'completed'
                              ? 'success'
                              : row.status === 'needs_revision'
                                ? 'danger'
                                : row.status === 'submitted'
                                  ? 'amber'
                                  : 'brand'
                          }
                        >
                          {PROJECT_STATUS_LABELS[row.status]}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle as="h2" className="flex items-center gap-2 text-base">
                <Database className="h-5 w-5 text-emerald-600" />
                SQL Playground Məşqləri ({stats.sql_exercises_solved ?? 0} /{' '}
                {stats.total_sql_exercises ?? 12})
              </CardTitle>
              <Link
                to="/dashboard/lab?tab=sql"
                className="text-xs font-semibold text-[#4338CA] hover:underline"
              >
                SQL Playground
              </Link>
            </div>
            <CardDescription>
              Server tərəfindən izolə edilmiş SQLite mühitində təsdiqlənmiş məşqlər
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-600">
              <span>Tamamlanmış SQL məşqləri</span>
              <span className="font-semibold text-[#18181B]">
                {Math.round(
                  ((stats.sql_exercises_solved ?? 0) / Math.max(1, stats.total_sql_exercises ?? 12)) *
                    100,
                )}
                %
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all"
                style={{
                  width: `${Math.round(
                    ((stats.sql_exercises_solved ?? 0) /
                      Math.max(1, stats.total_sql_exercises ?? 12)) *
                      100,
                  )}%`,
                }}
              />
            </div>
            <p className="text-xs text-zinc-500">
              Saxlanılmış kod qaralamaları: <strong>{stats.saved_drafts_count ?? 0}</strong> (bütün
              cihazlarınızda avtomatik sinxronlaşdırılır).
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
