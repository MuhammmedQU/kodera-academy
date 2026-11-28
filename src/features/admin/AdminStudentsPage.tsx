import { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  Ban,
  CheckCircle2,
  Eye,
  GraduationCap,
  Users,
} from 'lucide-react';
import type {
  AdminStudentDetailView,
  AdminStudentView,
  Course,
} from '@shared/types/domain';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  EmptyState,
  Input,
  Modal,
  Pagination,
  Select,
  SkeletonListRows,
  Spinner,
  useToast,
} from '@/components/ui';
import { apiRequest, ApiError } from '@/lib/apiClient';
import {
  formatAccountStatusAz,
  formatAttemptStatusAz,
  formatContentStatusAz,
  formatDateAz,
  formatEnrollmentStatusAz,
} from '@/lib/formatters';

export function AdminStudentsPage() {
  const { showToast } = useToast();
  const [students, setStudents] = useState<AdminStudentView[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [courseFilter, setCourseFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [initialLoading, setInitialLoading] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [assignModalStudent, setAssignModalStudent] = useState<AdminStudentView | null>(null);
  const [selectedCourseIds, setSelectedCourseIds] = useState<string[]>([]);
  const [statusModalStudent, setStatusModalStudent] = useState<AdminStudentView | null>(null);
  const [statusReason, setStatusReason] = useState('');

  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [studentDetail, setStudentDetail] = useState<AdminStudentDetailView | null>(null);

  const [modalError, setModalError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    apiRequest<Course[]>('/api/admin/courses', { signal: controller.signal })
      .then(setCourses)
      .catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 250);
    return () => clearTimeout(t);
  }, [search]);

  const loadStudents = useCallback(
    async (signal?: AbortSignal) => {
      setIsFetching(true);
      setError(null);
      try {
        const qs = new URLSearchParams();
        if (statusFilter !== 'all') qs.set('status', statusFilter);
        if (courseFilter !== 'all') qs.set('course_id', courseFilter);
        if (debouncedSearch.trim()) qs.set('search', debouncedSearch.trim());
        const studentList = await apiRequest<AdminStudentView[]>(
          `/api/admin/students${qs.toString() ? `?${qs.toString()}` : ''}`,
          { signal },
        );
        setStudents(studentList);
      } catch (err) {
        if (signal?.aborted) return;
        setError(err instanceof ApiError ? err.message : 'Tələbə siyahısı yüklənmədi.');
      } finally {
        if (!signal?.aborted) {
          setInitialLoading(false);
          setIsFetching(false);
        }
      }
    },
    [debouncedSearch, statusFilter, courseFilter],
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadStudents(controller.signal);
    return () => controller.abort();
  }, [loadStudents]);

  const openStudentProfile = async (studentId: string) => {
    setDetailModalOpen(true);
    setDetailLoading(true);
    setStudentDetail(null);
    setModalError(null);
    try {
      const data = await apiRequest<AdminStudentDetailView>(`/api/admin/students/${studentId}`);
      setStudentDetail(data);
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Tələbə profili yüklənmədi.');
    } finally {
      setDetailLoading(false);
    }
  };

  const handleConfirmAccountStatus = async () => {
    if (!statusModalStudent) return;
    const nextStatus =
      statusModalStudent.profile.account_status === 'suspended' ? 'active' : 'suspended';
    setBusy(true);
    setModalError(null);
    try {
      await apiRequest(`/api/admin/students/${statusModalStudent.profile.id}/status`, {
        method: 'PATCH',
        body: {
          account_status: nextStatus,
          reason: statusReason.trim() || undefined,
        },
      });
      const msg =
        nextStatus === 'suspended'
          ? `${statusModalStudent.profile.full_name} hesabı donduruldu.`
          : `${statusModalStudent.profile.full_name} hesabı yenidən aktivləşdirildi.`;
      setFeedback(msg);
      showToast({
        title: nextStatus === 'suspended' ? 'Hesab donduruldu' : 'Hesab aktivləşdirildi',
        description: statusModalStudent.profile.email,
        variant: nextStatus === 'suspended' ? 'warning' : 'success',
      });
      setStatusModalStudent(null);
      setStatusReason('');
      await loadStudents();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Status dəyişdirilə bilmədi.');
    } finally {
      setBusy(false);
    }
  };

  const handleAssignCourses = async () => {
    if (!assignModalStudent || selectedCourseIds.length === 0) return;
    setBusy(true);
    setModalError(null);
    try {
      await apiRequest('/api/admin/enrollments', {
        method: 'POST',
        body: {
          student_id: assignModalStudent.profile.id,
          course_ids: selectedCourseIds,
        },
      });
      const msg = `${assignModalStudent.profile.full_name} üçün kurs təyinatı yeniləndi.`;
      setFeedback(msg);
      showToast({ title: 'Kurs təyin edildi', description: msg, variant: 'success' });
      setAssignModalStudent(null);
      setSelectedCourseIds([]);
      await loadStudents();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Kurs təyin edilə bilmədi.');
    } finally {
      setBusy(false);
    }
  };

  const activeCourseIdsForModal = new Set(
    (assignModalStudent?.enrollments ?? [])
      .filter((e) => e.status === 'active')
      .map((e) => e.course_id),
  );

  const totalPages = Math.max(1, Math.ceil(students.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedStudents = students.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#18181B]">
            Tələbə İdarəetməsi
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Tələbələri axtarın, profillərinə və dərs irəliləyişlərinə baxın, fərdi kurslar təyin
            edin və hesab statusunu idarə edin.
          </p>
        </div>
        <Badge variant="neutral">Cəmi tələbə: {students.length}</Badge>
      </div>

      {feedback && <Alert variant="success">{feedback}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}

      <Card>
        <CardContent className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Input
              placeholder="Ad və ya email üzrə axtar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Tələbə axtarışı"
            />
          </div>
          <Select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Hesab statusu filtri"
          >
            <option value="all">Bütün hesablar</option>
            <option value="active">Aktiv</option>
            <option value="pending">Gözləmədə</option>
            <option value="suspended">Dondurulub</option>
            <option value="rejected">Rədd edilib</option>
          </Select>
          <Select
            value={courseFilter}
            onChange={(e) => {
              setCourseFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Təyinli kurs filtri"
          >
            <option value="all">Bütün kurslar üzrə</option>
            <option value="unassigned">Kurs təyin edilməyənlər</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </Select>
        </CardContent>
      </Card>

      {isFetching && !initialLoading && (
        <p className="text-xs text-zinc-500">Siyahı yenilənir...</p>
      )}

      {initialLoading ? (
        <SkeletonListRows rows={5} />
      ) : students.length === 0 ? (
        <EmptyState
          icon={<Users className="h-6 w-6" />}
          title="Tələbə tapılmadı"
          description="Filtrə uyğun tələbə qeydi mövcud deyil."
        />
      ) : (
        <div className="space-y-3">
          {paginatedStudents.map((st) => {
            const activeEnrollments = st.enrollments.filter(
              (e) => e.status === 'active' || e.status === 'completed',
            );
            const totalAssigned = st.total_assigned_lessons_count ?? 0;
            const overallPct =
              totalAssigned > 0
                ? Math.min(100, Math.round((st.completed_lessons_count / totalAssigned) * 100))
                : 0;

            return (
              <Card key={st.profile.id}>
                <CardContent className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-base font-bold text-[#18181B]">
                        {st.profile.full_name}
                      </h2>
                      <Badge
                        variant={
                          st.profile.account_status === 'active'
                            ? 'success'
                            : st.profile.account_status === 'suspended' ||
                                st.profile.account_status === 'rejected'
                              ? 'danger'
                              : 'amber'
                        }
                      >
                        {formatAccountStatusAz(st.profile.account_status)}
                      </Badge>
                      {st.application && (
                        <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-zinc-600">
                          {st.application.reference_code}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-zinc-600">
                      {st.profile.email}
                      {st.profile.phone ? ` • ${st.profile.phone}` : ''}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500">
                      <span>Qeydiyyat: {formatDateAz(st.profile.created_at)}</span>
                      <span>•</span>
                      <span>
                        Tamamlanmış dərs: <strong>{st.completed_lessons_count}</strong>
                        {totalAssigned > 0 ? ` / ${totalAssigned} (${overallPct}%)` : ''}
                      </span>
                      {st.last_activity_at && (
                        <>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1 text-[#4338CA]">
                            <Activity className="h-3 w-3" />
                            Son aktivlik: {formatDateAz(st.last_activity_at)}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {activeEnrollments.length === 0 ? (
                        <span className="text-xs text-zinc-400">Kurs təyin edilməyib</span>
                      ) : (
                        activeEnrollments.map((enr) => (
                          <Badge key={enr.id} variant="brand">
                            {enr.course?.title || enr.course_id} ({enr.progress_percent ?? 0}%)
                          </Badge>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => void openStudentProfile(st.profile.id)}
                    >
                      <Eye className="h-4 w-4" />
                      Profil və İrəliləyiş
                    </Button>
                    {st.profile.account_status === 'active' && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => {
                          setAssignModalStudent(st);
                          setSelectedCourseIds([]);
                          setModalError(null);
                        }}
                      >
                        <GraduationCap className="h-4 w-4" />
                        Kurs təyin et
                      </Button>
                    )}
                    {(st.profile.account_status === 'active' ||
                      st.profile.account_status === 'suspended') && (
                      <Button
                        variant={st.profile.account_status === 'suspended' ? 'outline' : 'danger'}
                        size="sm"
                        disabled={busy}
                        onClick={() => {
                          setStatusModalStudent(st);
                          setStatusReason('');
                          setModalError(null);
                        }}
                      >
                        {st.profile.account_status === 'suspended' ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" />
                            Aktivləşdir
                          </>
                        ) : (
                          <>
                            <Ban className="h-4 w-4" />
                            Dondur
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}

          <Pagination
            currentPage={safePage}
            totalItems={students.length}
            pageSize={pageSize}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setPage(1);
            }}
          />
        </div>
      )}

      {/* Student Detail & Progress Modal */}
      <Modal
        open={detailModalOpen}
        onClose={() => {
          setDetailModalOpen(false);
          setStudentDetail(null);
          setModalError(null);
        }}
        title={studentDetail ? `${studentDetail.profile.full_name} — Tələbə Profili` : 'Tələbə Profili'}
        description={studentDetail ? studentDetail.profile.email : ''}
      >
        {detailLoading ? (
          <Spinner label="Tələbənin ətraflı məlumatları yüklənir..." />
        ) : modalError ? (
          <Alert variant="error">{modalError}</Alert>
        ) : studentDetail ? (
          <div className="max-h-[70vh] space-y-5 overflow-y-auto pr-1">
            <div className="grid gap-2 rounded-xl border border-zinc-200/80 bg-[#FAFAF9] p-4 text-xs sm:grid-cols-2">
              <p>
                <strong>Hesab statusu:</strong>{' '}
                {formatAccountStatusAz(studentDetail.profile.account_status)}
              </p>
              <p>
                <strong>Qeydiyyat tarixi:</strong> {formatDateAz(studentDetail.profile.created_at)}
              </p>
              <p>
                <strong>Telefon:</strong> {studentDetail.profile.phone || 'Qeyd edilməyib'}
              </p>
              <p>
                <strong>Son aktivlik:</strong>{' '}
                {studentDetail.last_activity_at
                  ? formatDateAz(studentDetail.last_activity_at)
                  : 'Hələ dərs açılmayıb'}
              </p>
              <p className="sm:col-span-2">
                <strong>Öyrənmə məqsədi:</strong>{' '}
                {studentDetail.profile.learning_goals || 'Qeyd edilməyib'}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-sm font-bold text-[#18181B]">
                Təyin Olunmuş Kurslar ({studentDetail.enrollments.length})
              </h3>
              {studentDetail.enrollments.length === 0 ? (
                <p className="text-xs text-zinc-500">Bu tələbəyə hələ kurs təyin olunmayıb.</p>
              ) : (
                <div className="space-y-2">
                  {studentDetail.enrollments.map((enr) => (
                    <div
                      key={enr.id}
                      className="space-y-1.5 rounded-xl border border-zinc-200 p-3 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[#18181B]">
                          {enr.course?.title || enr.course_id}
                        </span>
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
                      </div>
                      <div className="flex items-center justify-between text-zinc-500">
                        <span>Təyin tarixi: {formatDateAz(enr.assigned_at)}</span>
                        <span className="font-semibold text-[#4338CA]">
                          {enr.completed_lessons ?? 0} / {enr.total_lessons ?? 0} dərs (
                          {enr.progress_percent ?? 0}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                        <div
                          className="h-full rounded-full bg-[#4338CA]"
                          style={{ width: `${enr.progress_percent ?? 0}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-sm font-bold text-[#18181B]">
                Dərs İrəliləyiş Tarixçəsi ({studentDetail.lesson_progress.length})
              </h3>
              {studentDetail.lesson_progress.length === 0 ? (
                <p className="text-xs text-zinc-500">Hələ dərs irəliləyişi qeydə alınmayıb.</p>
              ) : (
                <div className="max-h-44 divide-y divide-zinc-100 overflow-y-auto rounded-xl border border-zinc-200 px-3">
                  {studentDetail.lesson_progress.map((lp) => (
                    <div
                      key={lp.lesson_id}
                      className="flex items-center justify-between gap-2 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-[#18181B]">{lp.lesson_title}</p>
                        <p className="truncate text-[11px] text-zinc-400">{lp.course_title}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <Badge variant={lp.status === 'completed' ? 'success' : 'amber'}>
                          {lp.status === 'completed' ? 'Tamamlanıb' : 'Oxunur'}
                        </Badge>
                        <span className="text-[11px] text-zinc-400">
                          {formatDateAz(lp.completed_at ?? lp.last_accessed_at)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {(studentDetail.quiz_attempts.length > 0 ||
              studentDetail.exercise_attempts.length > 0) && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-200 p-3 text-xs">
                  <p className="mb-1.5 font-semibold text-[#18181B]">
                    Son Quiz Nəticələri ({studentDetail.quiz_attempts.length})
                  </p>
                  {studentDetail.quiz_attempts.slice(0, 5).map((qa) => (
                    <div key={qa.id} className="flex justify-between py-1 text-[11px]">
                      <span className="truncate">{qa.quiz_title || 'Quiz'}</span>
                      <span className="font-mono font-bold">{qa.score_percent}%</span>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-zinc-200 p-3 text-xs">
                  <p className="mb-1.5 font-semibold text-[#18181B]">
                    Son Kod Məşqləri ({studentDetail.exercise_attempts.length})
                  </p>
                  {studentDetail.exercise_attempts.slice(0, 5).map((ea) => (
                    <div key={ea.id} className="flex justify-between py-1 text-[11px]">
                      <span className="truncate">{ea.exercise_title || 'Məşq'}</span>
                      <span>{formatAttemptStatusAz(ea.status)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </Modal>

      {/* Assign Courses Modal */}
      <Modal
        open={Boolean(assignModalStudent)}
        onClose={() => {
          setAssignModalStudent(null);
          setModalError(null);
        }}
        title="Tələbəyə kurs təyin et"
        description={
          assignModalStudent
            ? `${assignModalStudent.profile.full_name} (${assignModalStudent.profile.email})`
            : ''
        }
      >
        <div className="space-y-4">
          {modalError && <Alert variant="error">{modalError}</Alert>}
          <p className="text-sm text-zinc-600">
            Tələbənin giriş əldə etməsini istədiyiniz bir və ya bir neçə kursu seçin:
          </p>
          <div className="space-y-2">
            {courses.map((c) => {
              const alreadyActive = activeCourseIdsForModal.has(c.id);
              const checked = selectedCourseIds.includes(c.id);
              return (
                <label
                  key={c.id}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 ${
                    alreadyActive
                      ? 'cursor-not-allowed border-zinc-200 bg-zinc-50 opacity-70'
                      : 'cursor-pointer border-zinc-200 hover:bg-zinc-50'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <input
                      type="checkbox"
                      disabled={alreadyActive}
                      checked={checked}
                      onChange={() =>
                        setSelectedCourseIds((prev) =>
                          prev.includes(c.id) ? prev.filter((id) => id !== c.id) : [...prev, c.id],
                        )
                      }
                      className="h-4 w-4 shrink-0 rounded accent-[#4338CA]"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#18181B]">{c.title}</p>
                      <p className="text-xs text-zinc-500">{c.programming_language.toUpperCase()}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {alreadyActive && <Badge variant="brand">Artıq təyinli</Badge>}
                    <Badge variant={c.is_published ? 'success' : 'neutral'}>
                      {formatContentStatusAz(c.status)}
                    </Badge>
                  </div>
                </label>
              );
            })}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setAssignModalStudent(null)}>
              Ləğv et
            </Button>
            <Button
              variant="primary"
              disabled={selectedCourseIds.length === 0}
              isLoading={busy}
              onClick={handleAssignCourses}
            >
              Seçilən kursları təyin et
            </Button>
          </div>
        </div>
      </Modal>

      {/* Suspend / Reactivate Confirmation Modal */}
      <Modal
        open={Boolean(statusModalStudent)}
        onClose={() => {
          setStatusModalStudent(null);
          setModalError(null);
        }}
        title={
          statusModalStudent?.profile.account_status === 'suspended'
            ? 'Tələbə hesabını aktivləşdir'
            : 'Tələbə hesabını dondur'
        }
        description={
          statusModalStudent
            ? `${statusModalStudent.profile.full_name} (${statusModalStudent.profile.email})`
            : ''
        }
      >
        {statusModalStudent && (
          <div className="space-y-4">
            {modalError && <Alert variant="error">{modalError}</Alert>}
            <Alert
              variant={
                statusModalStudent.profile.account_status === 'suspended' ? 'info' : 'warning'
              }
            >
              {statusModalStudent.profile.account_status === 'suspended'
                ? 'Hesab yenidən aktivləşdirildikdə tələbə təyin olunmuş kurslarına daxil ola biləcək.'
                : 'Hesab dondurulduqda tələbənin Tələbə Panelinə və məhdud dərslərə girişi dərhal dayandırılacaq.'}
            </Alert>
            <Input
              label="Səbəb (istəyə bağlı — audit jurnalında saxlanılır)"
              placeholder="Qısa inzibati qeyd..."
              value={statusReason}
              onChange={(e) => setStatusReason(e.target.value)}
            />
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setStatusModalStudent(null)}>
                Ləğv et
              </Button>
              <Button
                variant={
                  statusModalStudent.profile.account_status === 'suspended' ? 'primary' : 'danger'
                }
                isLoading={busy}
                onClick={handleConfirmAccountStatus}
              >
                {statusModalStudent.profile.account_status === 'suspended'
                  ? 'Bəli, aktivləşdir'
                  : 'Bəli, hesabı dondur'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
