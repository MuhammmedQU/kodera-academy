import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Info,
  Lightbulb,
  Play,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Square,
  Terminal,
  Trash2,
} from 'lucide-react';
import type { StudentCodeDraft } from '@shared/types/domain';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui';
import { useOptionalAuth } from '@/app/AuthContext';
import { CodeEditor } from '@/components/code-editor/CodeEditor';
import { WhatsAppSupportButton } from '@/components/support/WhatsAppSupportButton';
import { apiRequest } from '@/lib/apiClient';
import type { PythonRunOutcome } from '@/features/lessons/ExerciseBlock';
import { explainPythonError } from '@/features/python-runner/errorExplainer';
import {
  preloadPythonRuntime,
  PYODIDE_RUNTIME_VERSION,
  resetSharedPythonRunner,
  runPythonSandboxCode,
} from '@/features/python-runner/pythonRunner';
import { PYTHON_SANDBOX_CAPABILITIES, PYTHON_SANDBOX_PRESETS } from './pythonPresets';

const MAX_OUTPUT_CHARS = 10_000;
const TIME_LIMIT_OPTIONS = [
  { label: '3 san', value: 3000 },
  { label: '5 san', value: 5000 },
  { label: '10 san', value: 10000 },
] as const;

export interface PythonSandboxPanelProps {
  initialCode?: string;
  initialStdin?: string;
  initialTitle?: string;
  courseTitle?: string;
  lessonTitle?: string;
  storageKey?: string;
  onRunCode?: (
    code: string,
    options: {
      stdin: string;
      timeLimitMs: number;
      maxOutputChars: number;
      onStatus?: (stage: string) => void;
    },
  ) => Promise<PythonRunOutcome>;
}

interface StoredDraft {
  code: string;
  stdin: string;
  presetId: string | null;
}

function readStoredDraft(storageKey?: string): StoredDraft | null {
  if (!storageKey || typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredDraft>;
    if (typeof parsed.code !== 'string') return null;
    return {
      code: parsed.code,
      stdin: typeof parsed.stdin === 'string' ? parsed.stdin : '',
      presetId: typeof parsed.presetId === 'string' ? parsed.presetId : null,
    };
  } catch {
    return null;
  }
}

