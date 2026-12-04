import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  FileCheck2,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  ALL_PROJECTS,
  PROJECT_DIFFICULTY_LABELS,
  PROJECT_STATUS_LABELS,
  PROJECT_VALIDATION_LABELS,
  PROJECT_VERIFICATION_LABELS,
  type ProjectStatus,
  type ProjectVerificationSource,
} from '@shared/content/projects';
import type { AdminProjectSubmissionView } from '@shared/types/domain';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Select,
  SkeletonCardGrid,
  Textarea,
  useToast,
} from '@/components/ui';
import { apiRequest, ApiError } from '@/lib/apiClient';
import { formatDateAz, isSafeUrl } from '@/lib/formatters';

const STATUS_BADGE_VARIANT: Record<
  ProjectStatus,
  'neutral' | 'brand' | 'amber' | 'danger' | 'success'
> = {
  not_started: 'neutral',
  in_progress: 'brand',
  submitted: 'amber',
  needs_revision: 'danger',
  completed: 'success',
};

const VERIFICATION_BADGE_VARIANT: Record<
  ProjectVerificationSource,
  'neutral' | 'brand' | 'amber' | 'success'
> = {
  none: 'neutral',
  client_reported: 'amber',
  server_sql_verified: 'brand',
  teacher_approved: 'success',
};

type StatusFilter = 'submitted' | 'needs_revision' | 'completed' | 'all';

