import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Edit3,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import type { ContentStatus, Course, LessonItem, ModuleItem } from '@shared/types/domain';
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
import { formatContentStatusAz, slugifyAz } from '@/lib/formatters';

interface CourseWithModules {
  course: Course;
  modules: ModuleItem[];
}

export function AdminModuleLessonsPage() {
  const { showToast } = useToast();
  const { moduleId } = useParams<{ moduleId: string }>();
  const location = useLocation();
  const stateCourseId = (location.state as { courseId?: string } | null)?.courseId;

  const [lessons, setLessons] = useState<LessonItem[]>([]);
  const [hierarchy, setHierarchy] = useState<CourseWithModules[]>([]);
  const [parentCourse, setParentCourse] = useState<Course | null>(null);
  const [parentModule, setParentModule] = useState<ModuleItem | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState<LessonItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<LessonItem | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [busy, setBusy] = useState(false);

  const [form, setForm] = useState({
    course_id: '',
    module_id: '',
    title: '',
    slug: '',
    summary: '',
    estimated_minutes: 12,
    sort_order: 1,
    status: 'published' as ContentStatus,
  });

  const getNextSortOrder = (list: LessonItem[]) =>
    Math.max(0, ...list.map((l) => l.sort_order)) + 1;

  const loadLessons = useCallback(async () => {
    if (!moduleId) return;
    setLoading(true);
    setError(null);
    try {
      const [lessonData, coursesList] = await Promise.all([
        apiRequest<LessonItem[]>(`/api/admin/modules/${moduleId}/lessons`),
        apiRequest<Course[]>('/api/admin/courses'),
      ]);
      setLessons(lessonData);

      const activeCourses = coursesList.filter((c) => c.status !== 'archived');
      const modsPerCourse = await Promise.all(
        activeCourses.map(async (c) => ({
          course: c,
          modules: await apiRequest<ModuleItem[]>(`/api/admin/courses/${c.id}/modules`),
        })),
      );
      setHierarchy(modsPerCourse);

      for (const entry of modsPerCourse) {
        const found = entry.modules.find((m) => m.id === moduleId);
        if (found) {
          setParentCourse(entry.course);
          setParentModule(found);
          break;
        }
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Dərslər yüklənmədi.');
    } finally {
      setLoading(false);
    }
  }, [moduleId]);

  useEffect(() => {
    void loadLessons();
  }, [loadLessons]);

  const effectiveCourseId = parentCourse?.id ?? stateCourseId ?? '';

  const openCreateModal = () => {
    setEditingLesson(null);
    setForm({
      course_id: effectiveCourseId,
      module_id: moduleId ?? '',
      title: '',
      slug: '',
      summary: '',
      estimated_minutes: 12,
      sort_order: getNextSortOrder(lessons),
      status: 'published',
    });
    setSlugTouched(false);
    setModalError(null);
    setModalOpen(true);
  };

  const openEditModal = (lesson: LessonItem) => {
    setEditingLesson(lesson);
    setForm({
      course_id: effectiveCourseId,
      module_id: lesson.module_id,
      title: lesson.title,
      slug: lesson.slug,
      summary: lesson.summary ?? '',
      estimated_minutes: lesson.estimated_minutes,
      sort_order: lesson.sort_order,
      status: lesson.status,
    });
    setSlugTouched(true);
    setModalError(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetModId = form.module_id || moduleId;
    if (!targetModId) return;
    setBusy(true);
    setModalError(null);
    try {
      if (editingLesson) {
        const movedModule = targetModId !== editingLesson.module_id;
        await apiRequest(`/api/admin/lessons/${editingLesson.id}`, {
          method: 'PATCH',
          body: {
            ...(movedModule ? { module_id: targetModId } : { sort_order: Number(form.sort_order) }),
            title: form.title,
            slug: form.slug,
            summary: form.summary || null,
            estimated_minutes: Number(form.estimated_minutes),
            status: form.status,
          },
        });
        setFeedback(`"${form.title}" dərsi yeniləndi.`);
        showToast({ title: 'Dərs yeniləndi', description: form.title, variant: 'success' });
      } else {
        await apiRequest('/api/admin/lessons', {
          method: 'POST',
          body: {
            module_id: targetModId,
            title: form.title,
            slug: form.slug,
            summary: form.summary || null,
            estimated_minutes: Number(form.estimated_minutes),
            sort_order: Number(form.sort_order),
            status: form.status,
          },
        });
        setFeedback('Yeni dərs əlavə edildi. İndi Kontent Redaktorunda məzmun əlavə edə bilərsiniz.');
        showToast({ title: 'Yeni dərs yaradıldı', description: form.title, variant: 'success' });
      }
      setModalOpen(false);
      setEditingLesson(null);
      await loadLessons();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Əməliyyat uğursuz oldu.');
    } finally {
      setBusy(false);
    }
  };

  const handleReorder = async (index: number, direction: -1 | 1) => {
    if (!moduleId) return;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= lessons.length) return;
    const next = [...lessons];
    const [moved] = next.splice(index, 1);
    if (!moved) return;
    next.splice(targetIdx, 0, moved);

    setBusy(true);
    setError(null);
    try {
      const updated = await apiRequest<LessonItem[]>(
        `/api/admin/modules/${moduleId}/lessons/reorder`,
        {
          method: 'POST',
          body: { ordered_ids: next.map((l) => l.id) },
        },
      );
      setLessons(updated);
      showToast({ title: 'Dərs sırası yeniləndi', variant: 'success' });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Dərs sırası dəyişdirilmədi.');
    } finally {
      setBusy(false);
    }
  };

  const togglePublish = async (lesson: LessonItem) => {
    setBusy(true);
    try {
      const nextStatus: ContentStatus = lesson.is_published ? 'draft' : 'published';
      await apiRequest(`/api/admin/lessons/${lesson.id}`, {
        method: 'PATCH',
        body: { status: nextStatus },
      });
      showToast({
        title: nextStatus === 'published' ? 'Dərs dərc edildi' : 'Dərs qaralamaya keçirildi',
        description: lesson.title,
        variant: 'success',
      });
      await loadLessons();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Status dəyişmədi.');
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    setModalError(null);
    try {
      await apiRequest(`/api/admin/lessons/${deleteTarget.id}`, { method: 'DELETE' });
      showToast({ title: 'Dərs silindi', description: deleteTarget.title, variant: 'info' });
      setDeleteTarget(null);
      await loadLessons();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Dərs silinmədi.');
    } finally {
      setBusy(false);
    }
  };

  const selectedCourseEntry = hierarchy.find((h) => h.course.id === form.course_id);
  const availableModulesForForm = selectedCourseEntry?.modules ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to={effectiveCourseId ? `/admin/courses/${effectiveCourseId}/modules` : '/admin/courses'}
            className="mb-2 inline-flex items-center gap-1 text-xs font-semibold text-[#4338CA] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {parentCourse ? `${parentCourse.title} modullarına qayıt` : 'Modullara qayıt'}
          </Link>
          <h1 className="font-display text-2xl font-extrabold text-[#18181B]">
            Dərs İdarəetməsi{parentModule ? ` — ${parentModule.title}` : ''}
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Modul daxilində dərsləri yaradın, sıralayın, başqa modula köçürün və strukturlaşdırılmış
            Kontent Redaktorunu açın.
          </p>
        </div>
        <Button variant="primary" onClick={openCreateModal}>
          <Plus className="h-4 w-4" />
          Yeni dərs
        </Button>
      </div>

      {feedback && <Alert variant="success">{feedback}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}

      {loading ? (
        <SkeletonListRows rows={4} />
      ) : lessons.length === 0 ? (
        <EmptyState
          title="Bu modulda hələ dərs yoxdur"
          description="İlk dərsi yaratmaq üçün yuxarıdakı düyməyə klikləyin."
        />
      ) : (
        <div className="space-y-3">
          {lessons.map((lesson, index) => (
            <Card key={lesson.id}>
              <CardContent className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-zinc-100 px-2 py-0.5 text-xs font-bold text-zinc-700">
                      #{lesson.sort_order}
                    </span>
                    <h2 className="font-display text-base font-bold text-[#18181B]">
                      {lesson.title}
                    </h2>
                    <Badge variant={lesson.is_published ? 'success' : 'amber'}>
                      {formatContentStatusAz(lesson.status)}
                    </Badge>
                  </div>
                  {lesson.summary && <p className="text-sm text-zinc-600">{lesson.summary}</p>}
                  <p className="text-xs text-zinc-400">
                    Slug: <code>{lesson.slug}</code> • Təxmini müddət: {lesson.estimated_minutes} dəq
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                  <Button
                    variant="ghost"
                    size="sm"
                    title="Yuxarı qaldır"
                    disabled={busy || index === 0}
                    onClick={() => void handleReorder(index, -1)}
                  >
                    <ArrowUp className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    title="Aşağı endir"
                    disabled={busy || index === lessons.length - 1}
                    onClick={() => void handleReorder(index, 1)}
                  >
                    <ArrowDown className="h-4 w-4" />
                  </Button>
                  <ButtonLink to={`/admin/lessons/${lesson.id}/editor`} variant="primary" size="sm">
                    <Edit3 className="h-4 w-4" />
                    Kontent Redaktoru
                  </ButtonLink>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={busy}
                    onClick={() => openEditModal(lesson)}
                  >
                    <Pencil className="h-4 w-4" />
                    Ayarlar
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={busy}
                    onClick={() => void togglePublish(lesson)}
                  >
                    {lesson.is_published ? 'Qaralama et' : 'Dərc et'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                    disabled={busy}
                    onClick={() => {
                      setDeleteTarget(lesson);
                      setModalError(null);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Create / Edit Lesson Modal */}
      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setModalError(null);
        }}
        title={editingLesson ? `Dərsi redaktə et: ${editingLesson.title}` : 'Yeni dərs yarat'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {modalError && <Alert variant="error">{modalError}</Alert>}

          {hierarchy.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              <Select
                label="Aid olduğu kurs"
                value={form.course_id}
                onChange={(e) => {
                  const nextCid = e.target.value;
                  const firstMod =
                    hierarchy.find((h) => h.course.id === nextCid)?.modules[0]?.id ?? '';
                  setForm((p) => ({ ...p, course_id: nextCid, module_id: firstMod }));
                }}
              >
                {hierarchy.map((h) => (
                  <option key={h.course.id} value={h.course.id}>
                    {h.course.title}
                  </option>
                ))}
              </Select>
              <Select
                label="Aid olduğu modul"
                value={form.module_id}
                onChange={(e) => setForm((p) => ({ ...p, module_id: e.target.value }))}
              >
                {availableModulesForForm.map((m) => (
                  <option key={m.id} value={m.id}>
                    #{m.sort_order} {m.title}
                  </option>
                ))}
              </Select>
            </div>
          )}

          <Input
            label="Dərsin adı"
            required
            value={form.title}
            onChange={(e) => {
              const title = e.target.value;
              setForm((p) => ({
                ...p,
                title,
                slug: slugTouched ? p.slug : slugifyAz(title),
              }));
            }}
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <Input
              label="URL Slug"
              required
              placeholder="funksiyalar-giris"
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true);
                setForm((p) => ({ ...p, slug: e.target.value }));
              }}
            />
            <Input
              label="Müddət (dəq)"
              type="number"
              min={1}
              max={300}
              value={form.estimated_minutes}
              onChange={(e) => setForm((p) => ({ ...p, estimated_minutes: Number(e.target.value) }))}
            />
            <Input
              label="Sıra"
              type="number"
              min={0}
              value={form.sort_order}
              onChange={(e) => setForm((p) => ({ ...p, sort_order: Number(e.target.value) }))}
            />
          </div>
          <Textarea
            label="Dərsin qısa təsviri / xülasəsi"
            rows={2}
            value={form.summary}
            onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
          />
          <Select
            label="Status"
            value={form.status}
            onChange={(e) => setForm((p) => ({ ...p, status: e.target.value as ContentStatus }))}
          >
            <option value="published">Dərc olunub</option>
            <option value="draft">Qaralama</option>
            <option value="archived">Arxivlənib</option>
          </Select>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Ləğv et
            </Button>
            <Button type="submit" variant="primary" isLoading={busy}>
              {editingLesson ? 'Dəyişiklikləri saxla' : 'Dərsi yarat'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Lesson Confirmation Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => {
          setDeleteTarget(null);
          setModalError(null);
        }}
        title="Dərsi sil"
        description={deleteTarget?.title ?? ''}
      >
        <div className="space-y-4">
          {modalError && <Alert variant="error">{modalError}</Alert>}
          <Alert variant="warning">
            Bu dərsi və ona aid bütün kontent bloklarını, məşqləri və quizləri silmək istədiyinizə
            əminsiniz? Tələbə irəliləyişi olan dərslər qorunur və yalnız qaralamaya/arxivə keçirilə
            bilər.
          </Alert>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              Ləğv et
            </Button>
            <Button variant="danger" isLoading={busy} onClick={handleConfirmDelete}>
              Bəli, dərsi sil
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