function writeStoredDraft(storageKey: string | undefined, draft: StoredDraft): void {
  if (!storageKey || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(draft));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export function PythonSandboxPanel({
  initialCode,
  initialStdin,
  initialTitle,
  courseTitle = 'Python Proqramlaşdırma',
  lessonTitle = 'Praktika Laboratoriyası',
  storageKey,
  onRunCode,
}: PythonSandboxPanelProps) {
  const auth = useOptionalAuth();
  const canSyncServer = Boolean(auth?.user?.isActiveStudent && !onRunCode);
  const defaultPreset = PYTHON_SANDBOX_PRESETS[0]!;

  const initialState = useMemo(() => {
    if (typeof initialCode === 'string' && initialCode.trim().length > 0) {
      return {
        code: initialCode,
        stdin: initialStdin ?? '',
        presetId: null as string | null,
      };
    }
    const saved = readStoredDraft(storageKey);
    if (saved) {
      return saved;
    }
    return {
      code: defaultPreset.code,
      stdin: defaultPreset.defaultStdin,
      presetId: defaultPreset.id as string | null,
    };
  }, [initialCode, initialStdin, storageKey, defaultPreset]);

  const [code, setCode] = useState(initialState.code);
  const [stdin, setStdin] = useState(initialState.stdin);
  const [activePresetId, setActivePresetId] = useState<string | null>(initialState.presetId);
  const [timeLimitMs, setTimeLimitMs] = useState<number>(5000);
  const [running, setRunning] = useState(false);
  const [loadingStage, setLoadingStage] = useState('Python icra olunur...');
  const [outcome, setOutcome] = useState<PythonRunOutcome | null>(null);
  const [showCapabilities, setShowCapabilities] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [draftSyncNotice, setDraftSyncNotice] = useState<string | null>(null);

  const mountedRef = useRef(true);
  const runningRef = useRef(false);
  const codeRef = useRef(code);
  const stdinRef = useRef(stdin);
  const timeLimitRef = useRef(timeLimitMs);

  codeRef.current = code;
  stdinRef.current = stdin;
  timeLimitRef.current = timeLimitMs;

  useEffect(() => {
    if (typeof initialCode === 'string' && initialCode.trim().length > 0) {
      setCode(initialCode);
      setStdin(initialStdin ?? '');
      setActivePresetId(null);
      setOutcome(null);
    }
  }, [initialCode, initialStdin]);

  useEffect(() => {
    if (onRunCode) return;
    // Defer heavy Pyodide WASM preload briefly so switching directly to the SQL Playground tab
    // does not trigger a competing ~18 MB background download on slower connections.
    const timer = window.setTimeout(() => {
      preloadPythonRuntime();
    }, 500);
    return () => window.clearTimeout(timer);
  }, [onRunCode]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (runningRef.current) {
        resetSharedPythonRunner();
      }
    };
  }, []);

  useEffect(() => {
    if (!canSyncServer) return;
    if (typeof initialCode === 'string' && initialCode.trim().length > 0) return;
    const controller = new AbortController();
    apiRequest<StudentCodeDraft[]>('/api/student/drafts', { signal: controller.signal })
      .then((drafts) => {
        if (controller.signal.aborted) return;
        const pyDraft = drafts.find(
          (d) => d.scope_type === 'python_sandbox' && d.scope_key === 'default',
        );
        if (pyDraft && pyDraft.code.trim().length > 0) {
          setCode(pyDraft.code);
          setStdin(pyDraft.stdin_text ?? '');
          setActivePresetId(null);
        }
      })
      .catch(() => {
        // Keep local cache silently if offline
      });
    return () => controller.abort();
  }, [canSyncServer, initialCode]);

  const handleSaveServerDraft = useCallback(async () => {
    if (!canSyncServer) return;
    setSavingDraft(true);
    setDraftSyncNotice(null);
    try {
      await apiRequest<StudentCodeDraft>('/api/student/drafts', {
        method: 'PUT',
        body: {
          scope_type: 'python_sandbox',
          scope_key: 'default',
          language: 'python',
          code: codeRef.current,
          stdin_text: stdinRef.current || null,
          dataset_id: null,
        },
      });
      if (mountedRef.current) {
        setDraftSyncNotice('Qaralama serverdə saxlanıldı.');
      }
    } catch {
      if (mountedRef.current) {
        setDraftSyncNotice('Serverlə sinxronlaşma alınmadı (yerli saxlanılıb).');
      }
    } finally {
      if (mountedRef.current) setSavingDraft(false);
    }
  }, [canSyncServer]);

  useEffect(() => {
    const handle = setTimeout(() => {
      writeStoredDraft(storageKey, {
        code,
        stdin,
        presetId: activePresetId,
      });
    }, 350);
    return () => clearTimeout(handle);
  }, [storageKey, code, stdin, activePresetId]);

  const activePreset = useMemo(
    () => PYTHON_SANDBOX_PRESETS.find((p) => p.id === activePresetId) ?? null,
    [activePresetId],
  );

  const activeExerciseLabel = initialTitle || activePreset?.title || 'Python Sandbox';

  const handleSelectPreset = (presetId: string) => {
    const preset = PYTHON_SANDBOX_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    setCode(preset.code);
    setStdin(preset.defaultStdin);
    setOutcome(null);
  };

  const handleReset = useCallback(() => {
    if (typeof initialCode === 'string' && initialCode.trim().length > 0 && !activePreset) {
      setCode(initialCode);
      setStdin(initialStdin ?? '');
    } else {
      const target = activePreset ?? defaultPreset;
      setCode(target.code);
      setStdin(target.defaultStdin);
      setActivePresetId(target.id);
    }
    setOutcome(null);
  }, [activePreset, defaultPreset, initialCode, initialStdin]);

  const handleRun = useCallback(async () => {
    if (runningRef.current) return;
    runningRef.current = true;
    setRunning(true);
    setLoadingStage('Python mühiti hazırlanır...');

    const executor = onRunCode ?? runPythonSandboxCode;

    let result: PythonRunOutcome;
    try {
      result = await executor(codeRef.current, {
        stdin: stdinRef.current,
        timeLimitMs: timeLimitRef.current,
        maxOutputChars: MAX_OUTPUT_CHARS,
        onStatus: (stage) => {
          if (mountedRef.current) setLoadingStage(stage);
        },
      });
    } catch (err) {
      if (!mountedRef.current) return;
      runningRef.current = false;
      setRunning(false);
      setOutcome({
        status: 'error',
        stdout: '',
        stderr: err instanceof Error ? err.message : 'Python icrası zamanı gözlənilməz xəta baş verdi.',
        executionTimeMs: 0,
        testResults: [],
      });
      return;
    }

    if (!mountedRef.current) return;
    runningRef.current = false;
    setRunning(false);
    setOutcome(result);
  }, [onRunCode]);

  const handleStop = () => {
    resetSharedPythonRunner();
  };

  const handleRetryRuntime = () => {
    resetSharedPythonRunner();
    void handleRun();
  };

  const errorExplanation = useMemo(() => {
    if (!outcome || outcome.runtimeError || outcome.cancelled) return null;
    return explainPythonError(outcome.stderr);
  }, [outcome]);

  const isOutputTruncated = Boolean(
    outcome?.stdout.includes('...[çıxış limiti aşıldı, kəsildi]'),
  );

  return (
    <div className="space-y-5" data-testid="python-sandbox-panel">
      {/* Preset Bar */}
      <Card className="border-zinc-200/90">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle as="h2" className="flex items-center gap-2 text-sm font-bold text-[#18181B]">
              <Sparkles className="h-4 w-4 text-[#F59E0B]" />
              Hazır Python Nümunələri
            </CardTitle>
            <Badge variant="brand">Pyodide v{PYODIDE_RUNTIME_VERSION} • Brauzer Sandbox</Badge>
          </div>
          <CardDescription>
            İstənilən nümunəni seçib redaktorda sınaqdan keçirə və ya öz Python kodunuzu yaza
            bilərsiniz.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          <div
            role="group"
            aria-label="Python nümunə kodları"
            className="flex flex-wrap gap-2"
          >
            {PYTHON_SANDBOX_PRESETS.map((preset) => {
              const selected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset.id)}
                  data-testid={`python-preset-${preset.id}`}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-[#4338CA] focus-visible:outline-none ${
                    selected
                      ? 'border-[#4338CA] bg-[#EEF2FF] text-[#312E81]'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50'
                  }`}
                >
                  <span>{preset.title}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-medium ${
                      selected ? 'bg-[#4338CA]/15 text-[#312E81]' : 'bg-zinc-100 text-zinc-500'
                    }`}
                  >
                    {preset.category}
                  </span>
                </button>
              );
            })}
          </div>
          {activePreset && (
            <p className="text-xs text-zinc-600">
              <span className="font-semibold text-[#18181B]">Seçilmiş nümunə:</span>{' '}
              {activePreset.description}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Main Split Workspace: Editor (left) + Stdin & Output Console (right) */}
      <div className="grid gap-5 xl:grid-cols-12">
        {/* Left: Code Editor & Execution Controls */}
        <div className="min-w-0 space-y-3 xl:col-span-7">
          <CodeEditor
            id="python-sandbox-editor"
            value={code}
            onChange={(next) => {
              setCode(next);
            }}
            language="python"
            ariaLabel="Python sandbox kod redaktoru"
            filename="main.py"
            minHeight="280px"
            maxHeight="480px"
            onRun={() => void handleRun()}
            onReset={handleReset}
            testId="python-sandbox-editor"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-2xs">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="primary"
                isLoading={running}
                onClick={() => void handleRun()}
                data-testid="sandbox-run-btn"
              >
                <Play className="h-4 w-4" />
                {running ? loadingStage : 'Kodu işə sal'}
              </Button>

              {running && (
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  onClick={handleStop}
                  data-testid="sandbox-stop-btn"
                >
                  <Square className="h-3.5 w-3.5" />
                  Dayandır
                </Button>
              )}

              <label className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-[#FAFAF9] px-2.5 py-1.5 text-xs font-medium text-zinc-600">
                <span>Limit:</span>
                <select
                  aria-label="İcra vaxtı limiti"
                  value={timeLimitMs}
                  onChange={(e) => setTimeLimitMs(Number(e.target.value))}
                  disabled={running}
                  className="bg-transparent font-semibold text-[#18181B] focus:outline-none"
                >
                  {TIME_LIMIT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              {canSyncServer && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  isLoading={savingDraft}
                  onClick={() => void handleSaveServerDraft()}
                  data-testid="python-save-draft-btn"
                >
                  <Save className="h-3.5 w-3.5" />
                  Serverdə saxla
                </Button>
              )}
              {draftSyncNotice && (
                <span className="text-xs font-medium text-emerald-700" data-testid="python-draft-saved-notice">
                  {draftSyncNotice}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="hidden text-[11px] font-medium text-zinc-500 sm:inline">
                Qısayol: Ctrl+Enter
              </span>
              <WhatsAppSupportButton
                courseTitle={courseTitle}
                lessonTitle={lessonTitle}
                exerciseTitle={activeExerciseLabel}
                label="Müəllimdən soruş"
                size="sm"
                variant="outline"
                testId="lab-whatsapp-support-link"
              />
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-zinc-500">
            Tab düyməsi 4 boşluq əlavə edir (redaktordan klaviatura ilə çıxmaq üçün Esc + Tab sıxın).
            Kodunuz yalnız brauzerinizdə izolyasiya olunmuş Web Worker daxilində icra olunur.
          </p>
        </div>

        {/* Right: Interactive stdin + Output Terminal + Azerbaijani Error Explainer */}
        <div className="min-w-0 space-y-4 xl:col-span-5">
          {/* stdin panel */}
          <Card className="border-zinc-200/90">
            <CardHeader className="pb-2.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="python-sandbox-stdin"
                  className="font-display text-xs font-bold tracking-wide text-[#18181B] uppercase"
                >
                  Giriş Məlumatları (stdin — input() üçün)
                </label>
                {stdin.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setStdin('')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-[#18181B]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Təmizlə
                  </button>
                )}
              </div>
              <CardDescription className="text-xs">
                Kodunuz <code className="font-mono font-semibold text-zinc-700">input()</code>{' '}
                istifadə edirsə, hər sorğu üçün dəyəri yeni sətirdə yazın.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <textarea
                id="python-sandbox-stdin"
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                rows={3}
                spellCheck={false}
                placeholder={'Məsələn:\n24\n6\n+'}
                aria-label="Giriş məlumatları (stdin)"
                data-testid="python-sandbox-stdin"
                className="w-full rounded-xl border border-zinc-200 bg-[#FAFAF9] p-3 font-mono text-xs leading-relaxed text-[#18181B] placeholder:text-zinc-400 focus:border-[#4338CA] focus:bg-white focus:ring-2 focus:ring-[#4338CA]/20 focus:outline-none"
              />
            </CardContent>
          </Card>

          {/* Output Console */}
          <Card className="border-zinc-200/90">
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle as="h3" className="flex items-center gap-2 text-sm font-bold text-[#18181B]">
                  <Terminal className="h-4 w-4 text-[#4338CA]" />
                  İcra Nəticəsi (Konsol)
                </CardTitle>
                <div className="flex items-center gap-2">
                  {outcome && (
                    <>
                      <Badge
                        variant={
                          outcome.status === 'passed'
                            ? 'success'
                            : outcome.status === 'timeout'
                              ? 'amber'
                              : 'danger'
                        }
                        data-testid="sandbox-status-badge"
                      >
                        {outcome.status === 'passed'
                          ? 'Uğurla icra olundu'
                          : outcome.runtimeError
                            ? 'Mühit yüklənmədi'
                            : outcome.status === 'timeout'
                              ? outcome.cancelled
                                ? 'Dayandırıldı'
                                : 'Vaxt limiti bitdi'
                              : 'Xəta baş verdi'}
                      </Badge>
                      <span className="text-xs font-medium text-zinc-500">
                        {outcome.executionTimeMs} ms
                      </span>
                      <button
                        type="button"
                        onClick={() => setOutcome(null)}
                        aria-label="Konsol çıxışını təmizlə"
                        className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 pt-0">
              {!outcome && !running && (
                <div className="rounded-xl border border-dashed border-zinc-300 bg-[#FAFAF9] p-5 text-center text-xs text-zinc-500">
                  Nəticəni görmək üçün <span className="font-semibold text-[#18181B]">Kodu işə sal</span>{' '}
                  düyməsini sıxın və ya <kbd className="rounded border border-zinc-300 bg-white px-1.5 py-0.5 font-mono text-[11px]">Ctrl+Enter</kbd> istifadə edin.
                </div>
              )}

              {running && (
                <div className="flex items-center gap-2.5 rounded-xl border border-[#4338CA]/25 bg-[#EEF2FF]/60 px-4 py-3 text-xs font-medium text-[#312E81]">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#4338CA]" />
                  <span>{loadingStage}</span>
                </div>
              )}

              {outcome?.runtimeError && (
                <Alert variant="error" title="Python WebAssembly mühiti işə düşmədi">
                  <div className="space-y-3">
                    <p className="text-xs leading-relaxed">
                      {outcome.stderr ||
                        'Python mühitinin yüklənməsi zamanı gecikmə baş verdi. Yenidən cəhd edin.'}
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      isLoading={running}
                      onClick={handleRetryRuntime}
                      data-testid="retry-python-runtime-btn"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Yenidən cəhd et
                    </Button>
                  </div>
                </Alert>
              )}

              {outcome && !outcome.runtimeError && (
                <>
                  {/* stdout */}
                  {outcome.stdout ? (
                    <div className="space-y-1">
                      <p className="text-[11px] font-semibold tracking-wide text-zinc-500 uppercase">
                        Standart Çıxış (stdout)
                      </p>
                      <pre
                        data-testid="sandbox-stdout"
                        className="max-h-72 overflow-auto rounded-xl bg-[#18181B] p-3.5 font-mono text-xs leading-relaxed whitespace-pre-wrap text-emerald-300"
                      >
                        {outcome.stdout}
                      </pre>
                    </div>
                  ) : outcome.status === 'passed' && !outcome.stderr ? (
                    <div
                      data-testid="sandbox-stdout-empty"
                      className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-900"
                    >
                      Kod xətasız icra olundu, lakin <code className="font-mono">print()</code> ilə
                      ekrana çıxış yazılmadı.
                    </div>
                  ) : null}

                  {isOutputTruncated && (
                    <Alert variant="warning">
                      Çıxış {MAX_OUTPUT_CHARS.toLocaleString()} simvol təhlükəsizlik limitini aşdığı
                      üçün kəsildi.
                    </Alert>
                  )}

                  {/* stderr */}
                  {outcome.stderr && (
                    <div className="space-y-1">
                      <p className="text-[11px] font-semibold tracking-wide text-red-600 uppercase">
                        Xəta Çıxışı (stderr)
                      </p>
                      <pre
                        data-testid="sandbox-stderr"
                        className="max-h-60 overflow-auto rounded-xl bg-red-950 p-3.5 font-mono text-xs leading-relaxed whitespace-pre-wrap text-red-200"
                      >
                        {outcome.stderr}
                      </pre>
                    </div>
                  )}

                  {/* Beginner-friendly Azerbaijani Error Explanation */}
                  {errorExplanation && (
                    <div
                      data-testid="sandbox-error-explanation"
                      className="rounded-xl border border-amber-200 bg-amber-50/85 p-3.5 text-xs text-amber-950"
                    >
                      <div className="flex items-start gap-2.5">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                        <div className="min-w-0 space-y-1">
                          <p className="font-display font-bold text-amber-950">
                            Xəta izahı ({errorExplanation.errorType}): {errorExplanation.title}
                          </p>
                          <p className="leading-relaxed text-amber-900/90">
                            {errorExplanation.hint}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Capabilities & Sandbox Security Limitations (Collapsible) */}
      <Card className="border-zinc-200/90 bg-[#FAFAF9]">
        <CardHeader className="py-3.5">
          <button
            type="button"
            onClick={() => setShowCapabilities((prev) => !prev)}
            aria-expanded={showCapabilities}
            className="flex w-full items-center justify-between gap-3 text-left"
          >
            <div className="flex min-w-0 items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#4338CA]" />
              <span className="font-display text-sm font-bold text-[#18181B]">
                Python Sandbox İmkanları və Təhlükəsizlik Məhdudiyyətləri
              </span>
              <span className="hidden text-xs text-zinc-500 sm:inline">
                ({PYTHON_SANDBOX_CAPABILITIES.runtimeLabel})
              </span>
            </div>
            {showCapabilities ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-zinc-500" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-zinc-500" />
            )}
          </button>
        </CardHeader>

        {showCapabilities && (
          <CardContent className="grid gap-4 border-t border-zinc-200/80 pt-4 text-xs md:grid-cols-2">
            <div className="space-y-2">
              <p className="flex items-center gap-1.5 font-semibold text-emerald-800">
                <Info className="h-3.5 w-3.5" />
                Dəstəklənən imkanlar
              </p>
              <ul className="list-disc space-y-1.5 pl-4 leading-relaxed text-zinc-700">
                {PYTHON_SANDBOX_CAPABILITIES.supported.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <p className="flex items-center gap-1.5 font-semibold text-amber-800">
                <ShieldCheck className="h-3.5 w-3.5" />
                Brauzer sandbox məhdudiyyətləri
              </p>
              <ul className="list-disc space-y-1.5 pl-4 leading-relaxed text-zinc-700">
                {PYTHON_SANDBOX_CAPABILITIES.limitations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