export function AdminProjectReviewsPage() {
  const { showToast } = useToast();
  const [submissions, setSubmissions] = useState<AdminProjectSubmissionView[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('submitted');
  const [projectFilter, setProjectFilter] = useState<string>('all');
  const [search, setSearch] = useState('');

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [decision, setDecision] = useState<'completed' | 'needs_revision'>('completed');
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  const loadSubmissions = useCallback(
    async (signal?: AbortSignal, isManual = false) => {
      if (isManual) setRefreshing(true);
      else setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        params.set('status', statusFilter);
        if (projectFilter !== 'all') params.set('project_slug', projectFilter);
        if (search.trim()) params.set('search', search.trim());
        const list = await apiRequest<AdminProjectSubmissionView[]>(
          `/api/admin/project-submissions?${params.toString()}`,
          { signal },
        );
        setSubmissions(list);
        setSelectedId((prev) => {
          if (prev && list.some((item) => item.submission.id === prev)) return prev;
          return list[0]?.submission.id ?? null;
        });
      } catch (err) {
        if (signal?.aborted) return;
        setError(err instanceof ApiError ? err.message : 'Layihə göndərişləri yüklənmədi.');
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [statusFilter, projectFilter, search],
  );

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void loadSubmissions(controller.signal, false);
    }, 150);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [loadSubmissions]);

  const selected = useMemo(
    () => submissions.find((item) => item.submission.id === selectedId) ?? null,
    [submissions, selectedId],
  );

  useEffect(() => {
    if (!selected) {
      setFeedback('');
      setReviewError(null);
      return;
    }
    setFeedback(selected.submission.teacher_feedback ?? '');
    setDecision(selected.submission.status === 'needs_revision' ? 'needs_revision' : 'completed');
    setReviewError(null);
  }, [selected]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    const trimmedFeedback = feedback.trim();
    if (trimmedFeedback.length < 10) {
      setReviewError('Müəllim rəyi ən azı 10 simvol olmalıdır.');
      return;
    }

    setSubmitting(true);
    setReviewError(null);
    try {
      const updated = await apiRequest<AdminProjectSubmissionView>(
        `/api/admin/project-submissions/${selected.submission.id}/review`,
        {
          method: 'POST',
          body: {
            decision,
            teacher_feedback: trimmedFeedback,
          },
        },
      );

      setSubmissions((prev) => {
        const nextList = prev
          .map((item) => (item.submission.id === updated.submission.id ? updated : item))
          .filter((item) => statusFilter === 'all' || item.submission.status === statusFilter);
        if (!nextList.some((item) => item.submission.id === selected.submission.id)) {
          setSelectedId(nextList[0]?.submission.id ?? null);
        }
        return nextList;
      });

      showToast({
        title:
          decision === 'completed'
            ? 'Layihə tamamlandı kimi təsdiqləndi'
            : 'Düzəliş tələbi tələbəyə göndərildi',
        description: `${updated.student.full_name} — ${updated.project.title}`,
        variant: 'success',
      });
    } catch (err) {
      setReviewError(err instanceof ApiError ? err.message : 'Müəllim rəyi yadda saxlanmadı.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6" data-testid="admin-project-reviews-page">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">Müəllim Yoxlaması</Badge>
            <Badge variant="neutral">Server-Təsdiqli Workflow</Badge>
          </div>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#18181B] sm:text-3xl">
            Layihə Göndərişlərinin Yoxlanması
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-zinc-600">
            Tələbələrin təslim etdiyi layihələri, avtomatik test sübutlarını, kodlarını və repozitoriya
            linklərini yoxlayın, tamamlanma statusunu təsdiqləyin və ya düzəliş rəyi göndərin.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          isLoading={refreshing}
          onClick={() => void loadSubmissions(undefined, true)}
        >
          <RefreshCw className="h-4 w-4" />
          Yenilə
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-600">Status</label>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                aria-label="Layihə statusu filtri"
                data-testid="admin-project-status-filter"
              >
                <option value="submitted">Gözləyən (Göndərilib)</option>
                <option value="needs_revision">Düzəliş tələb olunur</option>
                <option value="completed">Tamamlanıb</option>
                <option value="all">Bütün göndərişlər</option>
              </Select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-600">Layihə</label>
              <Select
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
                aria-label="Layihə filtri"
              >
                <option value="all">Bütün layihələr (24)</option>
                {ALL_PROJECTS.map((proj) => (
                  <option key={proj.slug} value={proj.slug}>
                    #{proj.order} {proj.title}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-600">
                Tələbə və ya layihə axtar
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Ad, email və ya layihə..."
                  className="pl-9"
                  aria-label="Layihə göndərişi axtarışı"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {error && (
        <Alert variant="error" title="Yükləmə xətası">
          {error}
        </Alert>
      )}

      {loading ? (
        <SkeletonCardGrid count={4} />
      ) : submissions.length === 0 ? (
        <EmptyState
          icon={<FileCheck2 className="h-6 w-6" />}
          title="Seçilmiş filtr üzrə layihə göndərişi yoxdur"
          description="Tələbələr yeni layihə təslim etdikdə burada yoxlama növbəsində görünəcək."
          action={
            statusFilter !== 'all' ? (
              <Button variant="outline" size="sm" onClick={() => setStatusFilter('all')}>
                Bütün göndərişlərə bax
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Submission Queue List */}
          <div className="space-y-3 lg:col-span-5">
            {submissions.map((item) => {
              const isSelected = item.submission.id === selected?.submission.id;
              return (
                <button
                  key={item.submission.id}
                  type="button"
                  onClick={() => setSelectedId(item.submission.id)}
                  data-testid={`submission-row-${item.project.slug}`}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-[#4338CA] bg-[#EEF2FF]/60 shadow-sm'
                      : 'border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50/70'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-[#18181B]">
                        {item.project.title}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-zinc-600">
                        <User className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                        <span className="truncate">
                          {item.student.full_name} ({item.student.email})
                        </span>
                      </p>
                    </div>
                    <Badge variant={STATUS_BADGE_VARIANT[item.submission.status]}>
                      {PROJECT_STATUS_LABELS[item.submission.status]}
                    </Badge>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-zinc-500">
                    <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-medium text-zinc-700">
                      {PROJECT_DIFFICULTY_LABELS[item.project.difficulty]}
                    </span>
                    <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-medium text-zinc-700">
                      {PROJECT_VALIDATION_LABELS[item.project.validation_mode]}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 font-semibold ${
                        item.submission.verification_source === 'teacher_approved'
                          ? 'bg-emerald-50 text-emerald-800'
                          : item.submission.verification_source === 'server_sql_verified'
                            ? 'bg-indigo-50 text-indigo-800'
                            : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {PROJECT_VERIFICATION_LABELS[item.submission.verification_source]}
                    </span>
                    {item.submission.total_tests > 0 && (
                      <span className="font-mono font-semibold text-zinc-700">
                        {item.submission.passed_tests}/{item.submission.total_tests} test
                      </span>
                    )}
                    <span className="ml-auto inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatDateAz(item.submission.submitted_at ?? item.submission.updated_at)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Inspection & Review Form */}
          <div className="lg:col-span-7">
            {selected ? (
              <Card data-testid="admin-submission-detail">
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={STATUS_BADGE_VARIANT[selected.submission.status]}>
                          {PROJECT_STATUS_LABELS[selected.submission.status]}
                        </Badge>
                        <Badge variant="neutral">
                          {PROJECT_VALIDATION_LABELS[selected.project.validation_mode]}
                        </Badge>
                        <Badge
                          variant={
                            VERIFICATION_BADGE_VARIANT[selected.submission.verification_source]
                          }
                          data-testid="admin-verification-source-badge"
                        >
                          {selected.submission.verification_source === 'teacher_approved' ? (
                            <CheckCircle2 className="mr-1 h-3 w-3" />
                          ) : selected.submission.verification_source === 'server_sql_verified' ? (
                            <ShieldCheck className="mr-1 h-3 w-3" />
                          ) : (
                            <AlertTriangle className="mr-1 h-3 w-3" />
                          )}
                          {PROJECT_VERIFICATION_LABELS[selected.submission.verification_source]}
                        </Badge>
                        {selected.submission.server_verified &&
                          selected.submission.verification_source === 'teacher_approved' && (
                            <Badge variant="brand">
                              <ShieldCheck className="mr-1 h-3 w-3" />
                              Server SQL təsdiqli
                            </Badge>
                          )}
                      </div>
                      <CardTitle className="mt-2">{selected.project.title}</CardTitle>
                      <CardDescription className="mt-1">
                        Tələbə: <strong>{selected.student.full_name}</strong> ({selected.student.email}) •
                        Göndərilib:{' '}
                        {formatDateAz(
                          selected.submission.submitted_at ?? selected.submission.updated_at,
                        )}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-5">
                  {!selected.submission.server_verified &&
                    selected.submission.verification_source === 'client_reported' && (
                      <Alert
                        variant="warning"
                        title="Brauzer tərəfindən bildirilmiş nəticə (serverdə icra olunmayıb)"
                        data-testid="admin-untrusted-evidence-notice"
                      >
                        Təhlükəsizlik (zero-RCE) prinsipinə uyğun olaraq tələbənin Python kodu
                        serverdə icra edilmir. Aşağıdakı test nəticələri yalnız tələbənin
                        brauzerindən bildirilib və etibarsız mənbə sayılır — layihəni təsdiqləməzdən
                        əvvəl təslim edilmiş kodu mütləq yoxlayın.
                      </Alert>
                    )}

                  {/* Student Notes & Repository Link */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-zinc-200 bg-[#FAFAF9] p-3">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                        Repozitoriya linki
                      </p>
                      {selected.submission.repo_url && isSafeUrl(selected.submission.repo_url) ? (
                        <a
                          href={selected.submission.repo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1.5 break-all text-xs font-semibold text-[#4338CA] hover:underline"
                        >
                          {selected.submission.repo_url}
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      ) : (
                        <p className="mt-1 text-xs text-zinc-500">Əlavə edilməyib</p>
                      )}
                    </div>

                    <div className="rounded-xl border border-zinc-200 bg-[#FAFAF9] p-3">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                        {selected.submission.server_verified
                          ? 'Server SQL yoxlama nəticəsi'
                          : 'Brauzerdən bildirilmiş nəticə (təsdiqsiz)'}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#18181B]">
                        {selected.submission.total_tests > 0
                          ? `${selected.submission.passed_tests} / ${selected.submission.total_tests} test ${
                              selected.submission.server_verified
                                ? '(server SQLite WASM təsdiqli)'
                                : '(yalnız brauzer hesabatı)'
                            }`
                          : 'Manual müəllim yoxlaması (avtomatik test təyin edilməyib)'}
                      </p>
                    </div>
                  </div>

                  {selected.submission.student_notes && (
                    <div className="rounded-xl border border-zinc-200 bg-white p-3.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                        Tələbənin izah qeydi
                      </p>
                      <p className="mt-1.5 whitespace-pre-wrap text-sm text-zinc-700">
                        {selected.submission.student_notes}
                      </p>
                    </div>
                  )}

                  {/* Test Evidence Breakdown */}
                  {selected.submission.test_evidence.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                        {selected.submission.server_verified
                          ? 'Server SQLite WASM təsdiqli yoxlamalar'
                          : 'Brauzerdən bildirilmiş test nəticələri (server təsdiqsiz)'}{' '}
                        ({selected.submission.passed_tests}/{selected.submission.total_tests})
                      </p>
                      <div className="space-y-1.5">
                        {selected.submission.test_evidence.map((ev, idx) => (
                          <div
                            key={`${ev.label}-${idx}`}
                            className={`flex items-start justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                              ev.passed
                                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                                : 'border-rose-200 bg-rose-50/70 text-rose-900'
                            }`}
                          >
                            <span className="font-medium">{ev.label}</span>
                            <span className="shrink-0 font-bold">
                              {ev.passed ? 'Keçdi' : 'Keçmədi'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Submitted Code Preview (Read-Only, XSS-safe plain text) */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500">
                        <Code2 className="h-3.5 w-3.5" />
                        Təslim edilmiş kod
                      </p>
                      <span className="text-[11px] font-mono text-zinc-400">
                        {(selected.submission.submitted_code ?? selected.submission.saved_code).length}{' '}
                        simvol
                      </span>
                    </div>
                    <pre className="max-h-80 overflow-auto rounded-xl border border-zinc-800 bg-[#18181B] p-4 font-mono text-xs leading-relaxed text-zinc-100">
                      <code>
                        {selected.submission.submitted_code ??
                          selected.submission.saved_code ??
                          '# Kod təqdim edilməyib'}
                      </code>
                    </pre>
                  </div>

                  {/* Previous Reviewer Metadata */}
                  {selected.submission.reviewed_at && (
                    <div className="rounded-xl border border-indigo-100 bg-[#EEF2FF]/60 p-3 text-xs text-indigo-950">
                      <p className="font-semibold">
                        Son yoxlama: {formatDateAz(selected.submission.reviewed_at)}
                        {selected.reviewer_name ? ` • ${selected.reviewer_name}` : ''}
                      </p>
                    </div>
                  )}

                  {/* Teacher Review Decision Form */}
                  <form
                    onSubmit={handleSubmitReview}
                    className="space-y-4 rounded-2xl border border-zinc-200 bg-[#FAFAF9] p-4"
                    data-testid="admin-project-review-form"
                  >
                    <p className="text-sm font-bold text-[#18181B]">Müəllim Yoxlama Qərarı</p>

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setDecision('completed')}
                        data-testid="review-decision-completed"
                        className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                          decision === 'completed'
                            ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:border-emerald-300'
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Tamamlandı kimi təsdiqlə
                      </button>

                      <button
                        type="button"
                        onClick={() => setDecision('needs_revision')}
                        data-testid="review-decision-needs-revision"
                        className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                          decision === 'needs_revision'
                            ? 'border-amber-600 bg-amber-600 text-white shadow-sm'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:border-amber-300'
                        }`}
                      >
                        <AlertTriangle className="h-4 w-4" />
                        Düzəliş tələb et
                      </button>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-zinc-700">
                        Müəllim rəyi (tələbəyə göstəriləcək) *
                      </label>
                      <Textarea
                        rows={4}
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder={
                          decision === 'completed'
                            ? 'Məsələn: Struktur, SQL cədvəl əlaqələri və sorğular çox aydın yazılıb. Layihə uğurla təsdiqləndi!'
                            : 'Məsələn: Zəhmət olmasa JOIN sorğusunda WHERE şərtini düzəldib yenidən təslim edin...'
                        }
                        data-testid="admin-teacher-feedback-input"
                      />
                    </div>

                    {reviewError && <Alert variant="error">{reviewError}</Alert>}

                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <Button
                        type="submit"
                        isLoading={submitting}
                        data-testid="admin-submit-review-btn"
                      >
                        <Send className="h-4 w-4" />
                        {decision === 'completed'
                          ? 'Təsdiqlə və Rəyi Göndər'
                          : 'Düzəliş Tələbini Göndər'}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-8 text-center text-sm text-zinc-500">
                  Yoxlamaq üçün soldakı siyahıdan bir göndəriş seçin.
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
