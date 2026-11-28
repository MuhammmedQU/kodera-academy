import { useCallback, useEffect, useMemo, useState } from 'react';
import { GraduationCap, PlusCircle, RotateCcw, Trash2 } from 'lucide-react';
import type { AdminStudentView, Course, Enrollment } from '@shared/types/domain';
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
  Modal,
  Pagination,
  Select,
  SkeletonListRows,
  useToast,
} from '@/components/ui';
import { apiRequest, ApiError } from '@/lib/apiClient';
import { formatDateAz, formatEnrollmentStatusAz } from '@/lib/formatters';

export function AdminEnrollmentsPage() {
  const { showToast } = useToast();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [students, setStudents] = useState<AdminStudentView[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [studentQuery, setStudentQuery] = useState('');
  const [courseQuery, setCourseQuery] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [selectedCourseIds, setSelectedCourseIds] = useState<string[]>([]);

  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [revokeTarget, setRevokeTarget] = useState<Enrollment | null>(null);
  const [revokeReason, setRevokeReason] = useState('');
  const [modalError, setModalError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [enrList, stList, crsList] = await Promise.all([
        apiRequest<Enrollment[]>('/api/admin/enrollments'),
        apiRequest<AdminStudentView[]>('/api/admin/students?status=active'),
        apiRequest<Course[]>('/api/admin/courses'),
      ]);
      setEnrollments(enrList);
      setStudents(stList);
      setCourses(crsList);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Təyinatlar yüklənmədi.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const activeAssignedCourseIdsForSelectedStudent = useMemo(() => {
    if (!selectedStudentId) return new Set<string>();
    return new Set(
      enrollments
        .filter((e) => e.student_id === selectedStudentId && e.status === 'active')
        .map((e) => e.course_id),
    );
  }, [enrollments, selectedStudentId]);

  const selectableStudents = useMemo(() => {
    const q = studentQuery.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.profile.full_name.toLowerCase().includes(q) || s.profile.email.toLowerCase().includes(q),
    );
  }, [students, studentQuery]);

  const selectableCourses = useMemo(() => {
    const q = courseQuery.trim().toLowerCase();
    return courses
      .filter((c) => c.status !== 'archived')
      .filter((c) => !q || c.title.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q));
  }, [courses, courseQuery]);

  const effectiveCourseIds = useMemo(() => {
    const combined = new Set<string>(selectedCourseIds);
    if (selectedCourseId) combined.add(selectedCourseId);
    return Array.from(combined).filter(
      (cid) => !activeAssignedCourseIdsForSelectedStudent.has(cid),
    );
  }, [selectedCourseIds, selectedCourseId, activeAssignedCourseIdsForSelectedStudent]);

  const handleAssign = async (
    studentId = selectedStudentId,
    explicitCourseIds?: string[],
  ) => {
    const idsToAssign =
      explicitCourseIds && explicitCourseIds.length > 0 ? explicitCourseIds : effectiveCourseIds;
    if (!studentId || idsToAssign.length === 0) return;
    setBusy(true);
    setError(null);
    try {
      const assigned = await apiRequest<Enrollment[]>('/api/admin/enrollments', {
        method: 'POST',
        body: { student_id: studentId, course_ids: idsToAssign },
      });
      const assignedCount = assigned.length || idsToAssign.length;
      const msg =
        assignedCount > 1
          ? `${assignedCount} kurs uğurla təyin edildi və audit jurnalına yazıldı.`
          : 'Kurs uğurla təyin edildi və audit jurnalına yazıldı.';
      setFeedback(msg);
      showToast({
        title: assignedCount > 1 ? 'Kurslar təyin edildi' : 'Kurs təyin edildi',
        description: msg,
        variant: 'success',
      });
      if (!explicitCourseIds) {
        setSelectedCourseId('');
        setSelectedCourseIds([]);
      }
      await loadAll();
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Kurs təyin edilmədi.';
      setError(msg);
      showToast({ title: 'Təyinat uğursuz oldu', description: msg, variant: 'error' });
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmRevoke = async () => {
    if (!revokeTarget) return;
    setBusy(true);
    setModalError(null);
    try {
      await apiRequest(`/api/admin/enrollments/${revokeTarget.id}/revoke`, {
        method: 'POST',
        body: {
          revoke_reason: revokeReason.trim() || 'Administrator tərəfindən ləğv edildi.',
        },
      });
      setFeedback('Kurs girişi ləğv edildi.');
      showToast({
        title: 'Kurs girişi ləğv edildi',
        description: `${revokeTarget.student_name || ''} — ${revokeTarget.course?.title || ''}`,
        variant: 'info',
      });
      setRevokeTarget(null);
      setRevokeReason('');
      await loadAll();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Təyinat ləğv edilmədi.');
    } finally {
      setBusy(false);
    }
  };

  const filteredEnrollments = enrollments.filter((enr) => {
    if (statusFilter !== 'all' && enr.status !== statusFilter) return false;
    if (courseFilter !== 'all' && enr.course_id !== courseFilter) return false;
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return (
      (enr.student_name ?? '').toLowerCase().includes(q) ||
      (enr.student_email ?? '').toLowerCase().includes(q) ||
      (enr.course?.title ?? '').toLowerCase().includes(q)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filteredEnrollments.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedEnrollments = filteredEnrollments.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  );

  const isDuplicateSelection =
    Boolean(selectedStudentId && selectedCourseId) &&
    selectedCourseIds.length === 0 &&
    activeAssignedCourseIdsForSelectedStudent.has(selectedCourseId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#18181B]">Kurs Təyinatları</h1>
          <p className="mt-1 text-sm text-zinc-600">
            Təsdiqlənmiş aktiv tələbələrə kurs girişi verin, irəliləyişi izləyin, girişi ləğv edin
            və ya yenidən aktivləşdirin.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="success">
            Aktiv: {enrollments.filter((e) => e.status === 'active').length}
          </Badge>
          <Badge variant="neutral">Cəmi: {enrollments.length}</Badge>
        </div>
      </div>

      {feedback && <Alert variant="success">{feedback}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}

      <Card>
        <CardHeader>
          <CardTitle as="h2" className="text-base">
            Yeni kurs təyinatı
          </CardTitle>
          <CardDescription>
            Yalnız aktiv təsdiqlənmiş tələbələr seçilə bilər. Bir və ya bir neçə kursu eyni anda
            təyin edə bilərsiniz; təkrarlanan aktiv təyinatlar avtomatik bloklanır.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-3 md:grid-cols-2">
            <Input
              placeholder="Tələbə siyahısında axtar (ad və ya email)..."
              value={studentQuery}
              onChange={(e) => setStudentQuery(e.target.value)}
              aria-label="Tələbə seçimi axtarışı"
            />
            <Input
              placeholder="Kurs siyahısında axtar..."
              value={courseQuery}
              onChange={(e) => setCourseQuery(e.target.value)}
              aria-label="Kurs seçimi axtarışı"
            />
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <Select
              label="Aktiv tələbə"
              value={selectedStudentId}
              onChange={(e) => {
                setSelectedStudentId(e.target.value);
                setSelectedCourseId('');
                setSelectedCourseIds([]);
              }}
            >
              <option value="">Tələbə seçin ({selectableStudents.length})...</option>
              {selectableStudents.map((s) => (
                <option key={s.profile.id} value={s.profile.id}>
                  {s.profile.full_name} ({s.profile.email})
                </option>
              ))}
            </Select>
            <Select
              label="Kurs"
              value={selectedCourseId}
              onChange={(e) => setSelectedCourseId(e.target.value)}
            >
              <option value="">Kurs seçin ({selectableCourses.length})...</option>
              {selectableCourses.map((c) => {
                const already = activeAssignedCourseIdsForSelectedStudent.has(c.id);
                return (
                  <option key={c.id} value={c.id}>
                    {c.title} {already ? '— (Artıq aktivdir)' : ''}
                  </option>
                );
              })}
            </Select>
            <div className="flex items-end">
              <Button
                variant="primary"
                className="w-full"
                disabled={!selectedStudentId || effectiveCourseIds.length === 0}
                isLoading={busy}
                onClick={() => void handleAssign()}
              >
                <PlusCircle className="h-4 w-4" />
                {isDuplicateSelection
                  ? 'Artıq təyin olunub'
                  : effectiveCourseIds.length > 1
                    ? `Seçilən kursları təyin et (${effectiveCourseIds.length})`
                    : 'Kursu təyin et'}
              </Button>
            </div>
          </div>

          {selectedStudentId && selectableCourses.length > 1 && (
            <div
              className="rounded-xl border border-zinc-200 bg-[#FAFAF9] p-3"
              data-testid="multi-course-selector"
            >
              <p className="mb-2 text-xs font-medium text-zinc-600">
                Çoxlu kurs seçimi (bir neçə kursu eyni vaxtda təyin etmək üçün işarələyin):
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {selectableCourses.map((c) => {
                  const already = activeAssignedCourseIdsForSelectedStudent.has(c.id);
                  const checked = selectedCourseIds.includes(c.id) || selectedCourseId === c.id;
                  return (
                    <label
                      key={c.id}
                      className={`flex items-center justify-between gap-2 rounded-lg border bg-white px-3 py-2 text-xs ${
                        already
                          ? 'cursor-not-allowed border-zinc-200 opacity-60'
                          : 'cursor-pointer border-zinc-200 hover:border-[#4338CA]/40'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <input
                          type="checkbox"
                          disabled={already}
                          checked={!already && checked}
                          onChange={() => {
                            if (selectedCourseId === c.id) {
                              setSelectedCourseId('');
                            }
                            setSelectedCourseIds((prev) =>
                              prev.includes(c.id)
                                ? prev.filter((id) => id !== c.id)
                                : [...prev, c.id],
                            );
                          }}
                          className="h-3.5 w-3.5 rounded accent-[#4338CA]"
                        />
                        <span className="truncate font-medium text-[#18181B]">{c.title}</span>
                      </span>
                      {already && <Badge variant="neutral">Aktivdir</Badge>}
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Input
              placeholder="Tələbə adı, email və ya kurs üzrə axtar..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              aria-label="Təyinat axtarışı"
            />
          </div>
          <Select
            value={courseFilter}
            onChange={(e) => {
              setCourseFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Kurs filtri"
          >
            <option value="all">Bütün kurslar</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </Select>
          <Select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Təyinat statusu filtri"
          >
            <option value="all">Bütün statuslar</option>
            <option value="active">Aktiv giriş</option>
            <option value="completed">Tamamlanıb</option>
            <option value="revoked">Ləğv edilib</option>
          </Select>
        </CardContent>
      </Card>

      {loading ? (
        <SkeletonListRows rows={4} />
      ) : filteredEnrollments.length === 0 ? (
        <EmptyState
          icon={<GraduationCap className="h-6 w-6" />}
          title="Kurs təyinatı tapılmadı"
          description="Filtrə uyğun qeyd yoxdur və ya hələ kurs təyin edilməyib."
        />
      ) : (
        <div className="space-y-3">
          {paginatedEnrollments.map((enr) => {
            const pct = enr.progress_percent ?? 0;
            return (
              <Card key={enr.id}>
                <CardContent className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-[#18181B]">
                        {enr.student_name || enr.student_id}
                      </p>
                      <Badge
                        variant={
                          enr.status === 'active'
                            ? 'success'
                            : enr.status === 'revoked'
                              ? 'danger'
                              : 'brand'
                        }
                      >
                        {formatEnrollmentStatusAz(enr.status)}
                      </Badge>
                      {enr.student_email && (
                        <span className="text-xs text-zinc-500">({enr.student_email})</span>
                      )}
                    </div>

                    <p className="text-sm text-zinc-700">
                      Kurs: <strong>{enr.course?.title || enr.course_id}</strong>
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500">
                      <span>Təyin tarixi: {formatDateAz(enr.assigned_at)}</span>
                      <span>•</span>
                      <span>
                        İrəliləyiş:{' '}
                        <strong>
                          {enr.completed_lessons ?? 0} / {enr.total_lessons ?? 0} dərs ({pct}%)
                        </strong>
                      </span>
                      {enr.completed_at && (
                        <>
                          <span>•</span>
                          <span className="text-emerald-700">
                            Bitirmə tarixi: {formatDateAz(enr.completed_at)}
                          </span>
                        </>
                      )}
                      {enr.revoked_at && (
                        <>
                          <span>•</span>
                          <span className="text-rose-700">
                            Ləğv tarixi: {formatDateAz(enr.revoked_at)}
                            {enr.revoke_reason ? ` (${enr.revoke_reason})` : ''}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="max-w-md pt-0.5">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                        <div
                          className="h-full rounded-full bg-[#4338CA] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    {enr.status === 'active' && (
                      <Button
                        variant="danger"
                        size="sm"
                        disabled={busy}
                        onClick={() => {
                          setRevokeTarget(enr);
                          setRevokeReason('');
                          setModalError(null);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                        Girişi ləğv et
                      </Button>
                    )}
                    {enr.status === 'revoked' && (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={busy}
                        onClick={() => void handleAssign(enr.student_id, [enr.course_id])}
                      >
                        <RotateCcw className="h-4 w-4" />
                        Yenidən aktivləşdir
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}

          <Pagination
            currentPage={safePage}
            totalItems={filteredEnrollments.length}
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
        open={Boolean(revokeTarget)}
        onClose={() => {
          setRevokeTarget(null);
          setModalError(null);
        }}
        title="Kurs girişini ləğv et"
        description={
          revokeTarget
            ? `${revokeTarget.student_name || revokeTarget.student_id} — ${revokeTarget.course?.title || revokeTarget.course_id}`
            : ''
        }
      >
        <div className="space-y-4">
          {modalError && <Alert variant="error">{modalError}</Alert>}
          <Alert variant="warning">
            Giriş ləğv edildikdə tələbə bu kursun məhdud dərslərinə daxil ola bilməyəcək. İstəsəniz
            sonradan yenidən aktivləşdirə bilərsiniz.
          </Alert>
          <Input
            label="Ləğv səbəbi (istəyə bağlı)"
            placeholder="Məs., Təlim müddəti bitdi"
            value={revokeReason}
            onChange={(e) => setRevokeReason(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setRevokeTarget(null)}>
              Ləğv et
            </Button>
            <Button variant="danger" isLoading={busy} onClick={handleConfirmRevoke}>
              Bəli, girişi ləğv et
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
