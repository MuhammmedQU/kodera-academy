import { useCallback, useEffect, useState, type ChangeEvent } from 'react';
import {
  Archive,
  ArrowDown,
  ArrowUp,
  BookOpen,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import type { ContentStatus, Course, CourseDifficulty } from '@shared/types/domain';
import {
  Alert,
  Badge,
  Button,
  ButtonLink,
  Card,
  CardContent,
  EmptyState,
  Input,
  Modal,
  Select,
  SkeletonListRows,
  Textarea,
  useToast,
} from '@/components/ui';
import { apiRequest, ApiError } from '@/lib/apiClient';
import {
  formatContentStatusAz,
  formatDifficultyAz,
  formatDurationAz,
  isSafeImageUrl,
  slugifyAz,
} from '@/lib/formatters';

const EMPTY_COURSE_FORM = {
  title: '',
  slug: '',
  locale: 'az' as 'az' | 'en',
  subtitle: '',
  description: '',
  target_audience: '',
  cover_image_path: '',
  programming_language: 'python',
  difficulty: 'beginner' as CourseDifficulty,
  estimated_duration_minutes: 300,
  sort_order: 1,
  objectivesText: '',
  status: 'draft' as ContentStatus,
};

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(new Error('Fayl oxunmadı.'));
    reader.readAsDataURL(file);
  });
}

