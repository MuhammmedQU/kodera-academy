import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  CopyCheck,
  GraduationCap,
  MessageSquarePlus,
  RotateCcw,
  Search,
  XCircle,
} from 'lucide-react';
import type { AdminApplicationView } from '@shared/types/domain';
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
  EmptyState,
  Input,
  Modal,
  Pagination,
  Select,
  SkeletonListRows,
  Textarea,
  useToast,
} from '@/components/ui';
import { apiRequest, ApiError } from '@/lib/apiClient';
import {
  formatAccountStatusAz,
  formatApplicationStatusAz,
  formatDateAz,
} from '@/lib/formatters';

export function AdminApplicationsPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<AdminApplicationView[]>([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [initialLoading, setInitialLoading] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [selected, setSelected] = useState<AdminApplicationView | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);
  const [confirmDecision, setConfirmDecision] = useState<'approved' | 'rejected' | null>(null);
  const [noteText, setNoteText] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 250);
    return () => clearTimeout(t);
  }, [search]);

  const loadApplications = useCallback(
    async (signal?: AbortSignal) => {
      setIsFetching(true);
      setError(null);
      try {
        const qs = new URLSearchParams();
        if (statusFilter !== 'all') qs.set('status', statusFilter);
        if (debouncedSearch.trim()) qs.set('search', debouncedSearch.trim());
        if (fromDate) qs.set('from', fromDate);
        if (toDate) qs.set('to', toDate);
        const data = await apiRequest<AdminApplicationView[]>(
          `/api/admin/applications${qs.toString() ? `?${qs.toString()}` : ''}`,
          { signal },
        );
        setItems(data);
      } catch (err) {
        if (signal?.aborted) return;
        setError(err instanceof ApiError ? err.message : 'Müraciətlər yüklənmədi.');
      } finally {
        if (!signal?.aborted) {
          setInitialLoading(false);
          setIsFetching(false);
        }
      }
    },
    [statusFilter, debouncedSearch, fromDate, toDate],
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadApplications(controller.signal);
    return () => controller.abort();
  }, [loadApplications]);

  const executeReview = async (decision: 'approved' | 'rejected') => {
    if (!selected) return;
    setBusy(true);
    setModalError(null);
    try {
      const reviewed = await apiRequest<AdminApplicationView>(
        `/api/admin/applications/${selected.application.id}/review`,
        {
          method: 'POST',
          body: {
            decision,
            rejection_reason: decision === 'rejected' ? rejectReason.trim() || null : null,
            internal_note: noteText.trim() || undefined,
          },
        },
      );
      const deliveryNote = reviewed.notification_delivery?.email_note
        ? ` ${reviewed.notification_delivery.email_note}`
        : '';
      const msg =
        decision === 'approved'
          ? `Müraciət təsdiqləndi (APPROVED). Tələbəyə kurs vermək üçün "Kurs təyinatları" bölməsindən kurs seçin.${deliveryNote}`
          : `Müraciət rədd edildi (REJECTED) və audit jurnalına yazıldı.${deliveryNote}`;
      setFeedback(msg);
      showToast({
        title:
          decision === 'approved'
            ? 'Müraciət təsdiqləndi (APPROVED)'
            : 'Müraciət rədd edildi (REJECTED)',
        description: `${selected.profile.full_name} (${selected.application.reference_code})`,
        variant: decision === 'approved' ? 'success' : 'info',
      });
      setSelected(null);
      setConfirmDecision(null);
      setNoteText('');
      setRejectReason('');
      await loadApplications();
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Əməliyyat uğursuz oldu.';
      setModalError(msg);
      showToast({ title: 'Xəta baş verdi', description: msg, variant: 'error' });
    } finally {
      setBusy(false);
    }
  };

  const handleAddNoteOnly = async () => {
    if (!selected || !noteText.trim()) return;
    setBusy(true);
    setModalError(null);
    try {
      const created = await apiRequest<AdminApplicationView['notes'][number]>(
        `/api/admin/applications/${selected.application.id}/notes`,
        {
          method: 'POST',
          body: { note: noteText.trim() },
        },
      );
      setSelected({
        ...selected,
        notes: [created, ...selected.notes],
      });
      setNoteText('');
      showToast({
        title: 'Daxili qeyd əlavə edildi',
        description: 'Qeyd yalnız administratorlar üçün görünür.',
        variant: 'success',
      });
      await loadApplications();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Qeyd əlavə olunmadı.');
    } finally {
      setBusy(false);
    }
  };

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedItems = items.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#18181B]">
            Qeydiyyat Müraciətləri
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Müraciətləri yoxlayın, daxili qeydlər əlavə edin və təsdiq/rədd qərarı verin. Təsdiq
            etmək avtomatik kurs girişi vermir — kurslar ayrıca təyin olunur.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
          <Badge variant="amber">
            Gözləyən: {items.filter((i) => i.application.status === 'pending').length}
          </Badge>
          <Badge variant="neutral">Cəmi: {items.length}</Badge>
        </div>
      </div>

      {feedback && <Alert variant="success">{feedback}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}

      <Card>
        <CardContent className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2">
            <Input
              placeholder="Ad, email və ya referans kodu (KDR-...) üzrə axtar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Müraciət axtarışı"
            />
          </div>
          <Select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Status filtri"
          >
            <option value="all">Bütün statuslar</option>
            <option value="pending">Gözləmədə (PENDING)</option>
            <option value="approved">Təsdiqlənmiş (APPROVED)</option>
            <option value="rejected">Rədd edilmiş (REJECTED)</option>
          </Select>
          <Input
            type="date"
            value={fromDate}
            onChange={(e) => {
              setFromDate(e.target.value);
              setPage(1);
            }}
            aria-label="Başlanğıc tarixi"
          />
          <div className="flex items-center gap-2">
            <Input
              type="date"
              value={toDate}
              onChange={(e) => {
                setToDate(e.target.value);
                setPage(1);
              }}
              aria-label="Son tarix"
            />
            {(fromDate || toDate || statusFilter !== 'all' || search) && (
              <Button
                variant="ghost"
                size="sm"
                title="Filtrləri sıfırla"
                onClick={() => {
                  setSearch('');
                  setStatusFilter('all');
                  setFromDate('');
                  setToDate('');
                  setPage(1);
                }}
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {isFetching && !initialLoading && (
        <p className="text-xs text-zinc-500">Siyahı yenilənir...</p>
      )}

      {initialLoading ? (
        <SkeletonListRows rows={5} />
      ) : items.length === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" />}
          title="Müraciət tapılmadı"
          description="Seçilmiş filtrə uyğun qeydiyyat müraciəti yoxdur."
        />
      ) : (
        <div className="space-y-3">
          {paginatedItems.map((item) => (
            <Card key={item.application.id}>
              <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-base font-bold text-[#18181B]">
                      {item.profile.full_name}
                    </h2>
                    <Badge
                      variant={
                        item.application.status === 'approved'
                          ? 'success'
                          : item.application.status === 'rejected'
                            ? 'danger'
                            : 'amber'
                      }
                    >
                      {item.application.status.toUpperCase()} —{' '}
                      {formatApplicationStatusAz(item.application.status)}
                    </Badge>
                    <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-700">
                      {item.application.reference_code}
                    </span>
                    {(item.prior_applications_count ?? 0) > 0 && (
                      <Badge variant="brand">
                        <CopyCheck className="h-3 w-3" />
                        Təkrar müraciət (+{item.prior_applications_count})
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-zinc-600">
                    {item.profile.email}
                    {item.profile.phone ? ` • ${item.profile.phone}` : ''}
                  </p>
                  {item.profile.learning_goals && (
                    <p className="text-xs text-zinc-500">
                      Məqsəd: {item.profile.learning_goals}
                    </p>
                  )}
                  <p className="text-xs text-zinc-400">
                    Müraciət tarixi: {formatDateAz(item.application.submitted_at)} • Hesab:{' '}
                    {formatAccountStatusAz(item.profile.account_status)} • Daxili qeyd:{' '}
                    {item.notes.length}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {item.application.status === 'approved' && (
                    <ButtonLink to="/admin/enrollments" variant="ghost" size="sm">
                      <GraduationCap className="h-4 w-4" />
                      Kurs təyin et
                    </ButtonLink>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelected(item);
                      setModalError(null);
                      setConfirmDecision(null);
                      setNoteText('');
                      setRejectReason(item.application.rejection_reason ?? '');
                    }}
                  >
                    Nəzərdən keçir
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          <Pagination
            currentPage={safePage}
            totalItems={items.length}
            pageSize={pageSize}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setPage(1);
            }}
          />
        </div>
      )}

      <Modal
        open={Boolean(selected)}
        onClose={() => {
          setSelected(null);
          setConfirmDecision(null);
          setModalError(null);
        }}
        title={selected ? `${selected.profile.full_name} — Müraciət` : ''}
        description={
          selected
            ? `${selected.profile.email} • Referans: ${selected.application.reference_code}`
            : ''
        }
      >
        {selected && (
          <div className="space-y-5">
            {modalError && <Alert variant="error">{modalError}</Alert>}

            <div className="grid gap-2 rounded-xl border border-zinc-200/80 bg-[#FAFAF9] p-4 text-sm sm:grid-cols-2">
              <p>
                <strong>Telefon:</strong> {selected.profile.phone || 'Qeyd edilməyib'}
              </p>
              <p>
                <strong>Hesab statusu:</strong>{' '}
                {formatAccountStatusAz(selected.profile.account_status)}
              </p>
              <p>
                <strong>Müraciət tarixi:</strong> {formatDateAz(selected.application.submitted_at)}
              </p>
              <p>
                <strong>Müraciət statusu:</strong>{' '}
                {formatApplicationStatusAz(selected.application.status)}
              </p>
              <p className="sm:col-span-2">
                <strong>Öyrənmə məqsədi:</strong>{' '}
                {selected.profile.learning_goals || 'Qeyd edilməyib'}
              </p>
              {selected.application.reviewed_at && (
                <p className="sm:col-span-2 text-xs text-zinc-500">
                  Son yoxlama tarixi: {formatDateAz(selected.application.reviewed_at)}
                </p>
              )}
            </div>

            {(selected.prior_applications_count ?? 0) > 0 && (
              <Alert variant="info" title="Bu istifadəçinin əvvəlki müraciəti mövcuddur">
                Sistemdə eyni istifadəçi üçün cəmi {(selected.prior_applications_count ?? 0) + 1}{' '}
                müraciət qeydi aşkarlandı (məlumat bazası eyni vaxtda yalnız 1 aktiv müraciətə icazə
                verir).
              </Alert>
            )}

            {selected.all_applications && selected.all_applications.length > 0 && (
              <div className="rounded-xl border border-zinc-200 bg-white p-3.5">
                <p className="mb-2 text-xs font-bold tracking-wider text-zinc-500 uppercase">
                  Müraciət Tarixçəsi ({selected.all_applications.length})
                </p>
                <div className="divide-y divide-zinc-100 text-xs">
                  {selected.all_applications.map((histApp) => (
                    <div
                      key={histApp.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-2"
                    >
                      <div>
                        <span className="font-mono font-bold text-[#18181B]">
                          {histApp.reference_code}
                        </span>
                        <span className="ml-2 text-zinc-500">
                          Göndərilib: {formatDateAz(histApp.submitted_at)}
                        </span>
                        {histApp.reviewed_at && (
                          <span className="ml-2 text-zinc-400">
                            • Yoxlanılıb: {formatDateAz(histApp.reviewed_at)}
                          </span>
                        )}
                        {histApp.rejection_reason && (
                          <p className="mt-0.5 text-rose-600">
                            Rədd səbəbi: {histApp.rejection_reason}
                          </p>
                        )}
                      </div>
                      <Badge
                        variant={
                          histApp.status === 'approved'
                            ? 'success'
                            : histApp.status === 'rejected'
                              ? 'danger'
                              : 'amber'
                        }
                      >
                        {histApp.status.toUpperCase()}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Textarea
                label="Daxili admin qeydi (yalnız adminlər görür)"
                placeholder="WhatsApp əlaqəsi və ya müsahibə haqqında daxili qeyd..."
                rows={2}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              />
              <Button
                variant="outline"
                size="sm"
                onClick={handleAddNoteOnly}
                disabled={!noteText.trim() || busy}
              >
                <MessageSquarePlus className="h-4 w-4" />
                Yalnız daxili qeyd əlavə et
              </Button>
            </div>

            {selected.notes.length > 0 && (
              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm">Mövcud daxili qeydlər</CardTitle>
                  <CardDescription className="text-xs">
                    Bu qeydlər tələbələrə heç vaxt göstərilmir.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 pt-0">
                  {selected.notes.map((n) => (
                    <div key={n.id} className="rounded-lg bg-zinc-50 p-2.5 text-xs">
                      <p className="text-zinc-800">{n.note}</p>
                      <p className="mt-1 text-zinc-400">
                        {n.author_name ? `${n.author_name} • ` : ''}
                        {formatDateAz(n.created_at)}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            <Input
              label="Rədd səbəbi (yalnız rədd edildikdə tələbəyə göstərilə bilər)"
              placeholder="İstəyə bağlı nəzakətli izah..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
            />

            {confirmDecision && (
              <Alert
                variant={confirmDecision === 'rejected' ? 'warning' : 'info'}
                title={
                  selected.application.status !== 'pending'
                    ? 'Qərar dəyişikliyini təsdiqləyin'
                    : 'Qərarı təsdiqləyin'
                }
              >
                <p className="mb-3 text-xs leading-relaxed">
                  <strong>{selected.profile.full_name}</strong> müraciətini{' '}
                  <strong>
                    {confirmDecision === 'approved'
                      ? 'Təsdiqləndi (hesab aktivləşəcək)'
                      : 'Rədd edildi'}
                  </strong>{' '}
                  olaraq qeyd etmək istədiyinizə əminsiniz? Qərar Supabase verilənlər bazasında və
                  audit jurnalında saxlanılacaq.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={confirmDecision === 'rejected' ? 'danger' : 'primary'}
                    size="sm"
                    isLoading={busy}
                    onClick={() => void executeReview(confirmDecision)}
                  >
                    Bəli, təsdiq edirəm
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setConfirmDecision(null)}>
                    Ləğv et
                  </Button>
                </div>
              </Alert>
            )}

            {!confirmDecision && selected.application.status === 'pending' && (
              <div className="flex flex-wrap justify-end gap-3 border-t border-zinc-100 pt-4">
                <Button
                  variant="danger"
                  isLoading={busy}
                  disabled={
                    selected.profile.account_status === 'suspended' ||
                    selected.profile.account_status === 'archived'
                  }
                  onClick={() => setConfirmDecision('rejected')}
                >
                  <XCircle className="h-4 w-4" />
                  Rədd et
                </Button>
                <Button
                  variant="primary"
                  isLoading={busy}
                  disabled={
                    selected.profile.account_status === 'suspended' ||
                    selected.profile.account_status === 'archived'
                  }
                  onClick={() => setConfirmDecision('approved')}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Müraciəti təsdiqlə
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
