import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { StudentCourseWithProgress } from '@shared/types/domain';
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
import { apiRequest, ApiError } from '@/lib/apiClient';
import { formatDifficultyAz, formatDurationAz } from '@/lib/formatters';

export function StudentCoursesPage() {
  const [courses, setCourses] = useState<StudentCourseWithProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    apiRequest<StudentCourseWithProgress[]>('/api/student/courses', { signal: controller.signal })
      .then(setCourses)
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err instanceof ApiError ? err.message : 'Kurslar yüklənmədi.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  if (loading) return <Spinner label="Təyin olunmuş kurslarınız yüklənir..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-[#18181B]">Mənim Kurslarım</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Yalnız administrator tərəfindən hesabınıza təyin edilmiş kurslar burada göstərilir.
        </p>
      </div>

      {error && <Alert variant="error">{error}</Alert>}

      {courses.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="Təyin olunmuş kurs yoxdur"
          description="Administrator sizə kurs təyin etdikdən dərhal sonra bu siyahıda görünəcək."
          action={
            <ButtonLink to="/courses" variant="outline">
              Kurs kataloquna bax
            </ButtonLink>
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {courses.map((item) => (
            <Card key={item.enrollment.id}>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="brand">{item.course.programming_language.toUpperCase()}</Badge>
                  <Badge variant="neutral">{formatDifficultyAz(item.course.difficulty)}</Badge>
                </div>
                <CardTitle as="h2" className="mt-2">
                  {item.course.title}
                </CardTitle>
                <CardDescription>
                  {item.course.subtitle || item.course.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-xs text-zinc-600">
                  <span>
                    {item.completed_lessons} / {item.total_lessons} dərs tamamlanıb (
                    {item.progress_percent}%)
                  </span>
                  <span>{formatDurationAz(item.course.estimated_duration_minutes)}</span>
                </div>
                {item.last_visited_lesson_title && (
                  <p className="truncate text-xs text-zinc-500">
                    Son ziyarət edilən dərs: <strong className="text-zinc-700">{item.last_visited_lesson_title}</strong>
                  </p>
                )}
                <div
                  role="progressbar"
                  aria-valuenow={item.progress_percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${item.course.title} irəliləyişi`}
                  className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-100"
                >
                  <div
                    className="h-full rounded-full bg-[#4338CA]"
                    style={{ width: `${item.progress_percent}%` }}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <ButtonLink
                    to={`/dashboard/courses/${item.course.slug}`}
                    variant={item.next_lesson_slug ? 'outline' : 'primary'}
                    className="flex-1"
                  >
                    Kursu aç
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                  {item.next_lesson_slug && (
                    <ButtonLink
                      to={`/dashboard/courses/${item.course.slug}/lessons/${item.next_lesson_slug}`}
                      variant="primary"
                      className="flex-1"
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
      )}
    </div>
  );
}
