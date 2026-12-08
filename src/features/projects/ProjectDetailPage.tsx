import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Code2,
  Database,
  ExternalLink,
  Lightbulb,
  ListChecks,
  MessageSquare,
  Play,
  RotateCcw,
  Save,
  Send,
  ShieldCheck,
  Sparkles,
  Square,
  Target,
  Terminal,
} from 'lucide-react';
import {
  getProjectBySlug,
  PROJECT_DIFFICULTY_LABELS,
  PROJECT_LANGUAGE_LABELS,
  PROJECT_STATUS_LABELS,
  PROJECT_VALIDATION_LABELS,
  PROJECT_VERIFICATION_LABELS,
  type ProjectDefinition,
  type ProjectStatus,
  type ProjectVerificationSource,
  type StudentProjectProgressRecord,
} from '@shared/content/projects';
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
} from '@/components/ui';
import { CodeEditor } from '@/components/code-editor/CodeEditor';
import { WhatsAppSupportButton } from '@/components/support/WhatsAppSupportButton';
import { useOptionalAuth } from '@/app/AuthContext';
import { useRegisterWhatsAppSupportContext } from '@/app/WhatsAppSupportContext';
import type { PythonRunOutcome } from '@/features/lessons/ExerciseBlock';
import { explainPythonError } from '@/features/python-runner/errorExplainer';
import {
  preloadPythonRuntime,
  resetSharedPythonRunner,
  runPythonSandboxCode,
} from '@/features/python-runner/pythonRunner';
import type { SqlProjectValidationOutcome } from '@/features/sql-runner/sqlEngine';
import { explainSqlError } from '@/features/sql-runner/sqlErrorExplainer';
import {
  preloadSqlRuntime,
  resetSharedSqlRunner,
  validateSqlProjectChecks,
} from '@/features/sql-runner/sqlRunner';
import { ApiError } from '@/lib/apiClient';
import { formatDateAz } from '@/lib/formatters';
import { SqlResultTable } from '@/features/lab/SqlResultTable';
import {
  fetchStudentProjectApi,
  mapProjectRowToRecord,
  readStudentProjectProgress,
  saveStudentProjectDraftApi,
  saveStudentProjectProgress,
  submitStudentProjectApi,
  validateOptionalHttpsRepoUrl,
} from './projectStorage';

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

export interface ProjectWorkbenchExecutors {
  runPython?: typeof runPythonSandboxCode;
  stopPython?: () => void;
  validateSqlProject?: typeof validateSqlProjectChecks;
  stopSql?: () => void;
}

interface ProjectDetailWorkbenchProps {
  project: ProjectDefinition;
  studentId?: string | null;
  executors?: ProjectWorkbenchExecutors;
}

