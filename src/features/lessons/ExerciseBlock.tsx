import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useInRouterContext } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  Code2,
  Lightbulb,
  Play,
  RotateCcw,
  Square,
  Terminal,
} from 'lucide-react';
import type { ExerciseAttemptSummary, PublicExercise } from '@shared/types/domain';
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
import { CodeEditor } from '@/components/code-editor/CodeEditor';
import { WhatsAppSupportButton } from '@/components/support/WhatsAppSupportButton';
import { useOptionalAuth } from '@/app/AuthContext';
import { apiRequest, ApiError } from '@/lib/apiClient';
import { isAdminRoute, useOptionalPathname } from '@/lib/portalVisibility';
import { explainPythonError } from '@/features/python-runner/errorExplainer';
import { resetSharedPythonRunner } from '@/features/python-runner/pythonRunner';

export interface PythonRunOutcome {
  status: 'passed' | 'failed' | 'error' | 'timeout';
  stdout: string;
  stderr: string;
  executionTimeMs: number;
  cancelled?: boolean;
  runtimeError?: boolean;
  testResults: Array<{
    label: string;
    passed: boolean;
    expected?: string | null;
    actual?: string | null;
    error?: string | null;
  }>;
}

interface ExerciseBlockProps {
  exercise: PublicExercise;
  courseTitle?: string;
  lessonTitle?: string;
  canSaveAttempt: boolean;
  previousAttempts?: ExerciseAttemptSummary[];
  onRunPython?: (
    code: string,
    exercise: PublicExercise,
    onStatus?: (stage: string) => void,
  ) => Promise<PythonRunOutcome>;
  onAttemptSaved?: (attempt: ExerciseAttemptSummary) => void;
}

