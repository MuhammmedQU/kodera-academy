import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookCheck,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Database,
  FileCheck2,
  FileClock,
  FileEdit,
  GraduationCap,
  Layers,
  RefreshCw,
  ShieldAlert,
  UserCheck,
  UserPlus,
  Users,
  XCircle,
} from 'lucide-react';
import type { AdminDashboardStats } from '@shared/types/domain';
import {
  Alert,
  Badge,
  Button,
  ButtonLink,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  SkeletonCardGrid,
  useToast,
} from '@/components/ui';
import { apiRequest, ApiError } from '@/lib/apiClient';
import {
  formatAccountStatusAz,
  formatApplicationStatusAz,
  formatAuditActionAz,
  formatDateAz,
} from '@/lib/formatters';

function ProportionalBar({
  segments,
}: {
  segments: Array<{ label: string; value: number; color: string }>;
}) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  return (
    <div className="space-y-3">
      <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-zinc-100">
        {total === 0 ? (
          <div className="h-full w-full bg-zinc-200/70" />
        ) : (
          segments.map((seg) => {
            if (seg.value <= 0) return null;
            const pct = (seg.value / total) * 100;
            return (
              <div
                key={seg.label}
                title={`${seg.label}: ${seg.value}`}
                className={`${seg.color} h-full transition-all`}
                style={{ width: `${pct}%` }}
              />
            );
          })
        )}
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {segments.map((seg) => {
          const pct = total > 0 ? Math.round((seg.value / total) * 100) : 0;
          return (
            <div
              key={seg.label}
              className="flex items-center justify-between rounded-xl border border-zinc-100 bg-[#FAFAF9] px-3 py-2 text-xs"
            >
              <span className="flex items-center gap-2 font-medium text-zinc-700">
                <span className={`h-2.5 w-2.5 rounded-full ${seg.color}`} />
                {seg.label}
              </span>
              <span className="font-mono font-bold text-[#18181B]">
                {seg.value} <span className="text-zinc-400">({pct}%)</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AdminOverviewPage() {
  const { showToast } = useToast();
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadStats = useCallback(
    async (signal?: AbortSignal, isManualRefresh = false) => {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);
      try {
        const data = await apiRequest<AdminDashboardStats>('/api/admin/stats', { signal });
        setStats(data);
        if (isManualRefresh) {
          showToast({
            title: 'Statistikalar yeniləndi',
            description: 'Canlı göstəricilər verilənlər bazasından yenidən oxundu.',
            variant: 'success',
          });
        }
      } catch (err) {
        if (signal?.aborted) return;
        setError(err instanceof ApiError ? err.message : 'Statistika yüklənmədi.');
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [showToast],
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadStats(controller.signal, false);
    return () => controller.abort();
  }, [loadStats]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-extrabold text-[#18181B] sm:text-3xl">
            Admin İdarəetmə Paneli
          </h1>
          <p className="text-sm text-zinc-500">
            Admin statistikaları verilənlər bazasından yüklənir...
          </p>
        </div>
        <SkeletonCardGrid count={12} />
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="space-y-4">
        <Alert variant="error" title="Statistika yüklənmədi">
          {error || 'Verilənlər bazası statistikası oxuna bilmədi.'}
        </Alert>
        <Button variant="outline" size="sm" onClick={() => void loadStats(undefined, true)}>
          <RefreshCw className="h-4 w-4" />
          Yenidən cəhd et
        </Button>
      </div>
    );
  }

  const draftCourses =
    stats.draft_courses ?? Math.max(0, stats.total_courses - stats.published_courses);
  const draftLessons = Math.max(0, stats.total_lessons - stats.published_lessons);
  const completedEnrollments = stats.completed_enrollments ?? 0;
  const revokedEnrollments = stats.revoked_enrollments ?? 0;
  const recentStudents = stats.recent_students ?? [];
  const recentApplications = stats.recent_applications ?? [];

  const statCards = [
    {
      id: 'total_registered_users',
      label: 'Ümumi tələbələr',
      value: stats.total_registered_users,
      subtitle: 'Qeydiyyatdan keçmiş bütün tələbə hesabları',
      icon: Users,
      tone: 'text-[#18181B] bg-zinc-100',
      link: '/admin/students',
    },
    {
      id: 'active_students',
      label: 'Aktiv tələbələr',
      value: stats.active_students,
      subtitle: 'Giriş icazəsi açıq olan təsdiqli tələbələr',
      icon: UserCheck,
      tone: 'text-[#4338CA] bg-[#EEF2FF]',
      link: '/admin/students',
    },
    {
      id: 'pending_applications',
      label: 'Gözləyən müraciətlər',
      value: stats.pending_applications,
      subtitle: 'Təsdiq gözləyən yeni müraciətlər',
      icon: ClipboardList,
      tone: 'text-[#D97706] bg-[#FEF3C7]',
      link: '/admin/applications',
    },
    {
      id: 'pending_project_reviews',
      label: 'Gözləyən layihə yoxlamaları',
      value: stats.pending_project_reviews ?? 0,
      subtitle: 'Müəllim rəyi gözləyən tələbə layihələri',
      icon: FileCheck2,
      tone: 'text-[#4338CA] bg-[#EEF2FF]',
      link: '/admin/project-reviews',
    },
    {
      id: 'approved_applications',
      label: 'Təsdiqlənmiş müraciətlər',
      value: stats.approved_applications,
      subtitle: 'Qəbul edilmiş müraciətlər',
      icon: CheckCircle2,
      tone: 'text-emerald-700 bg-emerald-50',
      link: '/admin/applications',
    },
    {
      id: 'rejected_applications',
      label: 'Rədd edilmiş müraciətlər',
      value: stats.rejected_applications,
      subtitle: 'İmtina edilmiş müraciətlər',
      icon: XCircle,
      tone: 'text-rose-700 bg-rose-50',
      link: '/admin/applications',
    },
    {
      id: 'suspended_accounts',
      label: 'Dondurulmuş hesablar',
      value: stats.suspended_accounts ?? stats.suspended_students,
      subtitle: 'Müvəqqəti məhdudlaşdırılmış hesablar',
      icon: ShieldAlert,
      tone: 'text-red-700 bg-red-50',
      link: '/admin/students',
    },
    {
      id: 'published_courses',
      label: 'Dərc olunmuş kurslar',
      value: stats.published_courses,
      subtitle: `Ümumi kurs: ${stats.total_courses} • Qaralama: ${draftCourses}`,
      icon: BookOpen,
      tone: 'text-[#4338CA] bg-[#EEF2FF]',
      link: '/admin/courses',
    },
    {
      id: 'draft_courses',
      label: 'Qaralama kurslar',
      value: draftCourses,
      subtitle: 'Hazırlanma mərhələsində olan kurslar',
      icon: FileEdit,
      tone: 'text-amber-700 bg-amber-50',
      link: '/admin/courses',
    },
    {
      id: 'total_modules',
      label: 'Ümumi modullar',
      value: stats.total_modules,
      subtitle: 'Kurslar üzrə aktiv tədris modulları',
      icon: Layers,
      tone: 'text-indigo-700 bg-indigo-50',
      link: '/admin/courses',
    },
    {
      id: 'published_lessons',
      label: 'Dərc olunmuş dərslər',
      value: stats.published_lessons,
      subtitle: `Ümumi dərs: ${stats.total_lessons} • Qaralama: ${draftLessons}`,
      icon: BookOpen,
      tone: 'text-sky-700 bg-sky-50',
      link: '/admin/courses',
    },
    {
      id: 'active_enrollments',
      label: 'Aktiv kurs təyinatları',
      value: stats.active_enrollments,
      subtitle: `Bitirilmiş təyinat: ${completedEnrollments}`,
      icon: GraduationCap,
      tone: 'text-emerald-700 bg-emerald-50',
      link: '/admin/enrollments',
    },
    {
      id: 'completed_lessons',
      label: 'Tamamlanmış dərslər',
      value: stats.completed_lessons,
      subtitle: 'Tələbələr tərəfindən bitirilmiş dərslər',
      icon: BookCheck,
      tone: 'text-teal-700 bg-teal-50',
      link: '/admin/students',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#18181B] sm:text-3xl">
            Admin İdarəetmə Paneli
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Bütün göstəricilər və qrafiklər birbaşa verilənlər bazasından real vaxtda hesablanır
            (təkrar sayma və ya nümunə rəqəmlər yoxdur).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            isLoading={refreshing}
            onClick={() => void loadStats(undefined, true)}
          >
            <RefreshCw className="h-4 w-4" />
            Yenilə
          </Button>
          <ButtonLink to="/admin/applications" variant="primary" size="sm">
            Müraciətlərə bax
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink to="/admin/courses" variant="outline" size="sm">
            Kurslar və CMS
          </ButtonLink>
        </div>
      </div>

      {stats.service_role_write_ready === false && (
        <Alert
          variant="warning"
          title="Verilənlər bazasında yazma icazəsi yenilənməlidir (Migration 0009)"
        >
          <div className="space-y-1.5 text-xs leading-relaxed">
            <p className="flex items-center gap-1.5 font-medium">
              <Database className="h-4 w-4 shrink-0" />
              Oxuma və statistika sorğuları RLS üzərindən tam işləyir, lakin CMS yazma əməliyyatları
              üçün <code>service_role</code> cədvəl icazəsi bərpa edilməlidir.
            </p>
            <p>
              Supabase Dashboard → SQL Editor bölməsində ardıcıllıqla{' '}
              <code>supabase/migrations/20261126000009_repair_service_role_grants_and_stats.sql</code>{' '}
              və{' '}
              <code>supabase/migrations/20261127000010_approval_oauth_rls_and_notifications.sql</code>{' '}
              fayllarını icra edin.
            </p>
          </div>
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {statCards.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              to={item.link}
              className="group block"
              data-testid={`stat-card-${item.id}`}
            >
              <Card className="h-full transition-all group-hover:border-[#4338CA]/40 group-hover:shadow-sm">
                <CardContent className="flex items-start justify-between gap-3 p-5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-zinc-500 uppercase">{item.label}</p>
                    <p
                      data-testid={`stat-value-${item.id}`}
                      className="mt-1 font-display text-2xl font-extrabold text-[#18181B]"
                    >
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{item.subtitle}</p>
                  </div>
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.tone}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Real Database Analytics Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle as="h2" className="flex items-center gap-2 text-base">
              <BarChart3 className="h-5 w-5 text-[#4338CA]" />
              Müraciət Qəbulu Bölgüsü
            </CardTitle>
            <CardDescription>
              Qeydiyyat müraciətlərinin təsdiq, gözləmə və imtina nisbəti.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProportionalBar
              segments={[
                {
                  label: 'Gözləyən',
                  value: stats.pending_applications,
                  color: 'bg-[#F59E0B]',
                },
                {
                  label: 'Təsdiqlənmiş',
                  value: stats.approved_applications,
                  color: 'bg-emerald-500',
                },
                {
                  label: 'Rədd edilmiş',
                  value: stats.rejected_applications,
                  color: 'bg-rose-500',
                },
              ]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle as="h2" className="flex items-center gap-2 text-base">
              <GraduationCap className="h-5 w-5 text-[#4338CA]" />
              Kurs Təyinatları və Kontent Hazırlığı
            </CardTitle>
            <CardDescription>
              Tələbə təyinatlarının vəziyyəti və dərc olunmuş dərslərin payı.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ProportionalBar
              segments={[
                { label: 'Aktiv təyinat', value: stats.active_enrollments, color: 'bg-[#4338CA]' },
                { label: 'Bitirilmiş', value: completedEnrollments, color: 'bg-emerald-500' },
                { label: 'Ləğv edilmiş', value: revokedEnrollments, color: 'bg-zinc-400' },
              ]}
            />
            <div className="flex items-center justify-between rounded-xl border border-zinc-100 bg-[#FAFAF9] px-3.5 py-2.5 text-xs">
              <span className="font-medium text-zinc-600">Dərc olunmuş dərs nisbəti</span>
              <span className="font-mono font-bold text-[#18181B]">
                {stats.published_lessons} / {stats.total_lessons} dərs (
                {stats.total_lessons > 0
                  ? Math.round((stats.published_lessons / stats.total_lessons) * 100)
                  : 0}
                %)
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Students & Recent Applications */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle as="h2" className="flex items-center gap-2 text-base">
                <UserPlus className="h-5 w-5 text-[#4338CA]" />
                Son Qeydiyyatlar
              </CardTitle>
              <CardDescription>Ən son yaradılmış tələbə profilləri.</CardDescription>
            </div>
            <ButtonLink to="/admin/students" variant="ghost" size="sm">
              Bütün tələbələr
            </ButtonLink>
          </CardHeader>
          <CardContent>
            {recentStudents.length === 0 ? (
              <p className="py-6 text-center text-sm text-zinc-500">
                Hələ qeydiyyatdan keçmiş tələbə yoxdur.
              </p>
            ) : (
              <div className="divide-y divide-zinc-100">
                {recentStudents.map((st) => (
                  <div
                    key={st.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-[#18181B]">{st.full_name}</p>
                      <p className="truncate text-xs text-zinc-500">{st.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          st.account_status === 'active'
                            ? 'success'
                            : st.account_status === 'suspended' || st.account_status === 'rejected'
                              ? 'danger'
                              : 'amber'
                        }
                      >
                        {formatAccountStatusAz(st.account_status)}
                      </Badge>
                      <span className="text-xs text-zinc-400">{formatDateAz(st.created_at)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle as="h2" className="flex items-center gap-2 text-base">
                <ClipboardList className="h-5 w-5 text-[#F59E0B]" />
                Son Qeydiyyat Müraciətləri
              </CardTitle>
              <CardDescription>Nəzərdən keçirilməli və ya son cavablandırılmış müraciətlər.</CardDescription>
            </div>
            <ButtonLink to="/admin/applications" variant="ghost" size="sm">
              Bütün müraciətlər
            </ButtonLink>
          </CardHeader>
          <CardContent>
            {recentApplications.length === 0 ? (
              <p className="py-6 text-center text-sm text-zinc-500">
                Hələ müraciət qeydə alınmayıb.
              </p>
            ) : (
              <div className="divide-y divide-zinc-100">
                {recentApplications.map((app) => (
                  <div
                    key={app.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-semibold text-[#18181B]">{app.full_name}</p>
                        <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-zinc-600">
                          {app.reference_code}
                        </span>
                      </div>
                      <p className="truncate text-xs text-zinc-500">{app.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          app.status === 'approved'
                            ? 'success'
                            : app.status === 'rejected'
                              ? 'danger'
                              : 'amber'
                        }
                      >
                        {formatApplicationStatusAz(app.status)}
                      </Badge>
                      <span className="text-xs text-zinc-400">{formatDateAz(app.submitted_at)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Audit Events */}
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle as="h2" className="flex items-center gap-2">
              <FileClock className="h-5 w-5 text-[#4338CA]" />
              Son İnzibati Fəaliyyətlər
            </CardTitle>
            <CardDescription>
              Kritik admin əməliyyatları dəyişdirilməz audit jurnalında saxlanılır.
            </CardDescription>
          </div>
          <ButtonLink to="/admin/audit-logs" variant="ghost" size="sm">
            Hamısına bax
          </ButtonLink>
        </CardHeader>
        <CardContent>
          {stats.recent_audit_logs.length === 0 ? (
            <p className="py-6 text-center text-sm text-zinc-500">
              Hələ inzibati əməliyyat qeydi yoxdur.
            </p>
          ) : (
            <div className="divide-y divide-zinc-100">
              {stats.recent_audit_logs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-[#18181B]">
                      {formatAuditActionAz(log.action)}
                    </span>
                    <Badge variant="brand" className="font-mono text-[11px]">
                      {log.action}
                    </Badge>
                    {log.actor_email && (
                      <span className="text-xs text-zinc-500">({log.actor_email})</span>
                    )}
                  </div>
                  <span className="text-xs text-zinc-500">{formatDateAz(log.created_at)}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
