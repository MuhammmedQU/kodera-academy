import { useCallback, useEffect, useState, type ChangeEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Code2,
  Eye,
  EyeOff,
  HelpCircle,
  Layers,
  Pencil,
  Plus,
  Settings2,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  AdminLessonEditorPayload,
  AdminQuiz,
  ContentBlockType,
  ContentStatus,
  LessonContentBlock,
  PublicExercise,
  QuizQuestionType,
} from '@shared/types/domain';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Modal,
  Select,
  Spinner,
  Textarea,
  useToast,
} from '@/components/ui';
import { LessonContentRenderer } from '@/features/lessons/LessonContentRenderer';
import type { PythonRunOutcome } from '@/features/lessons/ExerciseBlock';
import { runPythonExercise } from '@/features/python-runner/pythonRunner';
import { apiRequest, ApiError } from '@/lib/apiClient';
import { formatContentStatusAz } from '@/lib/formatters';

const BLOCK_TYPE_LABELS: Record<ContentBlockType, string> = {
  heading: 'Başlıq (H2 / H3)',
  paragraph: 'İzah / Hədəflər / Resurs keçidləri',
  image: 'Şəkil / Diaqram',
  code: 'Kod bloku',
  explanation: 'Sətir-sətir izah / İcra axını / Gizli həll',
  example: 'Real həyat analogiyası və Nümunə',
  note: 'Vacib qeyd / İlkin tələblər',
  warning: 'Tez-tez edilən xəta və Düzəliş',
  exercise: 'İnteraktiv kod məşqi',
  quiz: 'Bilik yoxlaması (Quiz)',
  summary: 'Dərsin xülasəsi və Tamamlama meyarları',
};

interface TestCaseDraft {
  label: string;
  stdin_input: string;
  expected_stdout: string;
  assertion_code: string;
  is_hidden: boolean;
}

interface QuizQuestionDraft {
  question_type: QuizQuestionType;
  prompt: string;
  code_snippet: string;
  explanation: string;
  points: number;
  options: Array<{ option_text: string; is_correct: boolean }>;
}

const DEFAULT_TEST_CASE: TestCaseDraft = {
  label: 'Əsas çıxış yoxlaması',
  stdin_input: '',
  expected_stdout: '',
  assertion_code: '',
  is_hidden: false,
};

const DEFAULT_QUIZ_QUESTION: QuizQuestionDraft = {
  question_type: 'single_choice',
  prompt: '',
  code_snippet: '',
  explanation: '',
  points: 1,
  options: [
    { option_text: '', is_correct: true },
    { option_text: '', is_correct: false },
    { option_text: '', is_correct: false },
  ],
};

function asString(v: unknown): string {
  return typeof v === 'string' ? v : '';
}

function asStringArray(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(new Error('Fayl oxunmadı.'));
    reader.readAsDataURL(file);
  });
}