export function AdminCoursesPage() {
  const { showToast } = useToast();
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Course | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [busy, setBusy] = useState(false);

  const [form, setForm] = useState(EMPTY_COURSE_FORM);

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiRequest<Course[]>('/api/admin/courses');
      setCourses(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Kurslar yüklənmədi.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCourses();
  }, [loadCourses]);

  const openCreateModal = () => {
    const nextOrder = Math.max(0, ...courses.map((c) => c.sort_order)) + 1;
    setEditingCourse(null);
    setForm({ ...EMPTY_COURSE_FORM, sort_order: nextOrder });
    setSlugTouched(false);
    setModalError(null);
    setModalOpen(true);
  };

  const openEditModal = (course: Course) => {
    setEditingCourse(course);
    setForm({
      title: course.title,
      slug: course.slug,
      locale: course.locale === 'en' ? 'en' : 'az',
      subtitle: course.subtitle ?? '',
      description: course.description,
      target_audience: course.target_audience ?? '',
      cover_image_path: course.cover_image_path ?? '',
      programming_language: course.programming_language,
      difficulty: course.difficulty,
      estimated_duration_minutes: course.estimated_duration_minutes,
      sort_order: course.sort_order,
      objectivesText: course.learning_objectives.join('\n'),
      status: course.status,
    });
    setSlugTouched(true);
    setModalError(null);
    setModalOpen(true);
  };

  const handleUploadThumbnail = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type)) {
      setModalError('Yalnız PNG, JPEG, WEBP və ya AVIF şəkilləri dəstəklənir.');
      return;
    }
    setUploadingCover(true);
    setModalError(null);
    try {
      const dataBase64 = await fileToBase64(file);
      const res = await apiRequest<{ url: string }>('/api/admin/media/upload', {
        method: 'POST',
        body: {
          bucket: 'public-media',
          filename: file.name.replace(/[^a-zA-Z0-9._-]/g, '_'),
          mime_type: file.type,
          data_base64: dataBase64,
        },
      });
      setForm((p) => ({ ...p, cover_image_path: res.url }));
      showToast({ title: 'Üz qabığı şəkli yükləndi', variant: 'success' });
    } catch (err) {
      setModalError(
        err instanceof ApiError
          ? err.message
          : 'Şəkil yüklənmədi. Birbaşa https:// şəkil URL-i də daxil edə bilərsiniz.',
      );
    } finally {
      setUploadingCover(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setModalError(null);
    try {
      const objectives = form.objectivesText
        .split('\n')
        .map((s) => s.trim())
        .filter((s) => s.length >= 2);

      const payload = {
        title: form.title,
        slug: form.slug,
        locale: form.locale,
        subtitle: form.subtitle.trim() || null,
        description: form.description,
        target_audience: form.target_audience.trim() || null,
        cover_image_path: form.cover_image_path.trim() || null,
        learning_objectives: objectives,
        programming_language: form.programming_language,
        difficulty: form.difficulty,
        estimated_duration_minutes: Number(form.estimated_duration_minutes) || 0,
        sort_order: Math.max(0, Number(form.sort_order) || 0),
        status: form.status,
      };

      if (editingCourse) {
        await apiRequest(`/api/admin/courses/${editingCourse.id}`, {
          method: 'PATCH',
          body: payload,
        });
        setFeedback(`"${form.title}" kursu yeniləndi.`);
        showToast({ title: 'Kurs yeniləndi', description: form.title, variant: 'success' });
      } else {
        await apiRequest('/api/admin/courses', {
          method: 'POST',
          body: payload,
        });
        setFeedback('Yeni kurs yaradıldı. İndi modullarını və dərslərini əlavə edə bilərsiniz.');
        showToast({ title: 'Yeni kurs yaradıldı', description: form.title, variant: 'success' });
      }

      setModalOpen(false);
      setEditingCourse(null);
      setForm(EMPTY_COURSE_FORM);
      await loadCourses();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Əməliyyat uğursuz oldu.');
    } finally {
      setBusy(false);
    }
  };

  const updateCourseStatus = async (course: Course, status: ContentStatus) => {
    setBusy(true);
    setError(null);
    try {
      await apiRequest(`/api/admin/courses/${course.id}`, {
        method: 'PATCH',
        body: { status },
      });
      const msg = `"${course.title}" statusu yeniləndi: ${formatContentStatusAz(status)}.`;
      setFeedback(msg);
      showToast({ title: 'Kurs statusu dəyişdirildi', description: msg, variant: 'success' });
      await loadCourses();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Status yenilənmədi.');
    } finally {
      setBusy(false);
    }
  };

  const handleMoveCourse = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= courses.length) return;
    const a = courses[index]!;
    const b = courses[targetIdx]!;
    setBusy(true);
    setError(null);
    try {
      const orderA = a.sort_order === b.sort_order ? index + 1 : a.sort_order;
      const orderB = a.sort_order === b.sort_order ? targetIdx + 1 : b.sort_order;
      await Promise.all([
        apiRequest(`/api/admin/courses/${a.id}`, {
          method: 'PATCH',
          body: { sort_order: orderB },
        }),
        apiRequest(`/api/admin/courses/${b.id}`, {
          method: 'PATCH',
          body: { sort_order: orderA },
        }),
      ]);
      await loadCourses();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Kurs sırası dəyişdirilmədi.');
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmDeleteCourse = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    setModalError(null);
    try {
      await apiRequest(`/api/admin/courses/${deleteTarget.id}`, { method: 'DELETE' });
      showToast({
        title: 'Kurs silindi',
        description: deleteTarget.title,
        variant: 'info',
      });
      setDeleteTarget(null);
      await loadCourses();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Kurs silinmədi.');
    } finally {
      setBusy(false);
    }
  };

  const filteredCourses = courses.filter((c) => {
    if (statusFilter !== 'all' && c.status !== statusFilter) return false;
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return (
      c.title.toLowerCase().includes(q) ||
      c.slug.toLowerCase().includes(q) ||
      c.programming_language.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#18181B]">
            Kurs İdarəetməsi (Çoxkurslu CMS)
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Kod dəyişmədən Python, C++, SQL, JavaScript, Web, DSA və AI kurslarını yaradın, sıralayın
            və idarə edin.
          </p>
        </div>
        <Button variant="primary" onClick={openCreateModal}>
          <Plus className="h-4 w-4" />
          Yeni kurs yarat
        </Button>
      </div>

      {feedback && <Alert variant="success">{feedback}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}

      <Card>
        <CardContent className="grid gap-3 p-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <Input
              placeholder="Kurs adı, slug və ya proqramlaşdırma dili üzrə axtar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Kurs axtarışı"
            />
          </div>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Kurs statusu filtri"
          >
            <option value="all">Bütün statuslar ({courses.length})</option>
            <option value="published">Dərc olunmuş</option>
            <option value="draft">Qaralama</option>
            <option value="archived">Arxivlənmiş</option>
          </Select>
        </CardContent>
      </Card>

      {loading ? (
        <SkeletonListRows rows={3} />
      ) : filteredCourses.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="Kurs tapılmadı"
          description="Filtrə uyğun kurs yoxdur və ya hələ kurs yaradılmayıb."
        />
      ) : (
        <div className="grid gap-4">
          {filteredCourses.map((course) => {
            const globalIndex = courses.findIndex((c) => c.id === course.id);
            const safeThumb = isSafeImageUrl(course.cover_image_path);
            return (
              <Card key={course.id}>
                <CardContent className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center">
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    {safeThumb && course.cover_image_path ? (
                      <img
                        src={course.cover_image_path}
                        alt={course.title}
                        className="hidden h-16 w-24 shrink-0 rounded-xl border border-zinc-200 object-cover sm:block"
                      />
                    ) : null}

                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-zinc-100 px-2 py-0.5 text-xs font-bold text-zinc-600">
                          #{course.sort_order}
                        </span>
                        <h2 className="font-display text-lg font-bold text-[#18181B]">
                          {course.title}
                        </h2>
                        <Badge
                          variant={
                            course.status === 'published'
                              ? 'success'
                              : course.status === 'archived'
                                ? 'neutral'
                                : 'amber'
                          }
                        >
                          {formatContentStatusAz(course.status)}
                        </Badge>
                        <Badge variant="brand">{course.programming_language.toUpperCase()}</Badge>
                        <Badge variant="neutral">{course.locale.toUpperCase()}</Badge>
                      </div>
                      <p className="text-sm text-zinc-600">
                        {course.subtitle || course.description}
                      </p>
                      <p className="text-xs text-zinc-500">
                        Slug: <code>/{course.slug}</code> • {formatDifficultyAz(course.difficulty)}{' '}
                        • {formatDurationAz(course.estimated_duration_minutes)} • Modullar:{' '}
                        <strong>{course.total_module_count ?? 0}</strong> (İctimai:{' '}
                        {course.public_module_count ?? 0}) • Dərslər:{' '}
                        <strong>{course.total_lesson_count ?? 0}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                    <Button
                      variant="ghost"
                      size="sm"
                      title="Yuxarı qaldır"
                      disabled={busy || globalIndex <= 0}
                      onClick={() => void handleMoveCourse(globalIndex, -1)}
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      title="Aşağı endir"
                      disabled={busy || globalIndex < 0 || globalIndex >= courses.length - 1}
                      onClick={() => void handleMoveCourse(globalIndex, 1)}
                    >
                      <ArrowDown className="h-4 w-4" />
                    </Button>

                    <ButtonLink
                      to={`/admin/courses/${course.id}/modules`}
                      variant="primary"
                      size="sm"
                    >
                      <FolderKanban className="h-4 w-4" />
                      Modullar ({course.total_module_count ?? 0})
                    </ButtonLink>
                    {course.is_published && (
                      <ButtonLink to={`/courses/${course.slug}`} variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                        Bax
                      </ButtonLink>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={busy}
                      onClick={() => openEditModal(course)}
                    >
                      <Edit3 className="h-4 w-4" />
                      Redaktə
                    </Button>
                    {course.status !== 'published' ? (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={busy}
                        onClick={() => void updateCourseStatus(course, 'published')}
                      >
                        <Eye className="h-4 w-4" />
                        Dərc et
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={busy}
                        onClick={() => void updateCourseStatus(course, 'draft')}
                      >
                        <EyeOff className="h-4 w-4" />
                        Qaralama et
                      </Button>
                    )}
                    {course.status !== 'archived' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={busy}
                        onClick={() => void updateCourseStatus(course, 'archived')}
                      >
                        <Archive className="h-4 w-4" />
                        Arxivlə
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:bg-red-50 hover:text-red-700"
                      disabled={busy}
                      onClick={() => {
                        setDeleteTarget(course);
                        setModalError(null);
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Create / Edit Course Modal */}
      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setModalError(null);
        }}
        title={editingCourse ? `Kursu redaktə et: ${editingCourse.title}` : 'Yeni kurs yarat'}
        description="Kursun əsas məlumatlarını, səviyyəsini, üz qabığını və öyrənmə hədəflərini təyin edin."
      >
        <form onSubmit={handleSubmit} className="max-h-[75vh] space-y-4 overflow-y-auto pr-1">
          {modalError && <Alert variant="error">{modalError}</Alert>}
          <Input
            label="Kursun adı"
            required
            placeholder="Məs., Python Proqramlaşdırma — Sıfırdan Başlanğıc"
            value={form.title}
            onChange={(e) => {
              const title = e.target.value;
              setForm((prev) => ({
                ...prev,
                title,
                slug: slugTouched ? prev.slug : slugifyAz(title),
              }));
            }}
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <Input
              label="URL Slug"
              required
              placeholder="python-esaslari"
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true);
                setForm((p) => ({ ...p, slug: e.target.value }));
              }}
            />
            <Select
              label="Proqramlaşdırma dili / Sahə"
              value={form.programming_language}
              onChange={(e) => setForm((p) => ({ ...p, programming_language: e.target.value }))}
            >
              <option value="python">Python</option>
              <option value="cpp">C++</option>
              <option value="sql">SQL</option>
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="web">Web Development</option>
              <option value="dsa">Data Structures & Algorithms</option>
              <option value="data-science">Data Science</option>
              <option value="ml">Machine Learning</option>
              <option value="ai">Artificial Intelligence</option>
            </Select>
            <Select
              label="Tədris dili"
              value={form.locale}
              onChange={(e) => setForm((p) => ({ ...p, locale: e.target.value as 'az' | 'en' }))}
            >
              <option value="az">Azərbaycan dili (AZ)</option>
              <option value="en">İngilis dili (EN)</option>
            </Select>
          </div>

          <Input
            label="Qısa alt başlıq"
            placeholder="Bir cümləlik dəyər təklifi..."
            value={form.subtitle}
            onChange={(e) => setForm((p) => ({ ...p, subtitle: e.target.value }))}
          />

          <Textarea
            label="Kurs təsviri"
            required
            rows={3}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
          />

          <Input
            label="Hədəf auditoriya və İlkin tələblər (Prerequisites)"
            placeholder="Məs., Heç bir proqramlaşdırma təcrübəsi tələb olunmur; sıfırdan öyrənənlər üçün."
            value={form.target_audience}
            onChange={(e) => setForm((p) => ({ ...p, target_audience: e.target.value }))}
          />

          <div className="space-y-2">
            <Input
              label="Kurs üz qabığı şəkli (URL və ya Supabase Storage yolu)"
              placeholder="https://... və ya şəkil yükləyin"
              value={form.cover_image_path}
              onChange={(e) => setForm((p) => ({ ...p, cover_image_path: e.target.value }))}
            />
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-[#FAFAF9] px-3 py-1.5 text-xs font-semibold text-[#18181B] hover:bg-zinc-100">
                <Upload className="h-3.5 w-3.5 text-[#4338CA]" />
                {uploadingCover ? 'Yüklənir...' : 'Storage-a şəkil yüklə'}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif"
                  disabled={uploadingCover}
                  onChange={handleUploadThumbnail}
                  className="hidden"
                />
              </label>
              {isSafeImageUrl(form.cover_image_path) && form.cover_image_path && (
                <img
                  src={form.cover_image_path}
                  alt="Önizləmə"
                  className="h-10 w-16 rounded-lg border border-zinc-200 object-cover"
                />
              )}
            </div>
          </div>

          <Textarea
            label="Öyrənmə məqsədləri (hər sətrə bir məqsəd)"
            rows={3}
            placeholder="Dəyişənləri və şərtləri anlamaq&#10;Real mini layihələr yazmaq"
            value={form.objectivesText}
            onChange={(e) => setForm((p) => ({ ...p, objectivesText: e.target.value }))}
          />

          <div className="grid gap-3 sm:grid-cols-4">
            <Select
              label="Səviyyə"
              value={form.difficulty}
              onChange={(e) =>
                setForm((p) => ({ ...p, difficulty: e.target.value as CourseDifficulty }))
              }
            >
              <option value="beginner">Başlanğıc</option>
              <option value="intermediate">Orta</option>
              <option value="advanced">İrəliləmiş</option>
            </Select>
            <Input
              label="Müddət (dəq)"
              type="number"
              min={0}
              value={form.estimated_duration_minutes}
              onChange={(e) =>
                setForm((p) => ({ ...p, estimated_duration_minutes: Number(e.target.value) }))
              }
            />
            <Input
              label="Sıra nömrəsi"
              type="number"
              min={0}
              value={form.sort_order}
              onChange={(e) => setForm((p) => ({ ...p, sort_order: Number(e.target.value) }))}
            />
            <Select
              label="Status"
              value={form.status}
              onChange={(e) => setForm((p) => ({ ...p, status: e.target.value as ContentStatus }))}
            >
              <option value="draft">Qaralama</option>
              <option value="published">Dərc olunub</option>
              <option value="archived">Arxivlənib</option>
            </Select>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Ləğv et
            </Button>
            <Button type="submit" variant="primary" isLoading={busy}>
              {editingCourse ? 'Dəyişiklikləri saxla' : 'Kursu yarat'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Safe Delete Course Confirmation Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => {
          setDeleteTarget(null);
          setModalError(null);
        }}
        title="Kursu sil"
        description={deleteTarget?.title ?? ''}
      >
        <div className="space-y-4">
          {modalError && <Alert variant="error">{modalError}</Alert>}
          <Alert variant="warning">
            Yalnız daxilində heç bir modul və tələbə təyinatı olmayan boş kurslar tam silinə bilər.
            Əks halda məlumat bütövlüyü üçün kursu <strong>Arxivlə</strong> statusuna keçirməyiniz
            tövsiyə olunur.
          </Alert>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              Ləğv et
            </Button>
            <Button variant="danger" isLoading={busy} onClick={handleConfirmDeleteCourse}>
              Bəli, təhlükəsiz sil
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