export function ExerciseBlock({
  exercise,
  courseTitle,
  lessonTitle,
  canSaveAttempt,
  previousAttempts = [],
  onRunPython,
  onAttemptSaved,
}: ExerciseBlockProps) {
  const auth = useOptionalAuth();
  const pathname = useOptionalPathname();
  const inRouter = useInRouterContext();

  const [code, setCode] = useState(
    () => previousAttempts[0]?.submitted_code ?? exercise.starter_code,
  );
  const [showHints, setShowHints] = useState(false);
  const [running, setRunning] = useState(false);
  const [loadingStage, setLoadingStage] = useState<string>('Python icra olunur...');
  const [outcome, setOutcome] = useState<PythonRunOutcome | null>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const mountedRef = useRef(true);
  const runningRef = useRef(false);
  const codeRef = useRef(code);
  const prevExerciseIdRef = useRef(exercise.id);

  codeRef.current = code;

  useEffect(() => {
    if (prevExerciseIdRef.current !== exercise.id) {
      prevExerciseIdRef.current = exercise.id;
      setCode(previousAttempts[0]?.submitted_code ?? exercise.starter_code);
      setShowHints(false);
      setOutcome(null);
      setSaveMessage(null);
      setSaveError(null);
    }
  }, [exercise.id, exercise.starter_code, previousAttempts]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (runningRef.current) {
        resetSharedPythonRunner();
      }
    };
  }, []);

  const handleRun = async () => {
    if (!onRunPython || runningRef.current) return;
    const currentCode = codeRef.current;
    runningRef.current = true;
    setRunning(true);
    setLoadingStage('Python icra olunur...');
    setSaveMessage(null);
    setSaveError(null);

    let res: PythonRunOutcome;
    try {
      res = await onRunPython(currentCode, exercise, (stage) => {
        if (mountedRef.current) setLoadingStage(stage);
      });
    } catch (err) {
      if (!mountedRef.current) return;
      runningRef.current = false;
      setRunning(false);
      setOutcome({
        status: 'error',
        stdout: '',
        stderr: err instanceof Error ? err.message : 'İcra zamanı xəta baş verdi.',
        executionTimeMs: 0,
        testResults: [],
      });
      return;
    }

    if (!mountedRef.current) return;
    runningRef.current = false;
    setRunning(false);
    setOutcome(res);

    // Never save cancelled runs or WebAssembly runtime network load failures as code attempts
    if (canSaveAttempt && !res.cancelled && !res.runtimeError) {
      try {
        const passedTests = res.testResults.filter((t) => t.passed).length;
        const safeResults = res.testResults.slice(0, 50).map((t) => ({
          label: t.label.slice(0, 200),
          passed: t.passed,
          expected: t.expected != null ? t.expected.slice(0, 2000) : null,
          actual: t.actual != null ? t.actual.slice(0, 2000) : null,
          error: t.error != null ? t.error.slice(0, 2000) : null,
        }));
        const saved = await apiRequest<ExerciseAttemptSummary>(
          `/api/student/exercises/${exercise.id}/attempts`,
          {
            method: 'POST',
            body: {
              submitted_code: currentCode.slice(0, 50000),
              status: res.status,
              passed_tests: passedTests,
              total_tests: res.testResults.length,
              stdout: res.stdout ? res.stdout.slice(0, 20000) : null,
              stderr: res.stderr ? res.stderr.slice(0, 20000) : null,
              execution_time_ms: res.executionTimeMs,
              test_results: safeResults,
            },
          },
        );
        if (mountedRef.current) {
          setSaveMessage('Cəhdiniz irəliləyiş tarixçənizə yazıldı.');
          onAttemptSaved?.(saved);
        }
      } catch (err) {
        if (mountedRef.current) {
          setSaveError(
            err instanceof ApiError
              ? `Nəticə hesablandı, lakin tarixçəyə yazılmadı: ${err.message}`
              : 'Nəticə hesablandı, lakin server tarixçəsinə yazıla bilmədi.',
          );
        }
      }
    }
  };

  const handleResetCode = () => {
    setCode(exercise.starter_code);
    setOutcome(null);
    setSaveMessage(null);
    setSaveError(null);
  };

  const handleStop = () => {
    resetSharedPythonRunner();
  };

  const handleRetryRuntime = () => {
    resetSharedPythonRunner();
    void handleRun();
  };

  const errorExplanation = useMemo(() => {
    if (!outcome || outcome.runtimeError || outcome.cancelled) return null;
    if (exercise.programming_language !== 'python') return null;
    return explainPythonError(outcome.stderr);
  }, [outcome, exercise.programming_language]);

  const canOpenInLab = Boolean(
    inRouter &&
      (exercise.programming_language === 'python' || exercise.programming_language === 'sql') &&
      auth?.user?.isActiveStudent &&
      !auth.user.isAdmin &&
      !isAdminRoute(pathname),
  );

  return (
    <Card className="border-zinc-300/90">
      <CardHeader className="rounded-t-2xl bg-zinc-900 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base text-white">
            <Code2 className="h-5 w-5 text-[#F59E0B]" />
            Praktik Məşq: {exercise.title}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="amber">{exercise.programming_language.toUpperCase()}</Badge>
            <Badge variant="neutral">Limit: {(exercise.time_limit_ms / 1000).toFixed(1)}s</Badge>
          </div>
        </div>
        <CardDescription className="whitespace-pre-line text-zinc-200">
          {exercise.instructions}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 pt-5">
        <div className="min-w-0">
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor={`ex-editor-${exercise.id}`}
              className="text-xs font-semibold text-zinc-600 uppercase"
            >
              Kod redaktoru (Brauzerdə izolyasiya olunmuş Web Worker)
            </label>
            {canOpenInLab && (
              <Link
                to={exercise.programming_language === 'sql' ? '/dashboard/lab?tab=sql' : '/dashboard/lab'}
                state={
                  exercise.programming_language === 'sql'
                    ? {
                        tab: 'sql',
                        sql: code,
                        title: exercise.title,
                        courseTitle,
                        lessonTitle,
                      }
                    : {
                        tab: 'python',
                        code,
                        title: exercise.title,
                        courseTitle,
                        lessonTitle,
                      }
                }
                data-testid={`open-in-lab-${exercise.id}`}
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#4338CA] hover:underline"
              >
                <Terminal className="h-3.5 w-3.5" />
                {exercise.programming_language === 'sql' ? 'SQL Playground-da aç' : 'Laboratoriyada aç'}
              </Link>
            )}
          </div>
          <CodeEditor
            id={`ex-editor-${exercise.id}`}
            value={code}
            onChange={setCode}
            language={exercise.programming_language === 'sql' ? 'sql' : 'python'}
            ariaLabel={`${exercise.title} kod redaktoru`}
            filename={exercise.programming_language === 'sql' ? 'query.sql' : 'exercise.py'}
            minHeight="170px"
            maxHeight="360px"
            onRun={
              onRunPython && exercise.execution_mode === 'pyodide_worker'
                ? () => void handleRun()
                : undefined
            }
            onReset={handleResetCode}
          />
          <p className="mt-1.5 text-[11px] text-zinc-500">
            Tab düyməsi 4 boşluq əlavə edir (redaktordan çıxmaq üçün Esc + Tab sıxın, icra üçün
            Ctrl+Enter). Kodunuz yalnız brauzerinizdə izolyasiya olunmuş Web Worker-də icra olunur.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {onRunPython && exercise.execution_mode === 'pyodide_worker' ? (
              <>
                <Button variant="primary" isLoading={running} onClick={handleRun}>
                  <Play className="h-4 w-4" />
                  {running ? loadingStage : 'Kodu işə sal və yoxla'}
                </Button>
                {running && (
                  <Button variant="danger" size="sm" onClick={handleStop}>
                    <Square className="h-3.5 w-3.5" />
                    Dayandır
                  </Button>
                )}
              </>
            ) : (
              <Badge variant="neutral">
                İnteraktiv brauzer icrası bu dil/mərhələ üçün aktiv deyil
              </Badge>
            )}

            {exercise.hints.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowHints((prev) => !prev)}
              >
                <Lightbulb className="h-4 w-4 text-[#F59E0B]" />
                İpucu ({exercise.hints.length})
                {showHints ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            )}

            <WhatsAppSupportButton
              courseTitle={courseTitle}
              lessonTitle={lessonTitle}
              exerciseTitle={exercise.title}
              label="Müəllimdən soruş"
              size="sm"
              variant="outline"
              testId={`exercise-whatsapp-support-${exercise.id}`}
            />
          </div>

          {previousAttempts.length > 0 && (
            <Badge variant={previousAttempts[0]?.status === 'passed' ? 'success' : 'neutral'}>
              Son cəhd: {previousAttempts[0]?.passed_tests}/{previousAttempts[0]?.total_tests} test
            </Badge>
          )}
        </div>

        {showHints && exercise.hints.length > 0 && (
          <Alert variant="warning" title="İpucları">
            <ul className="list-disc space-y-1 pl-4 text-xs">
              {exercise.hints.map((hint, idx) => (
                <li key={idx}>{hint}</li>
              ))}
            </ul>
          </Alert>
        )}

        {outcome && (
          <div className="space-y-3 rounded-xl border border-zinc-200 bg-[#FAFAF9] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge
                variant={
                  outcome.status === 'passed'
                    ? 'success'
                    : outcome.status === 'timeout'
                      ? 'amber'
                      : 'danger'
                }
              >
                {outcome.status === 'passed'
                  ? 'Bütün testlər keçdi!'
                  : outcome.runtimeError
                    ? 'Python mühiti yüklənmədi'
                    : outcome.status === 'timeout'
                      ? outcome.cancelled
                        ? 'İcra dayandırıldı'
                        : 'İcra vaxtı bitdi'
                      : outcome.status === 'error'
                        ? 'İcra xətası'
                        : 'Bəzi testlər keçmədi'}
              </Badge>
              <span className="text-xs text-zinc-500">{outcome.executionTimeMs} ms</span>
            </div>

            {outcome.runtimeError && (
              <Alert variant="error" title="Python WebAssembly mühiti işə düşmədi">
                <div className="space-y-3">
                  <p className="text-xs leading-relaxed">
                    {outcome.stderr ||
                      'Python mühitinin yüklənməsi zamanı şəbəkə və ya CDN gecikməsi baş verdi. İnternet bağlantınızı yoxlayıb yenidən cəhd edin.'}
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

            {outcome.stdout && (
              <div>
                <p className="mb-1 text-xs font-semibold text-zinc-500 uppercase">Çıxış</p>
                <pre
                  data-testid="python-stdout"
                  className="overflow-x-auto rounded-lg bg-[#18181B] p-3 font-mono text-xs text-emerald-300"
                >
                  {outcome.stdout}
                </pre>
              </div>
            )}

            {outcome.stderr && !outcome.runtimeError && (
              <div>
                <p className="mb-1 text-xs font-semibold text-red-600 uppercase">Xəta çıxışı</p>
                <pre
                  data-testid="python-stderr"
                  className="overflow-x-auto rounded-lg bg-red-950 p-3 font-mono text-xs text-red-200"
                >
                  {outcome.stderr}
                </pre>
              </div>
            )}

            {errorExplanation && (
              <div
                data-testid="python-error-explanation"
                className="rounded-xl border border-amber-200 bg-amber-50/85 p-3 text-xs text-amber-950"
              >
                <p className="font-semibold text-amber-950">
                  İzah ({errorExplanation.errorType}): {errorExplanation.title}
                </p>
                <p className="mt-0.5 leading-relaxed text-amber-900/90">{errorExplanation.hint}</p>
              </div>
            )}

            {outcome.testResults.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-zinc-500 uppercase">Test nəticələri</p>
                {outcome.testResults.map((tr, i) => (
                  <div
                    key={i}
                    className={`rounded-lg border px-3 py-2 text-xs ${
                      tr.passed
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-red-200 bg-red-50 text-red-900'
                    }`}
                  >
                    <p className="font-semibold">
                      {tr.passed ? '✓' : '✗'} {tr.label}
                    </p>
                    {!tr.passed && tr.expected !== undefined && tr.expected !== null && (
                      <p className="mt-0.5 font-mono">
                        Gözlənilən: &ldquo;{tr.expected}&rdquo; | Alınan: &ldquo;{tr.actual ?? ''}
                        &rdquo;
                      </p>
                    )}
                    {tr.error && <p className="mt-0.5 font-mono">{tr.error}</p>}
                  </div>
                ))}
              </div>
            )}

            {saveMessage && <p className="text-xs font-medium text-emerald-700">{saveMessage}</p>}
            {saveError && <Alert variant="warning">{saveError}</Alert>}
          </div>
        )}

        {exercise.test_cases.length > 0 && !outcome && (
          <div className="rounded-xl bg-zinc-50 p-3 text-xs text-zinc-600">
            <p className="font-semibold text-zinc-700">
              Yoxlama meyarları ({exercise.test_cases.length} test):
            </p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4">
              {exercise.test_cases.map((tc) => (
                <li key={tc.id}>{tc.label}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