export function AdminLessonEditorPage() {
  const { showToast } = useToast();
  const { lessonId } = useParams<{ lessonId: string }>();
  const [data, setData] = useState<AdminLessonEditorPayload | null>(null);
  const [activeTab, setActiveTab] = useState<'blocks' | 'exercises' | 'quizzes' | 'preview'>(
    'blocks',
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Lesson Metadata Edit Modal
  const [metaModalOpen, setMetaModalOpen] = useState(false);
  const [metaForm, setMetaForm] = useState({
    course_id: '',
    module_id: '',
    title: '',
    slug: '',
    summary: '',
    estimated_minutes: 12,
    status: 'published' as ContentStatus,
  });

  // Add / Edit Block Modal State
  const [blockModal, setBlockModal] = useState(false);
  const [editingBlock, setEditingBlock] = useState<LessonContentBlock | null>(null);
  const [blockType, setBlockType] = useState<ContentBlockType>('paragraph');
  const [blockTitle, setBlockTitle] = useState('');
  const [blockText, setBlockText] = useState('');
  const [blockObjectives, setBlockObjectives] = useState('');
  const [blockPrerequisites, setBlockPrerequisites] = useState('');
  const [blockLinksText, setBlockLinksText] = useState('');
  const [blockVideoUrl, setBlockVideoUrl] = useState('');
  const [blockVideoTitle, setBlockVideoTitle] = useState('');
  const [blockResourceUrl, setBlockResourceUrl] = useState('');
  const [blockResourceLabel, setBlockResourceLabel] = useState('');
  const [blockCode, setBlockCode] = useState('');
  const [blockLanguage, setBlockLanguage] = useState('python');
  const [blockFilename, setBlockFilename] = useState('example.py');
  const [blockExpectedOut, setBlockExpectedOut] = useState('');
  const [blockHighlightLines, setBlockHighlightLines] = useState('');
  const [blockStepsText, setBlockStepsText] = useState('');
  const [blockRevealTitle, setBlockRevealTitle] = useState('');
  const [blockRevealCode, setBlockRevealCode] = useState('');
  const [blockRevealExplanation, setBlockRevealExplanation] = useState('');
  const [blockWhyMistake, setBlockWhyMistake] = useState('');
  const [blockCorrectedCode, setBlockCorrectedCode] = useState('');
  const [blockCompletionCriteria, setBlockCompletionCriteria] = useState('');
  const [blockExtra, setBlockExtra] = useState('');
  const [blockHeadingLevel, setBlockHeadingLevel] = useState<2 | 3>(2);
  const [blockImageUrl, setBlockImageUrl] = useState('');
  const [blockImageAlt, setBlockImageAlt] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [selectedExerciseId, setSelectedExerciseId] = useState('');
  const [selectedQuizId, setSelectedQuizId] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<LessonContentBlock | null>(null);

  // Exercise Create / Edit / Delete State
  const [exerciseModal, setExerciseModal] = useState(false);
  const [editingExerciseId, setEditingExerciseId] = useState<string | null>(null);
  const [deleteExerciseTarget, setDeleteExerciseTarget] = useState<PublicExercise | null>(null);
  const [exForm, setExForm] = useState({
    title: '',
    instructions: '',
    programming_language: 'python',
    starter_code: '# Kodunuzu bura yazın\n',
    solution_code: '',
    hintsText: '',
    execution_mode: 'pyodide_worker' as 'pyodide_worker' | 'sqlite_worker' | 'static_review',
    time_limit_ms: 3000,
    autoAttachBlock: true,
    testCases: [{ ...DEFAULT_TEST_CASE }] as TestCaseDraft[],
  });

  // Quiz Create / Edit / Delete State
  const [quizModal, setQuizModal] = useState(false);
  const [editingQuizId, setEditingQuizId] = useState<string | null>(null);
  const [deleteQuizTarget, setDeleteQuizTarget] = useState<AdminQuiz | null>(null);
  const [qzForm, setQzForm] = useState({
    title: '',
    description: '',
    passing_score_percent: 70,
    max_attempts: '' as string | number,
    autoAttachBlock: true,
    questions: [{ ...DEFAULT_QUIZ_QUESTION }] as QuizQuestionDraft[],
  });

  const nextSortOrder = (blocks: LessonContentBlock[]) =>
    Math.max(0, ...blocks.map((b) => b.sort_order)) + 1;

  const loadEditor = useCallback(async () => {
    if (!lessonId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await apiRequest<AdminLessonEditorPayload>(
        `/api/admin/lessons/${lessonId}/editor`,
      );
      setData(res);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Redaktor məlumatı yüklənmədi.');
    } finally {
      setLoading(false);
    }
  }, [lessonId]);

  useEffect(() => {
    void loadEditor();
  }, [loadEditor]);

  const openMetaModal = () => {
    if (!data) return;
    setMetaForm({
      course_id: data.course?.id ?? data.all_courses?.[0]?.id ?? '',
      module_id: data.lesson.module_id,
      title: data.lesson.title,
      slug: data.lesson.slug,
      summary: data.lesson.summary ?? '',
      estimated_minutes: data.lesson.estimated_minutes,
      status: data.lesson.status,
    });
    setModalError(null);
    setMetaModalOpen(true);
  };

  const handleSaveMetadata = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data) return;
    setBusy(true);
    setModalError(null);
    try {
      await apiRequest(`/api/admin/lessons/${data.lesson.id}`, {
        method: 'PATCH',
        body: {
          ...(metaForm.module_id && metaForm.module_id !== data.lesson.module_id
            ? { module_id: metaForm.module_id }
            : {}),
          title: metaForm.title,
          slug: metaForm.slug,
          summary: metaForm.summary.trim() || null,
          estimated_minutes: Number(metaForm.estimated_minutes),
          status: metaForm.status,
        },
      });
      setMetaModalOpen(false);
      showToast({ title: 'Dərs məlumatları yeniləndi', variant: 'success' });
      await loadEditor();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Dərs məlumatları saxlanmadı.');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleLessonPublish = async () => {
    if (!data) return;
    setBusy(true);
    setError(null);
    try {
      const nextStatus: ContentStatus = data.lesson.is_published ? 'draft' : 'published';
      await apiRequest(`/api/admin/lessons/${data.lesson.id}`, {
        method: 'PATCH',
        body: { status: nextStatus },
      });
      showToast({
        title: nextStatus === 'published' ? 'Dərs dərc edildi' : 'Dərs qaralama kimi saxlanıldı',
        variant: 'success',
      });
      await loadEditor();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Status dəyişdirilmədi.');
    } finally {
      setBusy(false);
    }
  };

  const resetBlockForm = () => {
    setEditingBlock(null);
    setBlockType('paragraph');
    setBlockTitle('');
    setBlockText('');
    setBlockObjectives('');
    setBlockPrerequisites('');
    setBlockLinksText('');
    setBlockVideoUrl('');
    setBlockVideoTitle('');
    setBlockResourceUrl('');
    setBlockResourceLabel('');
    setBlockCode('');
    setBlockLanguage('python');
    setBlockFilename('example.py');
    setBlockExpectedOut('');
    setBlockHighlightLines('');
    setBlockStepsText('');
    setBlockRevealTitle('');
    setBlockRevealCode('');
    setBlockRevealExplanation('');
    setBlockWhyMistake('');
    setBlockCorrectedCode('');
    setBlockCompletionCriteria('');
    setBlockExtra('');
    setBlockHeadingLevel(2);
    setBlockImageUrl('');
    setBlockImageAlt('');
    setSelectedExerciseId('');
    setSelectedQuizId('');
    setModalError(null);
  };

  const openPresetBlock = (
    preset: 'objectives' | 'analogy' | 'walkthrough' | 'mistake' | 'challenge' | 'summary',
  ) => {
    resetBlockForm();
    if (preset === 'objectives') {
      setBlockType('paragraph');
      setBlockTitle('Niyə bu mövzunu öyrənirik?');
      setBlockText('Real proqramlaşdırmada bu anlayışın nə üçün vacib olduğunu qısa izah edin...');
      setBlockObjectives('Birinci öyrənmə hədəfi\nİkinci öyrənmə hədəfi');
      setBlockPrerequisites('Əvvəlki dərsin əsas anlayışları');
    } else if (preset === 'analogy') {
      setBlockType('example');
      setBlockTitle('Gündəlik həyatdan bənzətmə (Analogiya)');
      setBlockText('Real həyat nümunəsi ilə sadə dildə izah edin...');
    } else if (preset === 'walkthrough') {
      setBlockType('explanation');
      setBlockTitle('Sətir-sətir izah və İcra addımları');
      setBlockStepsText('1 | 1-ci sətirdə nə baş verir\n2 | 2-ci sətirdə nəticə necə hesablanır');
    } else if (preset === 'mistake') {
      setBlockType('warning');
      setBlockTitle('Yeni başlayanların ən çox etdiyi xəta');
      setBlockText('Bu xətanın necə yarandığını qeyd edin.');
    } else if (preset === 'challenge') {
      setBlockType('explanation');
      setBlockTitle('Müstəqil Düşüncə Tapşırığı (Challenge)');
      setBlockText(
        'Əvvəlcə aşağıdakı məsələni özünüz həll etməyə çalışın. Yalnız cəhd etdikdən sonra nümunə həlli açın.',
      );
      setBlockRevealTitle('Nümunə həlli və izahı göstər');
    } else if (preset === 'summary') {
      setBlockType('summary');
      setBlockTitle('Dərsin Xülasəsi');
    }
    setBlockModal(true);
  };

  const openEditBlockModal = (block: LessonContentBlock) => {
    resetBlockForm();
    const c = block.content;
    setEditingBlock(block);
    setBlockType(block.block_type);
    setBlockTitle(block.title ?? '');

    if (block.block_type === 'heading') {
      setBlockHeadingLevel(c.level === 3 ? 3 : 2);
      setBlockText(asString(c.text));
    } else if (block.block_type === 'paragraph') {
      setBlockText(asString(c.text));
      setBlockObjectives(asStringArray(c.objectives).join('\n'));
      setBlockPrerequisites(asStringArray(c.prerequisites).join('\n'));
      setBlockVideoUrl(asString(c.video_url));
      setBlockVideoTitle(asString(c.video_title));
      setBlockResourceUrl(asString(c.resource_url));
      setBlockResourceLabel(asString(c.resource_label));
      const links = Array.isArray(c.links)
        ? (c.links as Array<{ label?: string; url?: string }>)
            .filter((l) => l.label && l.url)
            .map((l) => `${l.label} | ${l.url}`)
            .join('\n')
        : '';
      setBlockLinksText(links);
    } else if (block.block_type === 'code') {
      setBlockLanguage(asString(c.language) || 'python');
      setBlockFilename(asString(c.filename) || 'example.py');
      setBlockCode(asString(c.code));
      setBlockExpectedOut(asString(c.expected_output));
      setBlockHighlightLines(
        Array.isArray(c.highlight_lines) ? c.highlight_lines.join(', ') : '',
      );
    } else if (block.block_type === 'image') {
      setBlockImageUrl(asString(c.url || c.storage_path));
      setBlockImageAlt(asString(c.alt));
      setBlockText(asString(c.caption));
    } else if (block.block_type === 'explanation') {
      setBlockText(asString(c.text));
      const steps = Array.isArray(c.steps)
        ? (c.steps as Array<{ line?: number | string; note?: string }>)
            .map((s, idx) => `${s.line ?? idx + 1} | ${s.note ?? ''}`)
            .join('\n')
        : '';
      setBlockStepsText(steps);
      setBlockRevealTitle(asString(c.reveal_title));
      setBlockRevealCode(asString(c.reveal_code));
      setBlockRevealExplanation(asString(c.reveal_explanation));
    } else if (block.block_type === 'example') {
      setBlockText(asString(c.scenario));
      setBlockLanguage(asString(c.language) || 'python');
      setBlockCode(asString(c.code));
      setBlockExpectedOut(asString(c.expected_output));
      setBlockExtra(asString(c.walkthrough));
    } else if (block.block_type === 'warning') {
      setBlockText(asString(c.text));
      setBlockCode(asString(c.common_mistake));
      setBlockWhyMistake(asString(c.why_it_happens));
      setBlockCorrectedCode(asString(c.corrected_code));
    } else if (block.block_type === 'summary') {
      setBlockText(asStringArray(c.key_takeaways).join('\n'));
      setBlockCompletionCriteria(asStringArray(c.completion_criteria).join('\n'));
      setBlockExtra(asString(c.next_step_hint));
    } else {
      setBlockText(asString(c.text));
    }
    setBlockModal(true);
  };

  const handleUploadLessonImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingImage(true);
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
      setBlockImageUrl(res.url);
      showToast({ title: 'Şəkil Storage-a yükləndi', variant: 'success' });
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Şəkil yüklənmədi.');
    } finally {
      setUploadingImage(false);
    }
  };

  const buildBlockContent = (): Record<string, unknown> => {
    if (blockType === 'heading') {
      return { level: blockHeadingLevel, text: blockText };
    }
    if (blockType === 'paragraph') {
      const objectives = blockObjectives
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const prerequisites = blockPrerequisites
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const links = blockLinksText
        .split('\n')
        .map((line) => {
          const [label, url] = line.split('|').map((s) => s?.trim() ?? '');
          return label && url ? { label, url } : null;
        })
        .filter((x): x is { label: string; url: string } => x !== null);
      return {
        text: blockText,
        ...(objectives.length > 0 ? { objectives } : {}),
        ...(prerequisites.length > 0 ? { prerequisites } : {}),
        ...(links.length > 0 ? { links } : {}),
        ...(blockVideoUrl.trim() ? { video_url: blockVideoUrl.trim() } : {}),
        ...(blockVideoTitle.trim() ? { video_title: blockVideoTitle.trim() } : {}),
        ...(blockResourceUrl.trim() ? { resource_url: blockResourceUrl.trim() } : {}),
        ...(blockResourceLabel.trim() ? { resource_label: blockResourceLabel.trim() } : {}),
      };
    }
    if (blockType === 'code') {
      const highlights = blockHighlightLines
        .split(',')
        .map((s) => Number(s.trim()))
        .filter((n) => Number.isInteger(n) && n > 0);
      return {
        language: blockLanguage.trim() || 'python',
        code: blockCode,
        filename: blockFilename.trim() || 'example.py',
        ...(blockExpectedOut.trim() ? { expected_output: blockExpectedOut } : {}),
        ...(highlights.length > 0 ? { highlight_lines: highlights } : {}),
      };
    }
    if (blockType === 'image') {
      return { url: blockImageUrl.trim(), alt: blockImageAlt.trim(), caption: blockText.trim() };
    }
    if (blockType === 'explanation') {
      const steps = blockStepsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
        .map((row, idx) => {
          if (row.includes('|')) {
            const [ln, ...rest] = row.split('|');
            const num = Number(ln?.trim());
            return {
              line: Number.isFinite(num) && num > 0 ? num : idx + 1,
              note: rest.join('|').trim(),
            };
          }
          return { line: idx + 1, note: row };
        });
      return {
        text: blockText,
        ...(steps.length > 0 ? { steps } : {}),
        ...(blockRevealTitle.trim() ? { reveal_title: blockRevealTitle.trim() } : {}),
        ...(blockRevealCode.trim() ? { reveal_code: blockRevealCode } : {}),
        ...(blockRevealExplanation.trim()
          ? { reveal_explanation: blockRevealExplanation.trim() }
          : {}),
      };
    }
    if (blockType === 'example') {
      return {
        scenario: blockText,
        language: blockLanguage.trim() || 'python',
        ...(blockCode.trim() ? { code: blockCode } : {}),
        ...(blockExpectedOut.trim() ? { expected_output: blockExpectedOut } : {}),
        ...(blockExtra.trim() ? { walkthrough: blockExtra } : {}),
      };
    }
    if (blockType === 'warning') {
      return {
        text: blockText,
        ...(blockCode.trim() ? { common_mistake: blockCode } : {}),
        ...(blockWhyMistake.trim() ? { why_it_happens: blockWhyMistake.trim() } : {}),
        ...(blockCorrectedCode.trim() ? { corrected_code: blockCorrectedCode } : {}),
      };
    }
    if (blockType === 'summary') {
      const criteria = blockCompletionCriteria
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      return {
        key_takeaways: blockText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        ...(criteria.length > 0 ? { completion_criteria: criteria } : {}),
        ...(blockExtra.trim() ? { next_step_hint: blockExtra.trim() } : {}),
      };
    }
    if (blockType === 'exercise' || blockType === 'quiz') {
      return { display_mode: 'inline' };
    }
    return { text: blockText };
  };

  const handleSaveBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonId || !data) return;
    setBusy(true);
    setModalError(null);
    try {
      const content = buildBlockContent();
      if (editingBlock) {
        await apiRequest(`/api/admin/blocks/${editingBlock.id}`, {
          method: 'PATCH',
          body: {
            title: blockTitle.trim() || null,
            content:
              editingBlock.block_type === 'exercise' || editingBlock.block_type === 'quiz'
                ? editingBlock.content
                : content,
          },
        });
        setFeedback('Kontent bloku yeniləndi.');
        showToast({ title: 'Kontent bloku yeniləndi', variant: 'success' });
      } else {
        await apiRequest('/api/admin/blocks', {
          method: 'POST',
          body: {
            lesson_id: lessonId,
            locale: data.course?.locale === 'en' ? 'en' : 'az',
            block_type: blockType,
            sort_order: nextSortOrder(data.blocks),
            title: blockTitle.trim() || null,
            content,
            exercise_id: blockType === 'exercise' ? selectedExerciseId || null : null,
            quiz_id: blockType === 'quiz' ? selectedQuizId || null : null,
            is_published: true,
          },
        });
        setFeedback('Yeni kontent bloku dərsə əlavə edildi.');
        showToast({ title: 'Yeni blok əlavə edildi', variant: 'success' });
      }
      setBlockModal(false);
      resetBlockForm();
      await loadEditor();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Blok yadda saxlanmadı.');
    } finally {
      setBusy(false);
    }
  };

  const handleReorderBlocks = async (index: number, direction: -1 | 1) => {
    if (!lessonId || !data) return;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= data.blocks.length) return;
    const next = [...data.blocks];
    const [moved] = next.splice(index, 1);
    if (!moved) return;
    next.splice(targetIdx, 0, moved);

    setBusy(true);
    setError(null);
    try {
      await apiRequest(`/api/admin/lessons/${lessonId}/blocks/reorder`, {
        method: 'POST',
        body: { ordered_ids: next.map((b) => b.id) },
      });
      await loadEditor();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Blok sırası dəyişdirilmədi.');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleBlockVisibility = async (block: LessonContentBlock) => {
    setBusy(true);
    try {
      await apiRequest(`/api/admin/blocks/${block.id}`, {
        method: 'PATCH',
        body: { is_published: !block.is_published },
      });
      await loadEditor();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Blok görünürlüyü yenilənmədi.');
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmDeleteBlock = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    setModalError(null);
    try {
      await apiRequest(`/api/admin/blocks/${deleteTarget.id}`, { method: 'DELETE' });
      setDeleteTarget(null);
      setFeedback('Kontent bloku silindi.');
      showToast({ title: 'Kontent bloku silindi', variant: 'info' });
      await loadEditor();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Blok silinmədi.');
    } finally {
      setBusy(false);
    }
  };

  // --- Exercise CRUD ---
  const openCreateExerciseModal = () => {
    setEditingExerciseId(null);
    setExForm({
      title: '',
      instructions: '',
      programming_language: data?.course?.programming_language || 'python',
      starter_code: '# Kodunuzu bura yazın\n',
      solution_code: '',
      hintsText: '',
      execution_mode: 'pyodide_worker',
      time_limit_ms: 3000,
      autoAttachBlock: true,
      testCases: [{ ...DEFAULT_TEST_CASE }],
    });
    setModalError(null);
    setExerciseModal(true);
  };

  const openEditExerciseModal = (ex: PublicExercise & { solution_code?: string }) => {
    setEditingExerciseId(ex.id);
    setExForm({
      title: ex.title,
      instructions: ex.instructions,
      programming_language: ex.programming_language,
      starter_code: ex.starter_code,
      solution_code: ex.solution_code ?? '',
      hintsText: ex.hints.join('\n'),
      execution_mode: ex.execution_mode,
      time_limit_ms: ex.time_limit_ms,
      autoAttachBlock: false,
      testCases:
        ex.test_cases.length > 0
          ? ex.test_cases.map((tc) => ({
              label: tc.label,
              stdin_input: tc.stdin_input,
              expected_stdout: tc.expected_stdout ?? '',
              assertion_code: tc.assertion_code ?? '',
              is_hidden: tc.is_hidden,
            }))
          : [{ ...DEFAULT_TEST_CASE }],
    });
    setModalError(null);
    setExerciseModal(true);
  };

  const handleSaveExercise = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonId || !data) return;
    setBusy(true);
    setModalError(null);
    try {
      const hints = exForm.hintsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const test_cases = exForm.testCases.map((tc, i) => ({
        label: tc.label.trim() || `Test ${i + 1}`,
        stdin_input: tc.stdin_input,
        expected_stdout: tc.expected_stdout.length > 0 ? tc.expected_stdout : null,
        assertion_code: tc.assertion_code.trim().length > 0 ? tc.assertion_code.trim() : null,
        is_hidden: tc.is_hidden,
        sort_order: i + 1,
      }));

      if (editingExerciseId) {
        await apiRequest(`/api/admin/exercises/${editingExerciseId}`, {
          method: 'PATCH',
          body: {
            title: exForm.title,
            instructions: exForm.instructions,
            programming_language: exForm.programming_language,
            starter_code: exForm.starter_code,
            solution_code: exForm.solution_code,
            hints,
            execution_mode: exForm.execution_mode,
            time_limit_ms: Number(exForm.time_limit_ms) || 3000,
            test_cases,
          },
        });
        showToast({ title: 'Məşq yeniləndi', description: exForm.title, variant: 'success' });
      } else {
        const created = await apiRequest<PublicExercise>('/api/admin/exercises', {
          method: 'POST',
          body: {
            lesson_id: lessonId,
            locale: data.course?.locale === 'en' ? 'en' : 'az',
            title: exForm.title,
            instructions: exForm.instructions,
            programming_language: exForm.programming_language,
            starter_code: exForm.starter_code,
            solution_code: exForm.solution_code,
            hints,
            execution_mode: exForm.execution_mode,
            time_limit_ms: Number(exForm.time_limit_ms) || 3000,
            max_output_chars: 10000,
            status: 'published',
            test_cases,
          },
        });
        if (exForm.autoAttachBlock) {
          await apiRequest('/api/admin/blocks', {
            method: 'POST',
            body: {
              lesson_id: lessonId,
              locale: data.course?.locale === 'en' ? 'en' : 'az',
              block_type: 'exercise',
              sort_order: nextSortOrder(data.blocks),
              title: created.title,
              content: { display_mode: 'inline' },
              exercise_id: created.id,
              quiz_id: null,
              is_published: true,
            },
          });
        }
        showToast({ title: 'Yeni məşq yaradıldı', description: exForm.title, variant: 'success' });
      }

      setExerciseModal(false);
      setEditingExerciseId(null);
      await loadEditor();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Məşq yadda saxlanmadı.');
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmDeleteExercise = async () => {
    if (!deleteExerciseTarget) return;
    setBusy(true);
    setModalError(null);
    try {
      await apiRequest(`/api/admin/exercises/${deleteExerciseTarget.id}`, { method: 'DELETE' });
      showToast({ title: 'Məşq silindi', description: deleteExerciseTarget.title, variant: 'info' });
      setDeleteExerciseTarget(null);
      await loadEditor();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Məşq silinmədi.');
    } finally {
      setBusy(false);
    }
  };

  // --- Quiz CRUD ---
  const openCreateQuizModal = () => {
    setEditingQuizId(null);
    setQzForm({
      title: '',
      description: '',
      passing_score_percent: 70,
      max_attempts: '',
      autoAttachBlock: true,
      questions: [
        {
          ...DEFAULT_QUIZ_QUESTION,
          options: DEFAULT_QUIZ_QUESTION.options.map((o) => ({ ...o })),
        },
      ],
    });
    setModalError(null);
    setQuizModal(true);
  };

  const openEditQuizModal = (qz: AdminQuiz) => {
    setEditingQuizId(qz.id);
    setQzForm({
      title: qz.title,
      description: qz.description ?? '',
      passing_score_percent: qz.passing_score_percent,
      max_attempts: qz.max_attempts ?? '',
      autoAttachBlock: false,
      questions:
        qz.questions.length > 0
          ? qz.questions.map((q) => ({
              question_type: q.question_type,
              prompt: q.prompt,
              code_snippet: q.code_snippet ?? '',
              explanation: q.explanation ?? '',
              points: q.points,
              options: q.options.map((o) => ({
                option_text: o.option_text,
                is_correct: o.is_correct,
              })),
            }))
          : [
              {
                ...DEFAULT_QUIZ_QUESTION,
                options: DEFAULT_QUIZ_QUESTION.options.map((o) => ({ ...o })),
              },
            ],
    });
    setModalError(null);
    setQuizModal(true);
  };

  const handleSaveQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonId || !data) return;
    setBusy(true);
    setModalError(null);
    try {
      const questions = qzForm.questions.map((q, qi) => ({
        question_type: q.question_type,
        prompt: q.prompt.trim(),
        code_snippet: q.code_snippet.trim() || null,
        code_language: q.code_snippet.trim() ? 'python' : null,
        explanation: q.explanation.trim() || null,
        points: Math.max(1, Number(q.points) || 1),
        sort_order: qi + 1,
        options: q.options
          .filter((o) => o.option_text.trim().length > 0)
          .map((o, oi) => ({
            option_text: o.option_text.trim(),
            is_correct: o.is_correct,
            sort_order: oi + 1,
          })),
      }));

      const maxAttemptsVal =
        qzForm.max_attempts === '' || Number(qzForm.max_attempts) <= 0
          ? null
          : Number(qzForm.max_attempts);

      if (editingQuizId) {
        await apiRequest(`/api/admin/quizzes/${editingQuizId}`, {
          method: 'PATCH',
          body: {
            title: qzForm.title,
            description: qzForm.description.trim() || null,
            passing_score_percent: Number(qzForm.passing_score_percent),
            max_attempts: maxAttemptsVal,
            questions,
          },
        });
        showToast({ title: 'Quiz yeniləndi', description: qzForm.title, variant: 'success' });
      } else {
        const created = await apiRequest<AdminQuiz>('/api/admin/quizzes', {
          method: 'POST',
          body: {
            lesson_id: lessonId,
            locale: data.course?.locale === 'en' ? 'en' : 'az',
            title: qzForm.title,
            description: qzForm.description.trim() || null,
            passing_score_percent: Number(qzForm.passing_score_percent),
            max_attempts: maxAttemptsVal,
            status: 'published',
            questions,
          },
        });
        if (qzForm.autoAttachBlock) {
          await apiRequest('/api/admin/blocks', {
            method: 'POST',
            body: {
              lesson_id: lessonId,
              locale: data.course?.locale === 'en' ? 'en' : 'az',
              block_type: 'quiz',
              sort_order: nextSortOrder(data.blocks),
              title: created.title,
              content: { display_mode: 'inline' },
              exercise_id: null,
              quiz_id: created.id,
              is_published: true,
            },
          });
        }
        showToast({ title: 'Yeni quiz yaradıldı', description: qzForm.title, variant: 'success' });
      }

      setQuizModal(false);
      setEditingQuizId(null);
      await loadEditor();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Quiz yadda saxlanmadı.');
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmDeleteQuiz = async () => {
    if (!deleteQuizTarget) return;
    setBusy(true);
    setModalError(null);
    try {
      await apiRequest(`/api/admin/quizzes/${deleteQuizTarget.id}`, { method: 'DELETE' });
      showToast({ title: 'Quiz silindi', description: deleteQuizTarget.title, variant: 'info' });
      setDeleteQuizTarget(null);
      await loadEditor();
    } catch (err) {
      setModalError(err instanceof ApiError ? err.message : 'Quiz silinmədi.');
    } finally {
      setBusy(false);
    }
  };

  const handlePreviewRunPython = useCallback(
    (code: string, exercise: PublicExercise, onStatus?: (stage: string) => void): Promise<PythonRunOutcome> =>
      runPythonExercise(code, exercise, onStatus),
    [],
  );

  if (loading) return <Spinner label="Dərs redaktoru yüklənir..." />;
  if (!data) return <Alert variant="error">{error || 'Dərs tapılmadı.'}</Alert>;

  const metaCourseEntry = data.all_courses?.find((c) => c.id === metaForm.course_id);

  return (
    <div className="space-y-6">
      {/* Header & Lesson Controls */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4338CA]">
            <Link
              to={`/admin/modules/${data.lesson.module_id}/lessons`}
              state={{ courseId: data.course?.id }}
              className="inline-flex items-center gap-1 hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {data.module ? data.module.title : 'Dərslərə qayıt'}
            </Link>
            {data.course && <span className="text-zinc-400">• {data.course.title}</span>}
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-2xl font-extrabold text-[#18181B]">
              {data.lesson.title}
            </h1>
            <Badge variant={data.lesson.is_published ? 'success' : 'amber'}>
              {formatContentStatusAz(data.lesson.status)}
            </Badge>
            <Badge variant="neutral">{data.lesson.estimated_minutes} dəq</Badge>
          </div>
          <p className="text-sm text-zinc-600">
            {data.lesson.summary ||
              'Strukturlaşdırılmış dərs blokları, interaktiv Python məşqləri, quizlər və canlı tələbə önizləməsi.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={openMetaModal}>
            <Settings2 className="h-4 w-4" />
            Dərs ayarları
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={busy}
            onClick={() => void handleToggleLessonPublish()}
          >
            {data.lesson.is_published ? (
              <>
                <EyeOff className="h-4 w-4" /> Qaralama et
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" /> Dərc et
              </>
            )}
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              resetBlockForm();
              setBlockModal(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Blok əlavə et
          </Button>
        </div>
      </div>

      {feedback && <Alert variant="success">{feedback}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}

      {/* Studio Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Dərs redaktoru rejimləri">
          <Button
            variant={activeTab === 'blocks' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('blocks')}
          >
            <Layers className="h-4 w-4" />
            Kontent Blokları ({data.blocks.length})
          </Button>
          <Button
            variant={activeTab === 'exercises' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('exercises')}
          >
            <Code2 className="h-4 w-4" />
            Məşqlər ({data.exercises.length})
          </Button>
          <Button
            variant={activeTab === 'quizzes' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('quizzes')}
          >
            <HelpCircle className="h-4 w-4" />
            Quizlər ({data.quizzes.length})
          </Button>
          <Button
            variant={activeTab === 'preview' ? 'accent' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('preview')}
          >
            <Eye className="h-4 w-4" />
            Tələbə Önizləməsi
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={openCreateExerciseModal}>
            <Code2 className="h-4 w-4" />
            Yeni məşq
          </Button>
          <Button variant="outline" size="sm" onClick={openCreateQuizModal}>
            <HelpCircle className="h-4 w-4" />
            Yeni quiz
          </Button>
        </div>
      </div>

      {/* TAB 1: STRUCTURED CONTENT BLOCKS */}
      {activeTab === 'blocks' && (
        <div className="space-y-4">
          <Card className="bg-[#FAFAF9]">
            <CardContent className="flex flex-wrap items-center gap-2 p-3.5 text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-[#18181B]">
                <Sparkles className="h-4 w-4 text-[#4338CA]" />
                Sürətli Pedaqoji Şablonlar:
              </span>
              <Button variant="outline" size="sm" onClick={() => openPresetBlock('objectives')}>
                + Məqsəd və Hədəflər
              </Button>
              <Button variant="outline" size="sm" onClick={() => openPresetBlock('analogy')}>
                + Real həyat analogiyası
              </Button>
              <Button variant="outline" size="sm" onClick={() => openPresetBlock('walkthrough')}>
                + Sətir-sətir izah
              </Button>
              <Button variant="outline" size="sm" onClick={() => openPresetBlock('mistake')}>
                + Tipik xəta və Düzəliş
              </Button>
              <Button variant="outline" size="sm" onClick={() => openPresetBlock('challenge')}>
                + Challenge (Gizli həll)
              </Button>
              <Button variant="outline" size="sm" onClick={() => openPresetBlock('summary')}>
                + Xülasə və Meyarlar
              </Button>
            </CardContent>
          </Card>

          {data.blocks.length === 0 ? (
            <EmptyState
              icon={<Layers className="h-6 w-6" />}
              title="Bu dərsdə hələ kontent bloku yoxdur"
              description="Yuxarıdakı pedaqoji şablonlardan və ya 'Blok əlavə et' düyməsindən istifadə edərək dərsi qurun."
            />
          ) : (
            <div className="space-y-3">
              {data.blocks.map((block, index) => {
                const c = block.content;
                const previewSummary =
                  asString(c.text) ||
                  asString(c.code) ||
                  asString(c.scenario) ||
                  asStringArray(c.key_takeaways).join(' • ') ||
                  (block.exercise ? `Məşq: ${block.exercise.title}` : '') ||
                  (block.quiz ? `Quiz: ${block.quiz.title}` : '') ||
                  asString(c.url);

                return (
                  <Card key={block.id} className={!block.is_published ? 'opacity-65' : ''}>
                    <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 py-3.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-bold">
                          #{block.sort_order}
                        </span>
                        <Badge variant="brand">{BLOCK_TYPE_LABELS[block.block_type]}</Badge>
                        {!block.is_published && <Badge variant="amber">Gizli</Badge>}
                        {block.title && <CardTitle className="text-sm">{block.title}</CardTitle>}
                      </div>
                      <div className="flex flex-wrap items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          title="Yuxarı"
                          disabled={busy || index === 0}
                          onClick={() => void handleReorderBlocks(index, -1)}
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          title="Aşağı"
                          disabled={busy || index === data.blocks.length - 1}
                          onClick={() => void handleReorderBlocks(index, 1)}
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={busy}
                          onClick={() => void handleToggleBlockVisibility(block)}
                        >
                          {block.is_published ? 'Gizlət' : 'Göstər'}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={busy}
                          onClick={() => openEditBlockModal(block)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Redaktə
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:bg-red-50 hover:text-red-700"
                          disabled={busy}
                          onClick={() => {
                            setDeleteTarget(block);
                            setModalError(null);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    {previewSummary && (
                      <CardContent className="pt-0">
                        <div className="line-clamp-3 rounded-xl bg-[#FAFAF9] px-3.5 py-2.5 text-xs whitespace-pre-line text-zinc-700">
                          {previewSummary}
                        </div>
                      </CardContent>
                    )}
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: EXERCISES MANAGER */}
      {activeTab === 'exercises' && (
        <div className="space-y-4">
          {data.exercises.length === 0 ? (
            <EmptyState
              icon={<Code2 className="h-6 w-6" />}
              title="Bu dərsdə hələ interaktiv məşq yoxdur"
              description="Tələbələrin brauzerdə kod yazıb avtomatik testlərlə yoxlaması üçün məşq yaradın."
              action={
                <Button variant="primary" size="sm" onClick={openCreateExerciseModal}>
                  <Plus className="h-4 w-4" />
                  İlk məşqi yarat
                </Button>
              }
            />
          ) : (
            <div className="space-y-3">
              {data.exercises.map((ex) => (
                <Card key={ex.id}>
                  <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-bold text-[#18181B]">
                          {ex.title}
                        </h3>
                        <Badge variant="amber">{ex.programming_language.toUpperCase()}</Badge>
                        <Badge variant="neutral">{ex.test_cases.length} test halı</Badge>
                        {ex.hints.length > 0 && (
                          <Badge variant="brand">{ex.hints.length} ipucu</Badge>
                        )}
                      </div>
                      <p className="text-sm text-zinc-600">{ex.instructions}</p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditExerciseModal(ex)}
                      >
                        <Pencil className="h-4 w-4" />
                        Redaktə
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:bg-red-50"
                        onClick={() => {
                          setDeleteExerciseTarget(ex);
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
        </div>
      )}

      {/* TAB 3: QUIZZES MANAGER */}
      {activeTab === 'quizzes' && (
        <div className="space-y-4">
          {data.quizzes.length === 0 ? (
            <EmptyState
              icon={<HelpCircle className="h-6 w-6" />}
              title="Bu dərsdə hələ bilik yoxlaması (quiz) yoxdur"
              description="Çoxsualı bilik yoxlaması yaradaraq tələbələrin anlayışını yoxlayın."
              action={
                <Button variant="primary" size="sm" onClick={openCreateQuizModal}>
                  <Plus className="h-4 w-4" />
                  İlk quiz-i yarat
                </Button>
              }
            />
          ) : (
            <div className="space-y-3">
              {data.quizzes.map((qz) => (
                <Card key={qz.id}>
                  <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-bold text-[#18181B]">
                          {qz.title}
                        </h3>
                        <Badge variant="brand">{qz.questions.length} sual</Badge>
                        <Badge variant="neutral">Keçid: {qz.passing_score_percent}%</Badge>
                      </div>
                      {qz.description && <p className="text-sm text-zinc-600">{qz.description}</p>}
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <Button variant="outline" size="sm" onClick={() => openEditQuizModal(qz)}>
                        <Pencil className="h-4 w-4" />
                        Redaktə
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:bg-red-50"
                        onClick={() => {
                          setDeleteQuizTarget(qz);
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
        </div>
      )}

      {/* TAB 4: LIVE STUDENT PREVIEW */}
      {activeTab === 'preview' && (
        <div className="mx-auto max-w-4xl space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8">
          <Alert variant="info" title="Tələbə Önizləmə Rejimi">
            Tələbənin bu dərsi açdıqda görəcəyi dəqiq görünüşdür. Python məşqlərini elə buradaca işə
            salıb yoxlaya bilərsiniz.
          </Alert>
          <div className="border-b border-zinc-200 pb-4">
            <h2 className="font-display text-2xl font-extrabold text-[#18181B] sm:text-3xl">
              {data.lesson.title}
            </h2>
            {data.lesson.summary && (
              <p className="mt-2 text-sm text-zinc-600">{data.lesson.summary}</p>
            )}
          </div>
          <LessonContentRenderer
            blocks={data.blocks.filter((b) => b.is_published)}
            canTrackStudentActions={false}
            onRunPython={handlePreviewRunPython}
          />
        </div>
      )}

      {/* Lesson Metadata Modal */}
      <Modal
        open={metaModalOpen}
        onClose={() => setMetaModalOpen(false)}
        title="Dərs məlumatlarını və modulunu yenilə"
      >
        <form onSubmit={handleSaveMetadata} className="space-y-4">
          {modalError && <Alert variant="error">{modalError}</Alert>}
          {data.all_courses && data.all_courses.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              <Select
                label="Kurs"
                value={metaForm.course_id}
                onChange={(e) => {
                  const cid = e.target.value;
                  const firstMid =
                    data.all_courses?.find((c) => c.id === cid)?.modules[0]?.id ?? '';
                  setMetaForm((p) => ({ ...p, course_id: cid, module_id: firstMid }));
                }}
              >
                {data.all_courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </Select>
              <Select
                label="Modul"
                value={metaForm.module_id}
                onChange={(e) => setMetaForm((p) => ({ ...p, module_id: e.target.value }))}
              >
                {(metaCourseEntry?.modules ?? []).map((m) => (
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
            value={metaForm.title}
            onChange={(e) => setMetaForm((p) => ({ ...p, title: e.target.value }))}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <Input
              label="URL Slug"
              required
              value={metaForm.slug}
              onChange={(e) => setMetaForm((p) => ({ ...p, slug: e.target.value }))}
            />
            <Input
              label="Təxmini müddət (dəq)"
              type="number"
              min={1}
              max={300}
              value={metaForm.estimated_minutes}
              onChange={(e) =>
                setMetaForm((p) => ({ ...p, estimated_minutes: Number(e.target.value) }))
              }
            />
          </div>
          <Textarea
            label="Qısa təsvir / xülasə"
            rows={2}
            value={metaForm.summary}
            onChange={(e) => setMetaForm((p) => ({ ...p, summary: e.target.value }))}
          />
          <Select
            label="Status"
            value={metaForm.status}
            onChange={(e) =>
              setMetaForm((p) => ({ ...p, status: e.target.value as ContentStatus }))
            }
          >
            <option value="published">Dərc olunub</option>
            <option value="draft">Qaralama</option>
            <option value="archived">Arxivlənib</option>
          </Select>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setMetaModalOpen(false)}>
              Ləğv et
            </Button>
            <Button type="submit" variant="primary" isLoading={busy}>
              Yadda saxla
            </Button>
          </div>
        </form>
      </Modal>

      {/* Add / Edit Content Block Modal */}
      <Modal
        open={blockModal}
        onClose={() => {
          setBlockModal(false);
          resetBlockForm();
        }}
        title={
          editingBlock
            ? `Bloku redaktə et (${BLOCK_TYPE_LABELS[editingBlock.block_type]})`
            : 'Strukturlaşdırılmış kontent bloku əlavə et'
        }
      >
        <form onSubmit={handleSaveBlock} className="max-h-[75vh] space-y-4 overflow-y-auto pr-1">
          {modalError && <Alert variant="error">{modalError}</Alert>}

          {!editingBlock && (
            <Select
              label="Blok növü"
              value={blockType}
              onChange={(e) => setBlockType(e.target.value as ContentBlockType)}
            >
              {(Object.keys(BLOCK_TYPE_LABELS) as ContentBlockType[]).map((t) => (
                <option key={t} value={t}>
                  {BLOCK_TYPE_LABELS[t]}
                </option>
              ))}
            </Select>
          )}

          <Input
            label="Blok başlığı (istəyə bağlı)"
            value={blockTitle}
            onChange={(e) => setBlockTitle(e.target.value)}
          />

          {blockType === 'exercise' ? (
            !editingBlock ? (
              <Select
                label="Mövcud məşqi seçin"
                required
                value={selectedExerciseId}
                onChange={(e) => setSelectedExerciseId(e.target.value)}
              >
                <option value="">Seçin...</option>
                {data.exercises.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {ex.title}
                  </option>
                ))}
              </Select>
            ) : (
              <Alert variant="info">
                Məşqin məzmununu redaktə etmək üçün &ldquo;Məşqlər&rdquo; tabından istifadə edin.
              </Alert>
            )
          ) : blockType === 'quiz' ? (
            !editingBlock ? (
              <Select
                label="Mövcud quiz-i seçin"
                required
                value={selectedQuizId}
                onChange={(e) => setSelectedQuizId(e.target.value)}
              >
                <option value="">Seçin...</option>
                {data.quizzes.map((qz) => (
                  <option key={qz.id} value={qz.id}>
                    {qz.title}
                  </option>
                ))}
              </Select>
            ) : (
              <Alert variant="info">
                Quiz suallarını redaktə etmək üçün &ldquo;Quizlər&rdquo; tabından istifadə edin.
              </Alert>
            )
          ) : blockType === 'heading' ? (
            <>
              <Select
                label="Başlıq səviyyəsi"
                value={String(blockHeadingLevel)}
                onChange={(e) => setBlockHeadingLevel(e.target.value === '3' ? 3 : 2)}
              >
                <option value="2">Əsas bölmə başlığı (H2)</option>
                <option value="3">Alt başlıq (H3)</option>
              </Select>
              <Input
                label="Başlıq mətni"
                required
                value={blockText}
                onChange={(e) => setBlockText(e.target.value)}
              />
            </>
          ) : blockType === 'paragraph' ? (
            <>
              <Textarea
                label="Əsas izah mətni (`kod` və **qalın** dəstəklənir)"
                rows={4}
                value={blockText}
                onChange={(e) => setBlockText(e.target.value)}
              />
              <Textarea
                label="Öyrənmə hədəfləri (istəyə bağlı — hər sətrə 1 hədəf)"
                rows={2}
                placeholder="print() funksiyasının necə işlədiyini izah etmək"
                value={blockObjectives}
                onChange={(e) => setBlockObjectives(e.target.value)}
              />
              <Textarea
                label="İlkin tələblər (istəyə bağlı — hər sətrə 1 tələb)"
                rows={2}
                value={blockPrerequisites}
                onChange={(e) => setBlockPrerequisites(e.target.value)}
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  label="Video linki (https://...)"
                  placeholder="https://..."
                  value={blockVideoUrl}
                  onChange={(e) => setBlockVideoUrl(e.target.value)}
                />
                <Input
                  label="Video düymə yazısı"
                  placeholder="Video izaha bax"
                  value={blockVideoTitle}
                  onChange={(e) => setBlockVideoTitle(e.target.value)}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  label="Yüklənə bilən fayl URL-i (https://...)"
                  placeholder="https://..."
                  value={blockResourceUrl}
                  onChange={(e) => setBlockResourceUrl(e.target.value)}
                />
                <Input
                  label="Fayl düymə yazısı"
                  placeholder="Konspekti yüklə (PDF)"
                  value={blockResourceLabel}
                  onChange={(e) => setBlockResourceLabel(e.target.value)}
                />
              </div>
              <Textarea
                label="Faydalı keçidlər (hər sətrə: Başlıq | https://...)"
                rows={2}
                placeholder="Rəsmi Python Sənədləri | https://docs.python.org/3/"
                value={blockLinksText}
                onChange={(e) => setBlockLinksText(e.target.value)}
              />
            </>
          ) : blockType === 'code' ? (
            <>
              <div className="grid gap-3 sm:grid-cols-3">
                <Input
                  label="Proqramlaşdırma dili"
                  value={blockLanguage}
                  onChange={(e) => setBlockLanguage(e.target.value)}
                />
                <Input
                  label="Fayl adı"
                  placeholder="example.py"
                  value={blockFilename}
                  onChange={(e) => setBlockFilename(e.target.value)}
                />
                <Input
                  label="Vurğulanan sətirlər"
                  placeholder="1, 3"
                  value={blockHighlightLines}
                  onChange={(e) => setBlockHighlightLines(e.target.value)}
                />
              </div>
              <Textarea
                label="Kod"
                required
                rows={6}
                className="font-mono text-xs"
                value={blockCode}
                onChange={(e) => setBlockCode(e.target.value)}
              />
              <Textarea
                label="Gözlənilən çıxış (stdout)"
                rows={2}
                className="font-mono text-xs"
                value={blockExpectedOut}
                onChange={(e) => setBlockExpectedOut(e.target.value)}
              />
            </>
          ) : blockType === 'image' ? (
            <>
              <Input
                label="Şəkil URL (https:// və ya /public-media/...)"
                required
                value={blockImageUrl}
                onChange={(e) => setBlockImageUrl(e.target.value)}
              />
              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-[#FAFAF9] px-3 py-1.5 text-xs font-semibold text-[#18181B] hover:bg-zinc-100">
                  <Upload className="h-3.5 w-3.5 text-[#4338CA]" />
                  {uploadingImage ? 'Yüklənir...' : 'Supabase Storage-a şəkil yüklə'}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/avif"
                    disabled={uploadingImage}
                    onChange={handleUploadLessonImage}
                    className="hidden"
                  />
                </label>
              </div>
              <Input
                label="Alt mətni (əlçatanlıq üçün)"
                required
                value={blockImageAlt}
                onChange={(e) => setBlockImageAlt(e.target.value)}
              />
              <Input
                label="Şəkilaltı izah (istəyə bağlı)"
                value={blockText}
                onChange={(e) => setBlockText(e.target.value)}
              />
            </>
          ) : blockType === 'explanation' ? (
            <>
              <Textarea
                label="Ümumi izah və ya Challenge şərti"
                rows={3}
                value={blockText}
                onChange={(e) => setBlockText(e.target.value)}
              />
              <Textarea
                label="Sətir-sətir izah / İcra addımları (hər sətrə: 1 | İzah)"
                rows={3}
                placeholder="1 | Dəyişən yaddaşda yaradılır&#10;2 | print() dəyəri ekrana çıxarır"
                value={blockStepsText}
                onChange={(e) => setBlockStepsText(e.target.value)}
              />
              <div className="space-y-3 rounded-xl border border-indigo-200/80 bg-[#FAFAF9] p-3.5">
                <p className="text-xs font-bold text-[#312E81]">
                  Gizli Həll Bölməsi (Challenge və Layihələr üçün — tələbə kliklədikdə açılır)
                </p>
                <Input
                  label="Düymə başlığı (istəyə bağlı)"
                  placeholder="Nümunə həlli və izahı göstər"
                  value={blockRevealTitle}
                  onChange={(e) => setBlockRevealTitle(e.target.value)}
                />
                <Textarea
                  label="Gizli nümunə həll kodu (istəyə bağlı)"
                  rows={4}
                  className="font-mono text-xs"
                  value={blockRevealCode}
                  onChange={(e) => setBlockRevealCode(e.target.value)}
                />
                <Textarea
                  label="Həllin detallı izahı (istəyə bağlı)"
                  rows={2}
                  value={blockRevealExplanation}
                  onChange={(e) => setBlockRevealExplanation(e.target.value)}
                />
              </div>
            </>
          ) : blockType === 'example' ? (
            <>
              <Textarea
                label="Real həyat ssenarisi / Analogiya"
                required
                rows={3}
                value={blockText}
                onChange={(e) => setBlockText(e.target.value)}
              />
              <Textarea
                label="Nümunə kodu (istəyə bağlı)"
                rows={4}
                className="font-mono text-xs"
                value={blockCode}
                onChange={(e) => setBlockCode(e.target.value)}
              />
              <Textarea
                label="Gözlənilən çıxış (istəyə bağlı)"
                rows={2}
                className="font-mono text-xs"
                value={blockExpectedOut}
                onChange={(e) => setBlockExpectedOut(e.target.value)}
              />
              <Textarea
                label="Addım-addım izah (istəyə bağlı)"
                rows={2}
                value={blockExtra}
                onChange={(e) => setBlockExtra(e.target.value)}
              />
            </>
          ) : blockType === 'warning' ? (
            <>
              <Textarea
                label="Tez-tez edilən xətanın təsviri"
                required
                rows={2}
                value={blockText}
                onChange={(e) => setBlockText(e.target.value)}
              />
              <Textarea
                label="Yanlış kod nümunəsi"
                rows={2}
                className="font-mono text-xs"
                value={blockCode}
                onChange={(e) => setBlockCode(e.target.value)}
              />
              <Textarea
                label="Bu xəta niyə baş verir?"
                rows={2}
                value={blockWhyMistake}
                onChange={(e) => setBlockWhyMistake(e.target.value)}
              />
              <Textarea
                label="Düzəldilmiş düzgün kod"
                rows={2}
                className="font-mono text-xs"
                value={blockCorrectedCode}
                onChange={(e) => setBlockCorrectedCode(e.target.value)}
              />
            </>
          ) : blockType === 'summary' ? (
            <>
              <Textarea
                label="Əsas nəticələr (hər sətrə 1 bənd)"
                required
                rows={4}
                value={blockText}
                onChange={(e) => setBlockText(e.target.value)}
              />
              <Textarea
                label="Dərsi tamamlama meyarları (istəyə bağlı — hər sətrə 1 meyar)"
                rows={2}
                placeholder="Kod məşqində bütün testləri keçmək&#10;Bilik yoxlamasını ən azı 70% ilə tamamlamaq"
                value={blockCompletionCriteria}
                onChange={(e) => setBlockCompletionCriteria(e.target.value)}
              />
              <Input
                label="Növbəti dərs ilə əlaqə"
                value={blockExtra}
                onChange={(e) => setBlockExtra(e.target.value)}
              />
            </>
          ) : (
            <Textarea
              label="Mətn"
              required
              rows={4}
              value={blockText}
              onChange={(e) => setBlockText(e.target.value)}
            />
          )}

          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setBlockModal(false);
                resetBlockForm();
              }}
            >
              Ləğv et
            </Button>
            <Button type="submit" variant="primary" isLoading={busy}>
              {editingBlock ? 'Dəyişiklikləri saxla' : 'Bloku əlavə et'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Block Confirmation Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => {
          setDeleteTarget(null);
          setModalError(null);
        }}
        title="Kontent blokunu sil"
      >
        <div className="space-y-4">
          {modalError && <Alert variant="error">{modalError}</Alert>}
          <Alert variant="warning">
            Bu bloku (#{deleteTarget?.sort_order} —{' '}
            {deleteTarget ? BLOCK_TYPE_LABELS[deleteTarget.block_type] : ''}) dərsdən silmək
            istədiyinizə əminsiniz?
          </Alert>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              Ləğv et
            </Button>
            <Button variant="danger" isLoading={busy} onClick={handleConfirmDeleteBlock}>
              Bəli, bloku sil
            </Button>
          </div>
        </div>
      </Modal>

      {/* Create / Edit Exercise Modal */}
      <Modal
        open={exerciseModal}
        onClose={() => {
          setExerciseModal(false);
          setEditingExerciseId(null);
          setModalError(null);
        }}
        title={editingExerciseId ? 'Məşqi redaktə et' : 'Yeni interaktiv məşq yarat'}
      >
        <form onSubmit={handleSaveExercise} className="max-h-[75vh] space-y-4 overflow-y-auto pr-1">
          {modalError && <Alert variant="error">{modalError}</Alert>}
          <Input
            label="Məşqin başlığı"
            required
            value={exForm.title}
            onChange={(e) => setExForm((p) => ({ ...p, title: e.target.value }))}
          />
          <Textarea
            label="Tapşırıq izahı"
            required
            rows={3}
            value={exForm.instructions}
            onChange={(e) => setExForm((p) => ({ ...p, instructions: e.target.value }))}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <Select
              label="İcra rejimi"
              value={exForm.execution_mode}
              onChange={(e) =>
                setExForm((p) => ({
                  ...p,
                  execution_mode: e.target.value as 'pyodide_worker' | 'static_review',
                }))
              }
            >
              <option value="pyodide_worker">Brauzerdə Python İcrası (Pyodide Worker)</option>
              <option value="static_review">Statik Baxış (Digər dillər üçün)</option>
            </Select>
            <Input
              label="Vaxt limiti (ms)"
              type="number"
              min={500}
              max={15000}
              value={exForm.time_limit_ms}
              onChange={(e) => setExForm((p) => ({ ...p, time_limit_ms: Number(e.target.value) }))}
            />
          </div>
          <Textarea
            label="Başlanğıc kodu (tələbəyə göstərilən şablon)"
            rows={3}
            className="font-mono text-xs"
            value={exForm.starter_code}
            onChange={(e) => setExForm((p) => ({ ...p, starter_code: e.target.value }))}
          />
          <Textarea
            label="Nümunə həll kodu (yalnız admin üçün — tələbəyə göndərilmir)"
            rows={3}
            className="font-mono text-xs"
            value={exForm.solution_code}
            onChange={(e) => setExForm((p) => ({ ...p, solution_code: e.target.value }))}
          />
          <Textarea
            label="İpucları (hər sətrə 1 ipucu)"
            rows={2}
            value={exForm.hintsText}
            onChange={(e) => setExForm((p) => ({ ...p, hintsText: e.target.value }))}
          />

          <div className="space-y-3 rounded-xl border border-zinc-200 bg-[#FAFAF9] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#18181B]">
                Avtomatik Test Halları ({exForm.testCases.length})
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setExForm((p) => ({
                    ...p,
                    testCases: [
                      ...p.testCases,
                      { ...DEFAULT_TEST_CASE, label: `Test ${p.testCases.length + 1}` },
                    ],
                  }))
                }
              >
                <Plus className="h-3.5 w-3.5" /> Test əlavə et
              </Button>
            </div>

            {exForm.testCases.map((tc, idx) => (
              <div key={idx} className="space-y-2 rounded-xl border border-zinc-200 bg-white p-3">
                <div className="flex items-center justify-between gap-2">
                  <Input
                    label={`Test #${idx + 1} adı`}
                    required
                    value={tc.label}
                    onChange={(e) => {
                      const val = e.target.value;
                      setExForm((p) => ({
                        ...p,
                        testCases: p.testCases.map((item, i) =>
                          i === idx ? { ...item, label: val } : item,
                        ),
                      }));
                    }}
                  />
                  {exForm.testCases.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-5 text-red-600"
                      onClick={() =>
                        setExForm((p) => ({
                          ...p,
                          testCases: p.testCases.filter((_, i) => i !== idx),
                        }))
                      }
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <Textarea
                    label="Giriş (stdin — istəyə bağlı)"
                    rows={2}
                    className="font-mono text-xs"
                    value={tc.stdin_input}
                    onChange={(e) => {
                      const val = e.target.value;
                      setExForm((p) => ({
                        ...p,
                        testCases: p.testCases.map((item, i) =>
                          i === idx ? { ...item, stdin_input: val } : item,
                        ),
                      }));
                    }}
                  />
                  <Textarea
                    label="Gözlənilən çıxış (stdout)"
                    rows={2}
                    className="font-mono text-xs"
                    value={tc.expected_stdout}
                    onChange={(e) => {
                      const val = e.target.value;
                      setExForm((p) => ({
                        ...p,
                        testCases: p.testCases.map((item, i) =>
                          i === idx ? { ...item, expected_stdout: val } : item,
                        ),
                      }));
                    }}
                  />
                </div>
                <Input
                  label="Python assert yoxlaması (istəyə bağlı — məs., assert cem == 15)"
                  className="font-mono text-xs"
                  value={tc.assertion_code}
                  onChange={(e) => {
                    const val = e.target.value;
                    setExForm((p) => ({
                      ...p,
                      testCases: p.testCases.map((item, i) =>
                        i === idx ? { ...item, assertion_code: val } : item,
                      ),
                    }));
                  }}
                />
              </div>
            ))}
          </div>

          {!editingExerciseId && (
            <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
              <input
                type="checkbox"
                checked={exForm.autoAttachBlock}
                onChange={(e) => setExForm((p) => ({ ...p, autoAttachBlock: e.target.checked }))}
                className="h-4 w-4 accent-[#4338CA]"
              />
              Yaradıldıqdan dərhal sonra dərsə blok kimi əlavə et
            </label>
          )}

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setExerciseModal(false)}>
              Ləğv et
            </Button>
            <Button type="submit" variant="primary" isLoading={busy}>
              {editingExerciseId ? 'Məşqi yenilə' : 'Məşqi yarat'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Exercise Confirmation */}
      <Modal
        open={Boolean(deleteExerciseTarget)}
        onClose={() => setDeleteExerciseTarget(null)}
        title="Məşqi sil"
      >
        <div className="space-y-4">
          {modalError && <Alert variant="error">{modalError}</Alert>}
          <Alert variant="warning">
            <strong>{deleteExerciseTarget?.title}</strong> məşqini və onun dərsdəki blokunu silmək
            istədiyinizə əminsiniz?
          </Alert>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleteExerciseTarget(null)}>
              Ləğv et
            </Button>
            <Button variant="danger" isLoading={busy} onClick={handleConfirmDeleteExercise}>
              Bəli, sil
            </Button>
          </div>
        </div>
      </Modal>

      {/* Create / Edit Quiz Modal */}
      <Modal
        open={quizModal}
        onClose={() => {
          setQuizModal(false);
          setEditingQuizId(null);
          setModalError(null);
        }}
        title={editingQuizId ? 'Quiz-i redaktə et' : 'Yeni bilik yoxlaması (Quiz) yarat'}
      >
        <form onSubmit={handleSaveQuiz} className="max-h-[75vh] space-y-4 overflow-y-auto pr-1">
          {modalError && <Alert variant="error">{modalError}</Alert>}
          <Input
            label="Quiz başlığı"
            required
            value={qzForm.title}
            onChange={(e) => setQzForm((p) => ({ ...p, title: e.target.value }))}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <Input
              label="Keçid faizi (%)"
              type="number"
              min={0}
              max={100}
              value={qzForm.passing_score_percent}
              onChange={(e) =>
                setQzForm((p) => ({ ...p, passing_score_percent: Number(e.target.value) }))
              }
            />
            <Input
              label="Maksimum cəhd (boş = limitsiz)"
              type="number"
              min={1}
              value={qzForm.max_attempts}
              onChange={(e) => setQzForm((p) => ({ ...p, max_attempts: e.target.value }))}
            />
          </div>

          <div className="space-y-3 rounded-xl border border-zinc-200 bg-[#FAFAF9] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#18181B]">
                Suallar ({qzForm.questions.length})
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setQzForm((p) => ({
                    ...p,
                    questions: [
                      ...p.questions,
                      {
                        ...DEFAULT_QUIZ_QUESTION,
                        options: DEFAULT_QUIZ_QUESTION.options.map((o) => ({ ...o })),
                      },
                    ],
                  }))
                }
              >
                <Plus className="h-3.5 w-3.5" /> Sual əlavə et
              </Button>
            </div>

            {qzForm.questions.map((q, qIdx) => (
              <div key={qIdx} className="space-y-2.5 rounded-xl border border-zinc-200 bg-white p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#4338CA]">Sual #{qIdx + 1}</span>
                  {qzForm.questions.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-600"
                      onClick={() =>
                        setQzForm((p) => ({
                          ...p,
                          questions: p.questions.filter((_, i) => i !== qIdx),
                        }))
                      }
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>

                <Select
                  label="Sual növü"
                  value={q.question_type}
                  onChange={(e) => {
                    const nextType = e.target.value as QuizQuestionType;
                    setQzForm((p) => ({
                      ...p,
                      questions: p.questions.map((item, i) => {
                        if (i !== qIdx) return item;
                        let nextOptions = item.options;
                        if (nextType !== 'multiple_choice') {
                          const firstCorrectIdx = item.options.findIndex((o) => o.is_correct);
                          const keepIdx = firstCorrectIdx >= 0 ? firstCorrectIdx : 0;
                          nextOptions = item.options.map((o, oi) => ({
                            ...o,
                            is_correct: oi === keepIdx,
                          }));
                        }
                        return { ...item, question_type: nextType, options: nextOptions };
                      }),
                    }));
                  }}
                >
                  <option value="single_choice">Tək seçimli</option>
                  <option value="multiple_choice">Çox seçimli</option>
                  <option value="true_false">Doğru / Yanlış</option>
                </Select>

                <Input
                  label="Sual mətni"
                  required
                  value={q.prompt}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQzForm((p) => ({
                      ...p,
                      questions: p.questions.map((item, i) =>
                        i === qIdx ? { ...item, prompt: val } : item,
                      ),
                    }));
                  }}
                />

                <Textarea
                  label="Kod nümunəsi (istəyə bağlı)"
                  rows={2}
                  className="font-mono text-xs"
                  value={q.code_snippet}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQzForm((p) => ({
                      ...p,
                      questions: p.questions.map((item, i) =>
                        i === qIdx ? { ...item, code_snippet: val } : item,
                      ),
                    }));
                  }}
                />

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-zinc-700">
                    Cavab variantları (düzgün olanları işarələyin):
                  </p>
                  {q.options.map((opt, oIdx) => (
                    <div key={oIdx} className="flex items-center gap-2">
                      <input
                        type={q.question_type === 'multiple_choice' ? 'checkbox' : 'radio'}
                        name={`q-correct-${qIdx}`}
                        checked={opt.is_correct}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setQzForm((p) => ({
                            ...p,
                            questions: p.questions.map((item, i) => {
                              if (i !== qIdx) return item;
                              return {
                                ...item,
                                options: item.options.map((o, j) =>
                                  item.question_type === 'multiple_choice'
                                    ? j === oIdx
                                      ? { ...o, is_correct: checked }
                                      : o
                                    : { ...o, is_correct: j === oIdx },
                                ),
                              };
                            }),
                          }));
                        }}
                        className="h-4 w-4 accent-[#4338CA]"
                      />
                      <Input
                        placeholder={`Variant ${oIdx + 1}`}
                        required={oIdx < 2}
                        value={opt.option_text}
                        onChange={(e) => {
                          const val = e.target.value;
                          setQzForm((p) => ({
                            ...p,
                            questions: p.questions.map((item, i) =>
                              i === qIdx
                                ? {
                                    ...item,
                                    options: item.options.map((o, j) =>
                                      j === oIdx ? { ...o, option_text: val } : o,
                                    ),
                                  }
                                : item,
                            ),
                          }));
                        }}
                      />
                    </div>
                  ))}
                  {q.options.length < 5 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        setQzForm((p) => ({
                          ...p,
                          questions: p.questions.map((item, i) =>
                            i === qIdx
                              ? {
                                  ...item,
                                  options: [...item.options, { option_text: '', is_correct: false }],
                                }
                              : item,
                          ),
                        }))
                      }
                    >
                      + Variant əlavə et
                    </Button>
                  )}
                </div>

                <Input
                  label="Cavab izahı (istəyə bağlı — tələbə göndərdikdən sonra göstərilir)"
                  value={q.explanation}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQzForm((p) => ({
                      ...p,
                      questions: p.questions.map((item, i) =>
                        i === qIdx ? { ...item, explanation: val } : item,
                      ),
                    }));
                  }}
                />
              </div>
            ))}
          </div>

          {!editingQuizId && (
            <label className="flex items-center gap-2 text-xs font-medium text-zinc-700">
              <input
                type="checkbox"
                checked={qzForm.autoAttachBlock}
                onChange={(e) => setQzForm((p) => ({ ...p, autoAttachBlock: e.target.checked }))}
                className="h-4 w-4 accent-[#4338CA]"
              />
              Yaradıldıqdan dərhal sonra dərsə blok kimi əlavə et
            </label>
          )}

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setQuizModal(false)}>
              Ləğv et
            </Button>
            <Button type="submit" variant="primary" isLoading={busy}>
              {editingQuizId ? 'Quiz-i yenilə' : 'Quiz-i yarat'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Quiz Confirmation */}
      <Modal
        open={Boolean(deleteQuizTarget)}
        onClose={() => setDeleteQuizTarget(null)}
        title="Quiz-i sil"
      >
        <div className="space-y-4">
          {modalError && <Alert variant="error">{modalError}</Alert>}
          <Alert variant="warning">
            <strong>{deleteQuizTarget?.title}</strong> quiz-ini və onun dərsdəki blokunu silmək
            istədiyinizə əminsiniz?
          </Alert>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleteQuizTarget(null)}>
              Ləğv et
            </Button>
            <Button variant="danger" isLoading={busy} onClick={handleConfirmDeleteQuiz}>
              Bəli, sil
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