export function ProjectDetailWorkbench({
  project,
  studentId,
  executors,
}: ProjectDetailWorkbenchProps) {
  useRegisterWhatsAppSupportContext('Layihələr və Praktika', project.title);
  const auth = useOptionalAuth();
  const canSyncServer = Boolean(auth?.user?.isActiveStudent && !executors);

  const initialRecord = useMemo(
    () => readStudentProjectProgress(studentId, project.slug),
    [studentId, project.slug],
  );

  const [code, setCode] = useState<string>(() =>
    initialRecord?.savedCode ? initialRecord.savedCode : project.starterCode,
  );
  const [stdin, setStdin] = useState<string>(project.defaultStdin ?? '');
  const [showStdin, setShowStdin] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<number[]>(initialRecord?.checkedSteps ?? []);
  const [status, setStatus] = useState<ProjectStatus>(initialRecord?.status ?? 'not_started');
  const [repoUrl, setRepoUrl] = useState<string>(initialRecord?.repoUrl ?? '');
  const [studentNotes, setStudentNotes] = useState<string>(initialRecord?.studentNotes ?? '');
  const [revealedHintsCount, setRevealedHintsCount] = useState<number>(0);

  const [running, setRunning] = useState(false);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [loadingStage, setLoadingStage] = useState('İcra olunur...');
  const [pythonOutcome, setPythonOutcome] = useState<PythonRunOutcome | null>(null);
  const [sqlOutcome, setSqlOutcome] = useState<SqlProjectValidationOutcome | null>(null);
  const [draftFeedback, setDraftFeedback] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [lastRecord, setLastRecord] = useState<StudentProjectProgressRecord | null>(initialRecord);

  const mountedRef = useRef(true);
  const runningRef = useRef(false);
  const codeRef = useRef(code);
  const stdinRef = useRef(stdin);
  const statusRef = useRef(status);
  const checkedStepsRef = useRef(checkedSteps);
  const repoUrlRef = useRef(repoUrl);
  const studentNotesRef = useRef(studentNotes);

  codeRef.current = code;
  stdinRef.current = stdin;
  statusRef.current = status;
  checkedStepsRef.current = checkedSteps;
  repoUrlRef.current = repoUrl;
  studentNotesRef.current = studentNotes;

  const executorsRef = useRef(executors);
  executorsRef.current = executors;

  // Reset local state when navigating between projects and hydrate authoritative server state
  useEffect(() => {
    const rec = readStudentProjectProgress(studentId, project.slug);
    setCode(rec?.savedCode ? rec.savedCode : project.starterCode);
    setStdin(project.defaultStdin ?? '');
    setCheckedSteps(rec?.checkedSteps ?? []);
    setStatus(rec?.status ?? 'not_started');
    setRepoUrl(rec?.repoUrl ?? '');
    setStudentNotes(rec?.studentNotes ?? '');
    setLastRecord(rec);
    setRevealedHintsCount(0);
    setPythonOutcome(null);
    setSqlOutcome(null);
    setDraftFeedback(null);
    setSubmitError(null);
    setSubmitSuccess(null);

    if (!canSyncServer) return;
    const controller = new AbortController();
    fetchStudentProjectApi(project.slug, controller.signal)
      .then((serverRow) => {
        if (controller.signal.aborted || !serverRow) return;
        const mapped = mapProjectRowToRecord(serverRow);
        saveStudentProjectProgress(studentId, project.slug, mapped);
        setCode(mapped.savedCode || project.starterCode);
        setCheckedSteps(mapped.checkedSteps);
        setStatus(mapped.status);
        setRepoUrl(mapped.repoUrl);
        setStudentNotes(mapped.studentNotes);
        setLastRecord(mapped);
      })
      .catch(() => {
        // Gracefully keep local cache if offline
      });
    return () => controller.abort();
  }, [project.slug, project.starterCode, project.defaultStdin, studentId, canSyncServer]);

  // Preload appropriate browser runtime on mount
  useEffect(() => {
    if (project.editorLanguage === 'sql') {
      if (!executorsRef.current?.validateSqlProject) preloadSqlRuntime();
    } else {
      if (!executorsRef.current?.runPython) preloadPythonRuntime();
    }
  }, [project.editorLanguage]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (runningRef.current) {
        if (project.editorLanguage === 'sql') {
          (executorsRef.current?.stopSql ?? resetSharedSqlRunner)();
        } else {
          (executorsRef.current?.stopPython ?? resetSharedPythonRunner)();
        }
      }
    };
  }, [project.editorLanguage]);

  const persistProgress = useCallback(
    (patch: Partial<Omit<StudentProjectProgressRecord, 'projectSlug'>>) => {
      const saved = saveStudentProjectProgress(studentId, project.slug, {
        savedCode: codeRef.current,
        checkedSteps: checkedStepsRef.current,
        repoUrl: repoUrlRef.current,
        studentNotes: studentNotesRef.current,
        status: statusRef.current,
        ...patch,
      });
      setLastRecord(saved);
      setStatus(saved.status);
      return saved;
    },
    [studentId, project.slug],
  );

  const syncDraftToServer = useCallback(
    async (nextChecked?: number[]) => {
      if (!canSyncServer) return false;
      const urlCheck = validateOptionalHttpsRepoUrl(repoUrlRef.current);
      try {
        const serverRow = await saveStudentProjectDraftApi(project.slug, {
          saved_code: codeRef.current,
          checked_steps: nextChecked ?? checkedStepsRef.current,
          repo_url: urlCheck.valid && urlCheck.normalized ? urlCheck.normalized : null,
          student_notes: studentNotesRef.current.trim() || null,
        });
        if (!mountedRef.current) return true;
        const mapped = mapProjectRowToRecord(serverRow);
        saveStudentProjectProgress(studentId, project.slug, mapped);
        setLastRecord(mapped);
        setStatus(mapped.status);
        return true;
      } catch {
        return false;
      }
    },
    [canSyncServer, project.slug, studentId],
  );

  const handleSaveDraft = async () => {
    const nextStatus: ProjectStatus =
      statusRef.current === 'not_started' ? 'in_progress' : statusRef.current;
    persistProgress({ status: nextStatus });
    setSubmitError(null);

    if (!canSyncServer) {
      setDraftFeedback('Qaralama cihazınızda yadda saxlanıldı.');
      return;
    }

    setSavingDraft(true);
    const synced = await syncDraftToServer();
    if (mountedRef.current) {
      setSavingDraft(false);
      setDraftFeedback(
        synced
          ? 'Qaralama serverdə yadda saxlanıldı (bütün cihazlarda sinxronlaşdırıldı).'
          : 'Qaralama cihazınızda yadda saxlanıldı.',
      );
    }
  };

  const handleToggleStep = (stepIndex: number) => {
    const nextChecked = checkedSteps.includes(stepIndex)
      ? checkedSteps.filter((i) => i !== stepIndex)
      : [...checkedSteps, stepIndex].sort((a, b) => a - b);
    setCheckedSteps(nextChecked);
    const nextStatus: ProjectStatus =
      status === 'not_started' && nextChecked.length > 0 ? 'in_progress' : status;
    persistProgress({ checkedSteps: nextChecked, status: nextStatus });
    if (canSyncServer) {
      void syncDraftToServer(nextChecked);
    }
  };

  const handleResetStarter = () => {
    setCode(project.starterCode);
    setPythonOutcome(null);
    setSqlOutcome(null);
    setDraftFeedback(null);
  };

  const handleStop = () => {
    if (project.editorLanguage === 'sql') {
      (executorsRef.current?.stopSql ?? resetSharedSqlRunner)();
    } else {
      (executorsRef.current?.stopPython ?? resetSharedPythonRunner)();
    }
  };

  const hasPythonTests = Boolean(project.pythonTestCases && project.pythonTestCases.length > 0);
  const hasSqlChecks = Boolean(project.sqlChecks && project.sqlChecks.length > 0);
  const hasAutomatedTests = hasPythonTests || hasSqlChecks;

  const handleRunAutomatedTests = useCallback(async () => {
    if (runningRef.current) return;
    runningRef.current = true;
    setRunning(true);
    setDraftFeedback(null);
    setSubmitError(null);

    const nowIso = new Date().toISOString();

    if (project.editorLanguage === 'sql' && project.sqlChecks) {
      setLoadingStage('SQL layihə yoxlamaları icra olunur...');
      setSqlOutcome(null);
      const runSqlValidator = executorsRef.current?.validateSqlProject ?? validateSqlProjectChecks;
      try {
        const res = await runSqlValidator(codeRef.current, project.sqlChecks, {
          onStatus: (stage) => {
            if (mountedRef.current) setLoadingStage(stage);
          },
        });
        if (!mountedRef.current) return;
        setSqlOutcome(res);

        if (!res.runtimeError && !res.cancelled) {
          const passedCount = res.checkResults.filter((c) => c.passed).length;
          const totalCount = project.sqlChecks.length;
          const allPassed = res.status === 'passed' && passedCount === totalCount;

          if (canSyncServer) {
            if (project.validationMode === 'auto_tests' && allPassed) {
              try {
                const serverRow = await submitStudentProjectApi(project.slug, {
                  submitted_code: codeRef.current,
                  checked_steps: checkedStepsRef.current,
                  repo_url: null,
                  student_notes: studentNotesRef.current.trim() || null,
                  test_evidence: res.checkResults.map((c) => ({
                    label: c.label,
                    passed: c.passed,
                    error: c.passed ? null : (c.error ?? null),
                  })),
                });
                if (mountedRef.current) {
                  const mapped = mapProjectRowToRecord(serverRow);
                  saveStudentProjectProgress(studentId, project.slug, mapped);
                  setLastRecord(mapped);
                  setStatus(mapped.status);
                }
              } catch (err) {
                if (mountedRef.current) {
                  setSubmitError(
                    err instanceof ApiError
                      ? err.message
                      : 'Layihə nəticəsi serverdə təsdiqlənmədi.',
                  );
                }
              }
            } else {
              persistProgress({
                status: statusRef.current === 'not_started' ? 'in_progress' : statusRef.current,
                passedTests: passedCount,
                totalTests: totalCount,
                lastTestStatus: res.status,
                lastRunAt: nowIso,
              });
              void syncDraftToServer();
            }
          } else {
            const nextStatus: ProjectStatus =
              project.validationMode === 'auto_tests' && allPassed
                ? 'completed'
                : statusRef.current === 'not_started'
                  ? 'in_progress'
                  : statusRef.current;

            persistProgress({
              status: nextStatus,
              passedTests: passedCount,
              totalTests: totalCount,
              lastTestStatus: res.status,
              lastRunAt: nowIso,
              completedAt: nextStatus === 'completed' ? nowIso : lastRecord?.completedAt ?? null,
            });
          }
        }
      } finally {
        if (mountedRef.current) {
          runningRef.current = false;
          setRunning(false);
        }
      }
      return;
    }

    // Python automated tests
    setLoadingStage('Python avtomatik testləri icra olunur...');
    setPythonOutcome(null);
    const runPy = executorsRef.current?.runPython ?? runPythonSandboxCode;
    const testCases = (project.pythonTestCases ?? []).map((tc) => ({
      label: tc.label,
      stdin_input: tc.stdin_input,
      expected_stdout: tc.expected_stdout,
      assertion_code: tc.assertion_code,
    }));

    try {
      const res = await runPy(codeRef.current, {
        stdin: stdinRef.current,
        timeLimitMs: 6000,
        maxOutputChars: 12_000,
        testCases,
        onStatus: (stage) => {
          if (mountedRef.current) setLoadingStage(stage);
        },
      });
      if (!mountedRef.current) return;
      setPythonOutcome(res);

      if (!res.runtimeError && !res.cancelled && testCases.length > 0) {
        const passedCount = res.testResults.filter((t) => t.passed).length;
        const totalCount = testCases.length;
        const allPassed = res.status === 'passed' && passedCount === totalCount;

        if (canSyncServer) {
          if (project.validationMode === 'auto_tests' && allPassed) {
            try {
              const serverRow = await submitStudentProjectApi(project.slug, {
                submitted_code: codeRef.current,
                checked_steps: checkedStepsRef.current,
                repo_url: null,
                student_notes: studentNotesRef.current.trim() || null,
                test_evidence: res.testResults.map((t) => ({
                  label: t.label,
                  passed: t.passed,
                  error: t.error ?? null,
                })),
              });
              if (mountedRef.current) {
                const mapped = mapProjectRowToRecord(serverRow);
                saveStudentProjectProgress(studentId, project.slug, mapped);
                setLastRecord(mapped);
                setStatus(mapped.status);
              }
            } catch (err) {
              if (mountedRef.current) {
                setSubmitError(
                  err instanceof ApiError
                    ? err.message
                    : 'Avtomatik testlər keçdi, lakin server yoxlamasında xəta oldu.',
                );
              }
            }
          } else {
            persistProgress({
              status: statusRef.current === 'not_started' ? 'in_progress' : statusRef.current,
              passedTests: passedCount,
              totalTests: totalCount,
              lastTestStatus: res.status,
              lastRunAt: nowIso,
            });
            void syncDraftToServer();
          }
        } else {
          // SECURITY: Pure-Python browser tests are client-reported (never authoritative completion!).
          // Only teacher approval (or genuine server-side SQL WASM validation) can mark `completed`.
          const nextStatus: ProjectStatus =
            project.validationMode === 'auto_tests' && allPassed
              ? 'submitted'
              : statusRef.current === 'not_started'
                ? 'in_progress'
                : statusRef.current;

          persistProgress({
            status: nextStatus,
            verificationSource:
              project.validationMode === 'auto_tests' && allPassed
                ? 'client_reported'
                : (lastRecord?.verificationSource ?? 'none'),
            serverVerified: false,
            passedTests: passedCount,
            totalTests: totalCount,
            lastTestStatus: res.status,
            lastRunAt: nowIso,
            submittedAt:
              nextStatus === 'submitted' ? nowIso : (lastRecord?.submittedAt ?? null),
            completedAt: null,
          });
        }
      }
    } finally {
      if (mountedRef.current) {
        runningRef.current = false;
        setRunning(false);
      }
    }
  }, [
    project,
    persistProgress,
    lastRecord?.completedAt,
    lastRecord?.submittedAt,
    lastRecord?.verificationSource,
    canSyncServer,
    studentId,
    syncDraftToServer,
  ]);

  const handleRunFreeTrial = useCallback(async () => {
    if (runningRef.current) return;
    if (project.editorLanguage === 'sql') {
      await handleRunAutomatedTests();
      return;
    }

    runningRef.current = true;
    setRunning(true);
    setLoadingStage('Python kodu sınaq rejimində icra olunur...');
    setPythonOutcome(null);
    setDraftFeedback(null);

    const runPy = executorsRef.current?.runPython ?? runPythonSandboxCode;
    try {
      const res = await runPy(codeRef.current, {
        stdin: stdinRef.current,
        timeLimitMs: 6000,
        maxOutputChars: 12_000,
        testCases: [],
        onStatus: (stage) => {
          if (mountedRef.current) setLoadingStage(stage);
        },
      });
      if (!mountedRef.current) return;
      setPythonOutcome(res);

      if (!res.runtimeError && !res.cancelled && statusRef.current === 'not_started') {
        persistProgress({ status: 'in_progress', lastRunAt: new Date().toISOString() });
      }
    } finally {
      if (mountedRef.current) {
        runningRef.current = false;
        setRunning(false);
      }
    }
  }, [project.editorLanguage, handleRunAutomatedTests, persistProgress]);

  const handleSubmitForTeacherReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    if (!codeRef.current.trim()) {
      setSubmitError('Göndərməzdən əvvəl layihə kodunuzu redaktorda daxil edin.');
      return;
    }

    if (studentNotesRef.current.trim().length < 20) {
      setSubmitError(
        'Müəllim yoxlaması üçün həlliniz və arxitektura qərarlarınız haqqında ən azı 20 simvolluq qısa izah yazın.',
      );
      return;
    }

    const urlCheck = validateOptionalHttpsRepoUrl(repoUrlRef.current);
    if (!urlCheck.valid) {
      setSubmitError(urlCheck.error ?? 'Keçid formatı yanlışdır.');
      return;
    }

    if (canSyncServer) {
      setSubmittingReview(true);
      try {
        const evidence =
          project.editorLanguage === 'sql' && sqlOutcome
            ? sqlOutcome.checkResults.map((c) => ({
                label: c.label,
                passed: c.passed,
                error: c.passed ? null : (c.error ?? null),
              }))
            : pythonOutcome
              ? pythonOutcome.testResults.map((t) => ({
                  label: t.label,
                  passed: t.passed,
                  error: t.error ?? null,
                }))
              : [];

        const serverRow = await submitStudentProjectApi(project.slug, {
          submitted_code: codeRef.current,
          checked_steps: checkedStepsRef.current,
          repo_url: urlCheck.normalized || null,
          student_notes: studentNotesRef.current.trim(),
          test_evidence: evidence,
        });
        if (!mountedRef.current) return;
        const mapped = mapProjectRowToRecord(serverRow);
        saveStudentProjectProgress(studentId, project.slug, mapped);
        setLastRecord(mapped);
        setStatus(mapped.status);
        setRepoUrl(mapped.repoUrl);
        setSubmitSuccess(
          'Layihəniz server tərəfindən yoxlandı və müəllim yoxlaması növbəsinə göndərildi (status: Göndərilib). İstəsəniz WhatsApp vasitəsilə müəllimə dərhal məlumat verə bilərsiniz.',
        );
      } catch (err) {
        if (!mountedRef.current) return;
        setSubmitError(
          err instanceof ApiError
            ? err.message
            : 'Layihə göndərişi server tərəfindən qəbul edilmədi.',
        );
      } finally {
        if (mountedRef.current) setSubmittingReview(false);
      }
      return;
    }

    const nowIso = new Date().toISOString();
    // Strictly transitions to 'submitted' — NEVER self-completes teacher_review or hybrid projects!
    persistProgress({
      status: 'submitted',
      repoUrl: urlCheck.normalized,
      studentNotes: studentNotesRef.current.trim(),
      submittedAt: nowIso,
    });
    setRepoUrl(urlCheck.normalized);
    setSubmitSuccess(
      'Layihəniz müəllim yoxlaması üçün qeydə alındı (status: Göndərilib). İstəsəniz WhatsApp vasitəsilə müəllimə dərhal məlumat verə bilərsiniz.',
    );
  };

  const pythonErrorExplanation = useMemo(() => {
    if (!pythonOutcome || pythonOutcome.runtimeError || pythonOutcome.cancelled) return null;
    return explainPythonError(pythonOutcome.stderr);
  }, [pythonOutcome]);

  const sqlErrorExplanation = useMemo(() => {
    if (!sqlOutcome || sqlOutcome.runtimeError || sqlOutcome.cancelled) return null;
    return explainSqlError(sqlOutcome.error);
  }, [sqlOutcome]);

  const requiresTeacherReview =
    project.validationMode === 'hybrid' || project.validationMode === 'teacher_review';

  return (
    <div className="space-y-6" data-testid="project-detail-page">
      {/* Top Breadcrumb & Header */}
      <div className="space-y-4 border-b border-zinc-200 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/dashboard/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4338CA] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Bütün layihələrə qayıt
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {project.editorLanguage === 'python' && (
              <ButtonLink
                to="/dashboard/lab"
                state={{
                  tab: 'python',
                  code,
                  title: project.title,
                  courseTitle: 'Layihələr və Praktika',
                  lessonTitle: project.title,
                }}
                variant="outline"
                size="sm"
                data-testid="project-open-python-lab"
              >
                <Terminal className="h-3.5 w-3.5 text-[#4338CA]" />
                Python Laboratoriyasında aç
              </ButtonLink>
            )}
            {(project.language === 'sql' || project.language === 'python_sql') && (
              <ButtonLink
                to={
                  project.recommendedSqlDataset
                    ? `/dashboard/lab?tab=sql&dataset=${project.recommendedSqlDataset}`
                    : '/dashboard/lab?tab=sql'
                }
                state={{
                  tab: 'sql',
                  sql: project.editorLanguage === 'sql' ? code : undefined,
                  datasetId: project.recommendedSqlDataset,
                  title: project.title,
                  courseTitle: 'Layihələr və Praktika',
                  lessonTitle: project.title,
                }}
                variant="outline"
                size="sm"
                data-testid="project-open-sql-lab"
              >
                <Database className="h-3.5 w-3.5 text-[#4338CA]" />
                SQL Playground-da aç
              </ButtonLink>
            )}
            <WhatsAppSupportButton
              courseTitle="Layihələr və Praktika"
              lessonTitle={project.title}
              exerciseTitle={project.title}
              label="Müəllimdən soruş"
              size="sm"
              variant="subtle"
              testId="project-whatsapp-support-link"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-zinc-900 px-2 py-0.5 font-mono text-xs font-bold text-white">
              Layihə #{String(project.order).padStart(2, '0')}
            </span>
            <Badge
              variant={
                project.difficulty === 'beginner'
                  ? 'success'
                  : project.difficulty === 'intermediate'
                    ? 'amber'
                    : 'danger'
              }
            >
              {PROJECT_DIFFICULTY_LABELS[project.difficulty]}
            </Badge>
            <Badge variant="brand">{PROJECT_LANGUAGE_LABELS[project.language]}</Badge>
            <Badge variant="neutral">
              <Clock className="h-3 w-3" />~{project.estimatedHours} saat
            </Badge>
            <Badge variant={STATUS_BADGE_VARIANT[status]} data-testid="project-detail-status-badge">
              {PROJECT_STATUS_LABELS[status]}
            </Badge>
            {lastRecord?.verificationSource && lastRecord.verificationSource !== 'none' && (
              <Badge
                variant={VERIFICATION_BADGE_VARIANT[lastRecord.verificationSource]}
                data-testid="project-verification-badge"
              >
                {PROJECT_VERIFICATION_LABELS[lastRecord.verificationSource]}
              </Badge>
            )}
          </div>
          <h1 className="font-display text-2xl font-extrabold text-[#18181B] sm:text-3xl">
            {project.title}
          </h1>
          <p className="max-w-4xl text-sm leading-relaxed text-zinc-600">
            {project.shortDescription}
          </p>
        </div>

        {project.runtimeNote && (
          <Alert variant="info" title={PROJECT_VALIDATION_LABELS[project.validationMode]}>
            {project.runtimeNote}
          </Alert>
        )}

        {/* Teacher Feedback Banner (visible whenever teacher reviewed this project) */}
        {lastRecord?.teacherFeedback && (
          <div
            data-testid="project-teacher-feedback-card"
            className={`rounded-2xl border p-4 text-sm ${
              status === 'needs_revision'
                ? 'border-rose-300 bg-rose-50/90 text-rose-950'
                : status === 'completed'
                  ? 'border-emerald-300 bg-emerald-50/90 text-emerald-950'
                  : 'border-indigo-200 bg-[#EEF2FF]/70 text-indigo-950'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-2 font-display text-sm font-bold">
                {status === 'needs_revision' ? (
                  <AlertTriangle className="h-4 w-4 text-rose-600" />
                ) : status === 'completed' ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <MessageSquare className="h-4 w-4 text-[#4338CA]" />
                )}
                {status === 'needs_revision'
                  ? 'Müəllim Düzəliş Tələb Etdi'
                  : status === 'completed'
                    ? 'Müəllim Layihəni Təsdiqlədi'
                    : 'Əvvəlki Müəllim Rəyi'}
              </p>
              {lastRecord.reviewedAt && (
                <span className="text-xs opacity-75">
                  {formatDateAz(lastRecord.reviewedAt)}
                </span>
              )}
            </div>
            <p className="mt-2 whitespace-pre-wrap leading-relaxed">{lastRecord.teacherFeedback}</p>
            {status === 'needs_revision' && (
              <p className="mt-2 text-xs font-semibold text-rose-800">
                Düzəlişləri redaktorda etdikdən sonra aşağıdakı bölmədən layihəni yenidən təslim edin.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Main Split: Specification (5 cols) + Integrated Workbench (7 cols) */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Left: Detailed Educational Specification */}
        <div className="min-w-0 space-y-4 xl:col-span-5">
          {/* Learning Objectives & Concepts */}
          <Card className="border-zinc-200/90">
            <CardHeader className="pb-2.5">
              <CardTitle as="h2" className="flex items-center gap-2 text-sm font-bold text-[#18181B]">
                <Target className="h-4 w-4 text-[#4338CA]" />
                Öyrənmə Məqsədləri və Tələb Olunan Mövzular
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0 text-xs">
              <ul className="list-disc space-y-1.5 pl-4 leading-relaxed text-zinc-700">
                {project.learningObjectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.requiredConcepts.map((concept) => (
                  <span
                    key={concept}
                    className="rounded-lg bg-[#EEF2FF] px-2 py-0.5 font-medium text-[#312E81]"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Functional Requirements & Expected Behavior */}
          <Card className="border-zinc-200/90">
            <CardHeader className="pb-2.5">
              <CardTitle as="h2" className="flex items-center gap-2 text-sm font-bold text-[#18181B]">
                <Code2 className="h-4 w-4 text-[#4338CA]" />
                Funksional Tələblər
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0 text-xs">
              <ul className="list-disc space-y-1.5 pl-4 leading-relaxed text-zinc-700">
                {project.functionalRequirements.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
              <div className="rounded-xl border border-zinc-200 bg-[#FAFAF9] p-3">
                <p className="font-semibold text-[#18181B]">Gözlənilən davranış:</p>
                <p className="mt-1 leading-relaxed text-zinc-600">{project.expectedBehavior}</p>
              </div>
            </CardContent>
          </Card>

          {/* Interactive Step-by-Step Checklist */}
          <Card className="border-zinc-200/90" data-testid="project-steps-card">
            <CardHeader className="pb-2.5">
              <div className="flex items-center justify-between gap-2">
                <CardTitle as="h2" className="flex items-center gap-2 text-sm font-bold text-[#18181B]">
                  <ListChecks className="h-4 w-4 text-emerald-600" />
                  Addım-addım İcra Planı
                </CardTitle>
                <Badge variant="neutral">
                  {checkedSteps.length}/{project.steps.length}
                </Badge>
              </div>
              <CardDescription className="text-xs">
                Tamamladığınız addımları işarələyərək öz irəliləyişinizi izləyin.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 pt-0 text-xs">
              {project.steps.map((stepText, idx) => {
                const checked = checkedSteps.includes(idx);
                return (
                  <label
                    key={idx}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-2.5 transition-colors ${
                      checked
                        ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-[#FAFAF9]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleToggleStep(idx)}
                      data-testid={`project-step-checkbox-${idx}`}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-zinc-300 text-[#4338CA] focus:ring-[#4338CA]"
                    />
                    <span className={checked ? 'line-through opacity-80' : 'leading-relaxed'}>
                      {stepText}
                    </span>
                  </label>
                );
              })}
            </CardContent>
          </Card>

          {/* Acceptance Criteria & Bonus Challenges */}
          <Card className="border-zinc-200/90">
            <CardHeader className="pb-2.5">
              <CardTitle as="h2" className="flex items-center gap-2 text-sm font-bold text-[#18181B]">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Qəbul Meyarları və Bonus Tapşırıqlar
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0 text-xs">
              <ul className="space-y-1.5 text-zinc-700">
                {project.acceptanceCriteria.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              {project.bonusChallenges.length > 0 && (
                <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-3">
                  <p className="flex items-center gap-1.5 font-semibold text-amber-950">
                    <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
                    Əlavə (Bonus) tapşırıqlar
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-amber-900">
                    {project.bonusChallenges.map((bonus) => (
                      <li key={bonus}>{bonus}</li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Progressive Hints (Never reveals complete solutions) */}
          <Card className="border-amber-200/80 bg-amber-50/40" data-testid="project-hints-card">
            <CardHeader className="pb-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle as="h2" className="flex items-center gap-2 text-sm font-bold text-[#18181B]">
                  <Lightbulb className="h-4 w-4 text-[#D97706]" />
                  Mərhələli İpucları ({revealedHintsCount}/{project.hints.length})
                </CardTitle>
                <div className="flex items-center gap-1.5">
                  {revealedHintsCount < project.hints.length && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setRevealedHintsCount((c) => Math.min(c + 1, project.hints.length))}
                      data-testid="project-reveal-hint-btn"
                    >
                      {revealedHintsCount === 0 ? 'İlk ipucunu göstər' : 'Növbəti ipucu'}
                    </Button>
                  )}
                  {revealedHintsCount > 0 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setRevealedHintsCount(0)}
                    >
                      Gizlət
                    </Button>
                  )}
                </div>
              </div>
              <CardDescription className="text-xs">
                Hazır həll verilmir — ilişdiyiniz yerdə istiqamət almaq üçün ipuclarını addım-addım
                açın.
              </CardDescription>
            </CardHeader>
            {revealedHintsCount > 0 && (
              <CardContent className="space-y-2 pt-0 text-xs">
                {project.hints.slice(0, revealedHintsCount).map((hint, idx) => (
                  <div
                    key={idx}
                    data-testid={`project-hint-${idx}`}
                    className="rounded-xl border border-amber-200 bg-white p-3 leading-relaxed text-amber-950"
                  >
                    <span className="font-bold text-[#D97706]">İpucu #{idx + 1}:</span> {hint}
                  </div>
                ))}
              </CardContent>
            )}
          </Card>
        </div>

        {/* Right: Integrated Coding Workbench, Tests & Submission */}
        <div className="min-w-0 space-y-4 xl:col-span-7">
          <CodeEditor
            id={`project-editor-${project.slug}`}
            value={code}
            onChange={(next) => {
              setCode(next);
              setDraftFeedback(null);
            }}
            language={project.editorLanguage}
            ariaLabel={`${project.title} layihə kod redaktoru`}
            filename={project.editorLanguage === 'sql' ? `${project.slug}.sql` : `${project.slug}.py`}
            minHeight="320px"
            maxHeight="540px"
            onRun={() =>
              void (hasAutomatedTests ? handleRunAutomatedTests() : handleRunFreeTrial())
            }
            onReset={handleResetStarter}
            testId="project-code-editor"
          />

          {/* Workbench Action Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-2xs">
            <div className="flex flex-wrap items-center gap-2">
              {hasAutomatedTests && (
                <Button
                  type="button"
                  variant="primary"
                  isLoading={running}
                  onClick={() => void handleRunAutomatedTests()}
                  data-testid="project-run-tests-btn"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {running ? loadingStage : 'Avtomatik testləri işə sal'}
                </Button>
              )}

              {project.editorLanguage === 'python' && (
                <Button
                  type="button"
                  variant={hasAutomatedTests ? 'outline' : 'primary'}
                  size={hasAutomatedTests ? 'sm' : 'md'}
                  isLoading={!hasAutomatedTests && running}
                  disabled={running}
                  onClick={() => void handleRunFreeTrial()}
                  data-testid="project-run-trial-btn"
                >
                  <Play className="h-4 w-4" />
                  {hasAutomatedTests ? 'Kodu sına' : running ? loadingStage : 'Kodu işə sal'}
                </Button>
              )}

              {running && (
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  onClick={handleStop}
                  data-testid="project-stop-btn"
                >
                  <Square className="h-3.5 w-3.5" />
                  Dayandır
                </Button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {project.editorLanguage === 'python' && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowStdin((prev) => !prev)}
                >
                  stdin {showStdin ? 'gizlət' : 'əlavə et'}
                </Button>
              )}
              <Button
                type="button"
                variant="outline"
                size="sm"
                isLoading={savingDraft}
                onClick={() => void handleSaveDraft()}
                data-testid="project-save-draft-btn"
              >
                <Save className="h-3.5 w-3.5" />
                Qaralamanı saxla
              </Button>
            </div>
          </div>

          {showStdin && project.editorLanguage === 'python' && (
            <Card className="border-zinc-200/90">
              <CardContent className="space-y-1.5 p-3.5">
                <label
                  htmlFor="project-stdin"
                  className="text-xs font-semibold text-zinc-600 uppercase"
                >
                  Sınaq Giriş Məlumatları (stdin — input() üçün)
                </label>
                <textarea
                  id="project-stdin"
                  value={stdin}
                  onChange={(e) => setStdin(e.target.value)}
                  rows={2}
                  spellCheck={false}
                  className="w-full rounded-xl border border-zinc-200 bg-[#FAFAF9] p-2.5 font-mono text-xs text-[#18181B] focus:border-[#4338CA] focus:bg-white focus:outline-none"
                />
              </CardContent>
            </Card>
          )}

          {draftFeedback && (
            <Alert variant="success" data-testid="project-draft-saved-alert">
              {draftFeedback}
            </Alert>
          )}

          {status === 'submitted' && lastRecord?.verificationSource === 'client_reported' && (
            <div
              data-testid="project-client-reported-banner"
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-950"
            >
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <div>
                  <p className="font-display text-sm font-bold">
                    Brauzer testləri keçdi — Müəllim yoxlamasına göndərildi
                  </p>
                  <p className="mt-0.5 text-amber-900">
                    Python kodunuz brauzer sandbox-unda testlərdən keçdi və müəllim yoxlaması
                    növbəsinə əlavə edildi. Təhlükəsizlik səbəbilə brauzer nəticəsi avtomatik
                    tamamlanma sayılmır — yekun tamamlanma müəllim kodunuzu yoxlayıb təsdiqlədikdən
                    sonra veriləcək.
                  </p>
                </div>
              </div>
              <ButtonLink to="/dashboard/projects" variant="outline" size="sm">
                Layihələr kataloqu
              </ButtonLink>
            </div>
          )}

          {status === 'completed' && (
            <div
              data-testid="project-completed-banner"
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-xs text-emerald-950"
            >
              <div className="flex items-start gap-2.5">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <p className="font-display text-sm font-bold">
                    Təbriklər! Bu layihə rəsmi olaraq təsdiqləndi və tamamlandı!
                  </p>
                  <p className="mt-0.5 text-emerald-900">
                    {lastRecord?.verificationSource === 'teacher_approved'
                      ? 'Layihəniz müəllim tərəfindən yoxlanılıb təsdiqləndi.'
                      : 'Layihəniz server tərəfindən təsdiqləndi.'}{' '}
                    İndi bonus tapşırıqları sınaya və ya kataloqdan növbəti layihəyə keçə bilərsiniz.
                  </p>
                </div>
              </div>
              <ButtonLink to="/dashboard/projects" variant="outline" size="sm">
                Növbəti layihəyə keç
              </ButtonLink>
            </div>
          )}

          {/* Python Outcome Panel */}
          {pythonOutcome && (
            <Card className="border-zinc-200/90" data-testid="project-python-outcome">
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge
                    variant={
                      pythonOutcome.status === 'passed'
                        ? 'success'
                        : pythonOutcome.status === 'timeout'
                          ? 'amber'
                          : 'danger'
                    }
                    data-testid="project-run-status-badge"
                  >
                    {pythonOutcome.status === 'passed'
                      ? pythonOutcome.testResults.length > 0
                        ? 'Bütün avtomatik testlər keçdi!'
                        : 'Uğurla icra olundu'
                      : pythonOutcome.runtimeError
                        ? 'Python mühiti yüklənmədi'
                        : pythonOutcome.status === 'timeout'
                          ? pythonOutcome.cancelled
                            ? 'İcra dayandırıldı'
                            : 'İcra vaxtı bitdi'
                          : pythonOutcome.status === 'error'
                            ? 'İcra xətası'
                            : 'Bəzi testlər keçmədi'}
                  </Badge>
                  <span className="text-xs text-zinc-500">{pythonOutcome.executionTimeMs} ms</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-3 pt-0">
                {pythonOutcome.runtimeError && (
                  <Alert variant="error" title="Python WebAssembly mühiti işə düşmədi">
                    <div className="space-y-2.5">
                      <p className="text-xs">{pythonOutcome.stderr}</p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          handleStop();
                          void handleRunAutomatedTests();
                        }}
                        data-testid="retry-python-runtime-btn"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Yenidən cəhd et
                      </Button>
                    </div>
                  </Alert>
                )}

                {pythonOutcome.stdout && (
                  <div>
                    <p className="mb-1 text-[11px] font-semibold text-zinc-500 uppercase">
                      Standart Çıxış (stdout)
                    </p>
                    <pre
                      data-testid="project-stdout"
                      className="max-h-56 overflow-auto rounded-xl bg-[#18181B] p-3 font-mono text-xs whitespace-pre-wrap text-emerald-300"
                    >
                      {pythonOutcome.stdout}
                    </pre>
                  </div>
                )}

                {pythonOutcome.stderr && !pythonOutcome.runtimeError && (
                  <div>
                    <p className="mb-1 text-[11px] font-semibold text-red-600 uppercase">
                      Xəta Çıxışı (stderr)
                    </p>
                    <pre
                      data-testid="project-stderr"
                      className="max-h-56 overflow-auto rounded-xl bg-red-950 p-3 font-mono text-xs whitespace-pre-wrap text-red-200"
                    >
                      {pythonOutcome.stderr}
                    </pre>
                  </div>
                )}

                {pythonErrorExplanation && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/85 p-3 text-xs text-amber-950">
                    <p className="font-semibold">
                      Xəta izahı ({pythonErrorExplanation.errorType}): {pythonErrorExplanation.title}
                    </p>
                    <p className="mt-0.5 leading-relaxed">{pythonErrorExplanation.hint}</p>
                  </div>
                )}

                {pythonOutcome.testResults.length > 0 && (
                  <div className="space-y-1.5" data-testid="project-test-results">
                    <p className="text-[11px] font-semibold text-zinc-500 uppercase">
                      Avtomatik Test Nəticələri (
                      {pythonOutcome.testResults.filter((t) => t.passed).length}/
                      {pythonOutcome.testResults.length})
                    </p>
                    {pythonOutcome.testResults.map((tr, i) => (
                      <div
                        key={i}
                        className={`rounded-xl border px-3 py-2 text-xs ${
                          tr.passed
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                            : 'border-red-200 bg-red-50 text-red-950'
                        }`}
                      >
                        <p className="font-semibold">
                          {tr.passed ? '✓' : '✗'} {tr.label}
                        </p>
                        {tr.error && <p className="mt-0.5 font-mono text-[11px]">{tr.error}</p>}
                      </div>
                    ))}
                  </div>
                )}

                {project.validationMode === 'hybrid' &&
                  pythonOutcome.status === 'passed' &&
                  pythonOutcome.testResults.length > 0 && (
                    <Alert variant="info">
                      Avtomatik əsas testlər uğurla keçdi! Bu layihə hibrid yoxlama rejiminə malik
                      olduğu üçün aşağıdakı formdan yekun həllinizi müəllim yoxlamasına göndərin.
                    </Alert>
                  )}
              </CardContent>
            </Card>
          )}

          {/* SQL Project Outcome Panel (e.g., database-driven-lms) */}
          {sqlOutcome && (
            <Card className="border-zinc-200/90" data-testid="project-sql-outcome">
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge
                    variant={
                      sqlOutcome.status === 'passed'
                        ? 'success'
                        : sqlOutcome.status === 'timeout'
                          ? 'amber'
                          : 'danger'
                    }
                    data-testid="project-sql-status-badge"
                  >
                    {sqlOutcome.status === 'passed'
                      ? 'Bütün SQL yoxlamaları keçdi!'
                      : sqlOutcome.runtimeError
                        ? 'SQLite mühiti yüklənmədi'
                        : sqlOutcome.status === 'timeout'
                          ? 'Vaxt limiti bitdi'
                          : 'SQL yoxlamasında uyğunsuzluq var'}
                  </Badge>
                  <span className="text-xs text-zinc-500">{sqlOutcome.executionTimeMs} ms</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 pt-0">
                {sqlOutcome.error && (
                  <div className="space-y-2">
                    <pre className="overflow-x-auto rounded-xl bg-red-950 p-3 font-mono text-xs whitespace-pre-wrap text-red-200">
                      {sqlOutcome.error}
                    </pre>
                    {sqlErrorExplanation && (
                      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
                        <p className="font-semibold">
                          Xəta izahı ({sqlErrorExplanation.errorType}): {sqlErrorExplanation.title}
                        </p>
                        <p className="mt-0.5">{sqlErrorExplanation.hint}</p>
                      </div>
                    )}
                  </div>
                )}

                {sqlOutcome.checkResults.length > 0 && (
                  <div className="space-y-1.5" data-testid="project-sql-check-results">
                    <p className="text-[11px] font-semibold text-zinc-500 uppercase">
                      SQL Sxem və Sorğu Yoxlamaları (
                      {sqlOutcome.checkResults.filter((c) => c.passed).length}/
                      {sqlOutcome.checkResults.length})
                    </p>
                    {sqlOutcome.checkResults.map((chk) => (
                      <div
                        key={chk.id}
                        className={`rounded-xl border px-3 py-2 text-xs ${
                          chk.passed
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                            : 'border-red-200 bg-red-50 text-red-950'
                        }`}
                      >
                        <p className="font-semibold">
                          {chk.passed ? '✓' : '✗'} {chk.label}
                        </p>
                        {chk.error && <p className="mt-0.5 font-mono text-[11px]">{chk.error}</p>}
                      </div>
                    ))}
                  </div>
                )}

                {sqlOutcome.results.filter((r) => r.columns.length > 0).length > 0 && (
                  <div className="space-y-3">
                    {sqlOutcome.results
                      .filter((r) => r.columns.length > 0)
                      .map((res) => (
                        <SqlResultTable key={res.statementIndex} result={res} />
                      ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Teacher Review Submission Form (for hybrid & teacher_review projects) */}
          {requiresTeacherReview && (
            <Card
              className="border-[#4338CA]/30 bg-[#FAFAF9]"
              data-testid="project-teacher-submission-card"
            >
              <CardHeader className="pb-3">
                <CardTitle as="h2" className="flex items-center gap-2 text-base text-[#18181B]">
                  <Send className="h-4 w-4 text-[#4338CA]" />
                  Müəllim Yoxlamasına Göndər
                </CardTitle>
                <CardDescription className="text-xs">
                  Bu layihə real-dünya arxitekturası tələb etdiyi üçün yekun tamamlanma müəllim
                  tərəfindən kod və izah yoxlandıqdan sonra təsdiqlənir.
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                <form onSubmit={handleSubmitForTeacherReview} className="space-y-4">
                  <div className="space-y-1">
                    <label
                      htmlFor="project-repo-url"
                      className="block text-xs font-semibold text-[#18181B]"
                    >
                      GitHub / Repozitoriya keçidi (istəyə bağlı, yalnız https://)
                    </label>
                    <input
                      id="project-repo-url"
                      type="url"
                      value={repoUrl}
                      onChange={(e) => setRepoUrl(e.target.value)}
                      placeholder="https://github.com/istifadeci/layihe"
                      data-testid="project-repo-url-input"
                      className="h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm text-[#18181B] placeholder:text-zinc-400 focus:border-[#4338CA] focus:ring-2 focus:ring-[#4338CA]/20 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="project-student-notes"
                      className="block text-xs font-semibold text-[#18181B]"
                    >
                      Həllinizin izahı və test qeydləri (məcburi, min. 20 simvol)
                    </label>
                    <textarea
                      id="project-student-notes"
                      value={studentNotes}
                      onChange={(e) => setStudentNotes(e.target.value)}
                      rows={4}
                      placeholder="Layihəni necə qurdunuz, hansı kənar halları test etdiniz və nəyi yaxşılaşdırmaq istərdiniz?"
                      data-testid="project-notes-textarea"
                      className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm text-[#18181B] placeholder:text-zinc-400 focus:border-[#4338CA] focus:ring-2 focus:ring-[#4338CA]/20 focus:outline-none"
                    />
                  </div>

                  {submitError && <Alert variant="error">{submitError}</Alert>}
                  {submitSuccess && (
                    <Alert variant="success" data-testid="project-submitted-banner">
                      {submitSuccess}
                    </Alert>
                  )}

                  {status === 'submitted' && lastRecord?.submittedAt && !submitSuccess && (
                    <div
                      data-testid="project-submitted-banner"
                      className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-950"
                    >
                      <p className="font-semibold">
                        Status: Göndərilib — Müəllim yoxlaması gözlənilir
                      </p>
                      {lastRecord.repoUrl && (
                        <a
                          href={lastRecord.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 font-medium text-[#4338CA] hover:underline"
                        >
                          {lastRecord.repoUrl}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Button
                      type="submit"
                      variant="primary"
                      isLoading={submittingReview}
                      data-testid="project-submit-review-btn"
                    >
                      <Send className="h-4 w-4" />
                      {status === 'needs_revision'
                        ? 'Düzəlişi yenidən göndər'
                        : status === 'submitted'
                          ? 'Təslimi yenilə'
                          : 'Müəllim yoxlamasına göndər'}
                    </Button>

                    <WhatsAppSupportButton
                      courseTitle="Layihələr və Praktika"
                      lessonTitle={project.title}
                      exerciseTitle={`${project.title} — Müəllim Yoxlaması`}
                      label="Müəllimə WhatsApp-da yaz"
                      size="sm"
                      variant="outline"
                      testId="project-submission-whatsapp-link"
                    />
                  </div>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const auth = useOptionalAuth();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <div className="space-y-4">
        <Alert variant="error" title="Layihə tapılmadı">
          Axtardığınız layihə mövcud deyil və ya ünvan yanlışdır.
        </Alert>
        <ButtonLink to="/dashboard/projects" variant="outline">
          <ArrowLeft className="h-4 w-4" />
          Layihələr kataloquna qayıt
        </ButtonLink>
      </div>
    );
  }

  return <ProjectDetailWorkbench project={project} studentId={auth?.user?.profile.id} />;
}
