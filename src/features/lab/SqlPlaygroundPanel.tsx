import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Database,
  Lightbulb,
  Play,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Square,
  Table2,
  Trash2,
} from 'lucide-react';
import type {
  SqlExerciseAttemptRecord,
  StudentCodeDraft,
  StudentSqlExercisesSummary,
} from '@shared/types/domain';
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
import { apiRequest, ApiError } from '@/lib/apiClient';
import {
  getSqlDatasetById,
  SQL_DATASETS,
  SQLITE_VS_POSTGRESQL_GUIDE,
  type SqlDatasetId,
} from '@/features/sql-runner/sqlDatasets';
import {
  DEFAULT_SQL_TIMEOUT_MS,
  MAX_SQL_OUTPUT_CHARS,
  MAX_SQL_ROWS_PER_STATEMENT,
  MAX_SQL_STATEMENTS,
  SQLJS_RUNTIME_VERSION,
  type SqlExecutionOutcome,
  type SqlExerciseValidationOutcome,
  type SqlSchemaTable,
} from '@/features/sql-runner/sqlEngine';
import { explainSqlError } from '@/features/sql-runner/sqlErrorExplainer';
import {
  getSqlExerciseById,
  SQL_PRACTICE_EXERCISES,
  type SqlExerciseDifficulty,
} from '@/features/sql-runner/sqlExercises';
import {
  initSqlDataset,
  preloadSqlRuntime,
  resetSharedSqlRunner,
  runSqlPlaygroundQuery,
  validateSqlPlaygroundExercise,
} from '@/features/sql-runner/sqlRunner';
import { SqlResultTable } from './SqlResultTable';
import { SqlSchemaBrowser } from './SqlSchemaBrowser';

export interface SqlPlaygroundExecutor {
  initDataset: typeof initSqlDataset;
  runQuery: typeof runSqlPlaygroundQuery;
  validateExercise: typeof validateSqlPlaygroundExercise;
  stop: () => void;
}

export interface SqlPlaygroundPanelProps {
  initialSql?: string;
  initialDatasetId?: SqlDatasetId;
  initialExerciseId?: string;
  initialTitle?: string;
  courseTitle?: string;
  lessonTitle?: string;
  storageKey?: string;
  executor?: SqlPlaygroundExecutor;
}

type SqlMode = 'sandbox' | 'exercises';

interface StoredSqlState {
  datasetId: SqlDatasetId;
  sql: string;
  solvedExerciseIds: string[];
}

function readStoredSqlState(storageKey?: string): StoredSqlState | null {
  if (!storageKey || typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredSqlState>;
    const validDataset = SQL_DATASETS.some((d) => d.id === parsed.datasetId)
      ? (parsed.datasetId as SqlDatasetId)
      : 'academy_demo';
    return {
      datasetId: validDataset,
      sql: typeof parsed.sql === 'string' ? parsed.sql : '',
      solvedExerciseIds: Array.isArray(parsed.solvedExerciseIds)
        ? parsed.solvedExerciseIds.filter((x): x is string => typeof x === 'string')
        : [],
    };
  } catch {
    return null;
  }
}

function writeStoredSqlState(storageKey: string | undefined, data: StoredSqlState): void {
  if (!storageKey || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(data));
  } catch {
    // Ignore localStorage quota/privacy errors
  }
}

export function SqlPlaygroundPanel({
  initialSql,
  initialDatasetId,
  initialExerciseId,
  initialTitle,
  courseTitle = 'SQL və Verilənlər Bazası',
  lessonTitle = 'Praktika Laboratoriyası (SQL Playground)',
  storageKey,
  executor,
}: SqlPlaygroundPanelProps) {
  const auth = useOptionalAuth();
  const canSyncServer = Boolean(auth?.user?.isActiveStudent && !executor);
  const savedState = useMemo(() => readStoredSqlState(storageKey), [storageKey]);
  const initialExercise = initialExerciseId ? getSqlExerciseById(initialExerciseId) : undefined;

  const [mode, setMode] = useState<SqlMode>(initialExercise ? 'exercises' : 'sandbox');
  const [datasetId, setDatasetId] = useState<SqlDatasetId>(
    initialExercise?.datasetId ?? initialDatasetId ?? savedState?.datasetId ?? 'academy_demo',
  );
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>(
    initialExercise?.id ?? SQL_PRACTICE_EXERCISES[0]!.id,
  );
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | SqlExerciseDifficulty>('all');
  const [solvedExerciseIds, setSolvedExerciseIds] = useState<string[]>(
    savedState?.solvedExerciseIds ?? [],
  );

  const [sql, setSql] = useState<string>(() => {
    if (typeof initialSql === 'string' && initialSql.trim().length > 0) return initialSql;
    if (initialExercise) return initialExercise.starterSql;
    if (savedState?.sql && savedState.sql.trim().length > 0) return savedState.sql;
    return getSqlDatasetById(initialDatasetId ?? savedState?.datasetId ?? 'academy_demo').defaultQuery;
  });

  const [schema, setSchema] = useState<SqlSchemaTable[]>([]);
  const [loadingSchema, setLoadingSchema] = useState(true);
  const [resettingDb, setResettingDb] = useState(false);
  const [dbResetMessage, setDbResetMessage] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [loadingStage, setLoadingStage] = useState('SQL sorğusu icra olunur...');
  const [runOutcome, setRunOutcome] = useState<SqlExecutionOutcome | null>(null);
  const [validationOutcome, setValidationOutcome] = useState<SqlExerciseValidationOutcome | null>(
    null,
  );
  const [schemaError, setSchemaError] = useState<string | null>(null);
  const [showHints, setShowHints] = useState(false);
  const [showDialectGuide, setShowDialectGuide] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [draftSyncNotice, setDraftSyncNotice] = useState<string | null>(null);
  const [serverVerifiedAttempt, setServerVerifiedAttempt] =
    useState<SqlExerciseAttemptRecord | null>(null);

  const mountedRef = useRef(true);
  const runningRef = useRef(false);
  const sqlRef = useRef(sql);
  const datasetIdRef = useRef(datasetId);
  const modeRef = useRef(mode);
  const selectedExerciseIdRef = useRef(selectedExerciseId);

  sqlRef.current = sql;
  datasetIdRef.current = datasetId;
  modeRef.current = mode;
  selectedExerciseIdRef.current = selectedExerciseId;

  const activeDataset = useMemo(() => getSqlDatasetById(datasetId), [datasetId]);
  const activeExercise = useMemo(
    () => getSqlExerciseById(selectedExerciseId) ?? SQL_PRACTICE_EXERCISES[0]!,
    [selectedExerciseId],
  );

  const filteredExercises = useMemo(() => {
    if (difficultyFilter === 'all') return SQL_PRACTICE_EXERCISES;
    return SQL_PRACTICE_EXERCISES.filter((ex) => ex.difficulty === difficultyFilter);
  }, [difficultyFilter]);

  const effectiveExecutor = useMemo<SqlPlaygroundExecutor>(
    () =>
      executor ?? {
        initDataset: initSqlDataset,
        runQuery: runSqlPlaygroundQuery,
        validateExercise: validateSqlPlaygroundExercise,
        stop: resetSharedSqlRunner,
      },
    [executor],
  );
  const executorRef = useRef(effectiveExecutor);
  executorRef.current = effectiveExecutor;

  useEffect(() => {
    if (!executor) {
      preloadSqlRuntime();
    }
  }, [executor]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (runningRef.current) {
        executorRef.current.stop();
      }
    };
  }, []);

  const loadDatasetSchema = useCallback(async (targetDatasetId: SqlDatasetId, reset = false) => {
    if (reset) {
      setResettingDb(true);
    } else {
      setLoadingSchema(true);
    }
    setSchemaError(null);
    setDbResetMessage(null);

    try {
      const res = await executorRef.current.initDataset(targetDatasetId, {
        reset,
        onStatus: (stage) => {
          if (mountedRef.current) setLoadingStage(stage);
        },
      });
      if (!mountedRef.current) return;
      if (res.error) {
        setSchemaError(res.error);
      } else {
        setSchema(res.schema);
        if (reset) {
          setDbResetMessage(
            `"${getSqlDatasetById(targetDatasetId).title}" verilənlər bazası ilkin vəziyyətinə qaytarıldı.`,
          );
        }
      }
    } catch (err) {
      if (!mountedRef.current) return;
      setSchemaError(
        err instanceof Error ? err.message : 'SQLite verilənlər bazası yüklənə bilmədi.',
      );
    } finally {
      if (mountedRef.current) {
        setLoadingSchema(false);
        setResettingDb(false);
      }
    }
  }, []);

  useEffect(() => {
    void loadDatasetSchema(datasetId, false);
  }, [datasetId, loadDatasetSchema]);

  // Cross-device server hydration for solved SQL exercises and saved SQL draft
  useEffect(() => {
    if (!canSyncServer) return;
    const controller = new AbortController();

    apiRequest<StudentSqlExercisesSummary>('/api/student/sql-exercises', {
      signal: controller.signal,
    })
      .then((summary) => {
        if (controller.signal.aborted) return;
        setSolvedExerciseIds(summary.solved_exercise_ids);
      })
      .catch(() => {
        // Keep cached solved list if offline
      });

    if (!initialSql && !initialExerciseId) {
      apiRequest<StudentCodeDraft[]>('/api/student/drafts', { signal: controller.signal })
        .then((drafts) => {
          if (controller.signal.aborted) return;
          const sqlDraft = drafts.find(
            (d) => d.scope_type === 'sql_playground' && d.scope_key === 'default',
          );
          if (sqlDraft && sqlDraft.code.trim().length > 0) {
            if (
              sqlDraft.dataset_id &&
              SQL_DATASETS.some((ds) => ds.id === sqlDraft.dataset_id)
            ) {
              setDatasetId(sqlDraft.dataset_id as SqlDatasetId);
            }
            setSql(sqlDraft.code);
          }
        })
        .catch(() => {
          // Keep cached SQL draft silently
        });
    }

    return () => controller.abort();
  }, [canSyncServer, initialSql, initialExerciseId]);

  const handleSaveServerDraft = useCallback(async () => {
    if (!canSyncServer) return;
    setSavingDraft(true);
    setDraftSyncNotice(null);
    try {
      await apiRequest<StudentCodeDraft>('/api/student/drafts', {
        method: 'PUT',
        body: {
          scope_type: 'sql_playground',
          scope_key: 'default',
          language: 'sql',
          code: sqlRef.current,
          stdin_text: null,
          dataset_id: datasetIdRef.current,
        },
      });
      if (mountedRef.current) {
        setDraftSyncNotice('SQL qaralaması serverdə saxlanıldı.');
      }
    } catch {
      if (mountedRef.current) {
        setDraftSyncNotice('Serverlə sinxronlaşma alınmadı.');
      }
    } finally {
      if (mountedRef.current) setSavingDraft(false);
    }
  }, [canSyncServer]);

  useEffect(() => {
    const handle = setTimeout(() => {
      writeStoredSqlState(storageKey, {
        datasetId,
        sql,
        solvedExerciseIds,
      });
    }, 350);
    return () => clearTimeout(handle);
  }, [storageKey, datasetId, sql, solvedExerciseIds]);

  const handleSelectDataset = (nextDatasetId: SqlDatasetId) => {
    setDatasetId(nextDatasetId);
    setRunOutcome(null);
    setValidationOutcome(null);
    setDbResetMessage(null);
    if (mode === 'sandbox') {
      setSql(getSqlDatasetById(nextDatasetId).defaultQuery);
    }
  };

  const handleSelectExercise = (exerciseId: string) => {
    const ex = getSqlExerciseById(exerciseId);
    if (!ex) return;
    setMode('exercises');
    setSelectedExerciseId(ex.id);
    setDatasetId(ex.datasetId);
    setSql(ex.starterSql);
    setRunOutcome(null);
    setValidationOutcome(null);
    setShowHints(false);
    setDbResetMessage(null);
  };

  const handleSwitchMode = (nextMode: SqlMode) => {
    setMode(nextMode);
    setRunOutcome(null);
    setValidationOutcome(null);
    setDbResetMessage(null);
    if (nextMode === 'exercises') {
      const ex = activeExercise;
      setDatasetId(ex.datasetId);
      setSql(ex.starterSql);
      setShowHints(false);
    } else {
      setSql(activeDataset.defaultQuery);
    }
  };

  const handleResetEditor = useCallback(() => {
    if (modeRef.current === 'exercises') {
      const ex = getSqlExerciseById(selectedExerciseIdRef.current);
      if (ex) setSql(ex.starterSql);
    } else {
      setSql(getSqlDatasetById(datasetIdRef.current).defaultQuery);
    }
    setRunOutcome(null);
    setValidationOutcome(null);
  }, []);

  const handleRunQuery = useCallback(
    async (overrideSql?: string) => {
      if (runningRef.current) return;
      const queryText = overrideSql ?? sqlRef.current;
      runningRef.current = true;
      setRunning(true);
      setLoadingStage('SQL sorğusu icra olunur...');
      setValidationOutcome(null);
      setDbResetMessage(null);

      try {
        const res = await effectiveExecutor.runQuery(datasetIdRef.current, queryText, {
          timeoutMs: DEFAULT_SQL_TIMEOUT_MS,
          onStatus: (stage) => {
            if (mountedRef.current) setLoadingStage(stage);
          },
        });
        if (!mountedRef.current) return;
        setRunOutcome(res);
        if (res.schema.length > 0) {
          setSchema(res.schema);
        }
      } catch (err) {
        if (!mountedRef.current) return;
        setRunOutcome({
          status: 'error',
          datasetId: datasetIdRef.current,
          results: [],
          schema: [],
          error: err instanceof Error ? err.message : 'SQL icrası zamanı xəta baş verdi.',
          executionTimeMs: 0,
        });
      } finally {
        if (mountedRef.current) {
          runningRef.current = false;
          setRunning(false);
        }
      }
    },
    [effectiveExecutor],
  );

  const handleValidateExercise = useCallback(async () => {
    if (runningRef.current) return;
    const ex = getSqlExerciseById(selectedExerciseIdRef.current);
    if (!ex) return;

    runningRef.current = true;
    setRunning(true);
    setLoadingStage('SQL həlli təmiz bazada yoxlanılır...');
    setRunOutcome(null);
    setDbResetMessage(null);
    setServerVerifiedAttempt(null);

    try {
      const res = await effectiveExecutor.validateExercise(ex.id, ex.datasetId, sqlRef.current, {
        timeoutMs: DEFAULT_SQL_TIMEOUT_MS,
        onStatus: (stage) => {
          if (mountedRef.current) setLoadingStage(stage);
        },
      });
      if (!mountedRef.current) return;
      setValidationOutcome(res);

      if (canSyncServer && !res.runtimeError && !res.cancelled) {
        try {
          const attempt = await apiRequest<SqlExerciseAttemptRecord>(
            `/api/student/sql-exercises/${encodeURIComponent(ex.id)}/attempts`,
            {
              method: 'POST',
              body: { submitted_sql: sqlRef.current },
            },
          );
          if (!mountedRef.current) return;
          setServerVerifiedAttempt(attempt);
          if (attempt.is_passed && attempt.server_verified) {
            setSolvedExerciseIds((prev) => (prev.includes(ex.id) ? prev : [...prev, ex.id]));
          }
        } catch (serverErr) {
          if (mountedRef.current && serverErr instanceof ApiError) {
            setValidationOutcome((prev) =>
              prev
                ? {
                    ...prev,
                    status: 'error',
                    error: serverErr.message,
                  }
                : prev,
            );
          }
        }
      } else if (res.status === 'passed') {
        setSolvedExerciseIds((prev) => (prev.includes(ex.id) ? prev : [...prev, ex.id]));
      }
    } catch (err) {
      if (!mountedRef.current) return;
      setValidationOutcome({
        status: 'error',
        exerciseId: ex.id,
        datasetId: ex.datasetId,
        results: [],
        validation: null,
        error: err instanceof Error ? err.message : 'SQL yoxlaması zamanı xəta baş verdi.',
        executionTimeMs: 0,
      });
    } finally {
      if (mountedRef.current) {
        runningRef.current = false;
        setRunning(false);
      }
    }
  }, [effectiveExecutor, canSyncServer]);

  const handleEditorShortcutRun = useCallback(() => {
    if (modeRef.current === 'exercises') {
      void handleValidateExercise();
    } else {
      void handleRunQuery();
    }
  }, [handleRunQuery, handleValidateExercise]);

  const handlePreviewTable = (tableName: string) => {
    const previewQuery = `SELECT * FROM "${tableName.replace(/"/g, '""')}" LIMIT 20;`;
    setSql(previewQuery);
    void handleRunQuery(previewQuery);
  };

  const handleStop = () => {
    effectiveExecutor.stop();
  };

  const handleResetDatabase = () => {
    setRunOutcome(null);
    setValidationOutcome(null);
    void loadDatasetSchema(datasetId, true);
  };

  const activeErrorText = validationOutcome?.error ?? runOutcome?.error ?? null;
  const activeRuntimeError = Boolean(
    validationOutcome?.runtimeError || runOutcome?.runtimeError || schemaError,
  );
  const activeCancelled = Boolean(validationOutcome?.cancelled || runOutcome?.cancelled);

  const errorExplanation = useMemo(() => {
    if (!activeErrorText || activeRuntimeError || activeCancelled) return null;
    return explainSqlError(activeErrorText);
  }, [activeErrorText, activeRuntimeError, activeCancelled]);

  const activeResults = validationOutcome?.results ?? runOutcome?.results ?? [];
  const activeElapsedMs = validationOutcome?.executionTimeMs ?? runOutcome?.executionTimeMs ?? null;
  const activeStatus = validationOutcome?.status ?? runOutcome?.status ?? null;

  const activeSupportTitle =
    mode === 'exercises'
      ? activeExercise.title
      : initialTitle || `SQL Playground (${activeDataset.title})`;

  return (
    <div className="space-y-5" data-testid="sql-playground-panel">
      {/* Mode Switcher & Isolation Banner */}
      <Card className="border-zinc-200/90">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label="SQL Playground rejimləri"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'sandbox'}
                onClick={() => handleSwitchMode('sandbox')}
                data-testid="sql-mode-sandbox-btn"
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  mode === 'sandbox'
                    ? 'bg-[#4338CA] text-white shadow-2xs'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                <Database className="h-3.5 w-3.5" />
                Sərbəst SQL Praktikası
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'exercises'}
                onClick={() => handleSwitchMode('exercises')}
                data-testid="sql-mode-exercises-btn"
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  mode === 'exercises'
                    ? 'bg-[#4338CA] text-white shadow-2xs'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                <BookOpenCheck className="h-3.5 w-3.5" />
                SQL Məşqləri ({solvedExerciseIds.length}/{SQL_PRACTICE_EXERCISES.length})
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <Badge variant="brand">SQLite WASM v{SQLJS_RUNTIME_VERSION}</Badge>
              <Badge variant="success">
                <ShieldCheck className="h-3 w-3" />
                İstehsalat bazasından tam izolyasiya
              </Badge>
            </div>
          </div>
          <CardDescription>
            Bütün SQL sorğuları yalnız brauzerinizdəki müvəqqəti uydurma SQLite verilənlər
            bazasında icra olunur — Kodera-nın real Supabase bazasına heç bir qoşulma yoxdur.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-3 pt-0">
          {mode === 'sandbox' ? (
            <>
              <div
                role="group"
                aria-label="Nümunə verilənlər bazaları"
                className="flex flex-wrap gap-2"
              >
                {SQL_DATASETS.map((ds) => {
                  const selected = ds.id === datasetId;
                  return (
                    <button
                      key={ds.id}
                      type="button"
                      onClick={() => handleSelectDataset(ds.id)}
                      data-testid={`sql-dataset-${ds.id}`}
                      aria-pressed={selected}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        selected
                          ? 'border-[#4338CA] bg-[#EEF2FF] text-[#312E81]'
                          : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50'
                      }`}
                    >
                      <Database className="h-3.5 w-3.5 shrink-0" />
                      <span>{ds.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FAFAF9] px-3 py-2 text-xs text-zinc-600">
                <p className="min-w-0">
                  <span className="font-semibold text-[#18181B]">{activeDataset.title}:</span>{' '}
                  {activeDataset.shortDescription}
                </p>
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeDataset.quickSamples.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => {
                        setSql(sample.sql);
                        setRunOutcome(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 py-1 text-[11px] font-medium text-zinc-700 hover:border-[#4338CA]/40 hover:text-[#4338CA]"
                    >
                      <Sparkles className="h-3 w-3 text-[#F59E0B]" />
                      {sample.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { key: 'all', label: `Hamısı (${SQL_PRACTICE_EXERCISES.length})` },
                      { key: 'beginner', label: 'Başlanğıc' },
                      { key: 'intermediate', label: 'Orta' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setDifficultyFilter(item.key)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                        difficultyFilter === item.key
                          ? 'bg-[#18181B] text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <span className="text-xs text-zinc-500">
                  SELECT, WHERE, ORDER BY, GROUP BY, JOIN, INSERT, UPDATE, DELETE və Subquery
                </span>
              </div>

              <div
                role="group"
                aria-label="SQL məşq siyahısı"
                className="flex flex-wrap gap-1.5"
              >
                {filteredExercises.map((ex) => {
                  const selected = ex.id === activeExercise.id;
                  const solved = solvedExerciseIds.includes(ex.id);
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => handleSelectExercise(ex.id)}
                      data-testid={`sql-exercise-btn-${ex.id}`}
                      aria-pressed={selected}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        selected
                          ? 'border-[#4338CA] bg-[#EEF2FF] text-[#312E81]'
                          : solved
                            ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 hover:bg-emerald-50'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                      }`}
                    >
                      {solved && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />}
                      <span>{ex.title}</span>
                      <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600">
                        {ex.topic}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Exercise Prompt Card */}
              <div
                data-testid="sql-active-exercise-card"
                className="rounded-xl border border-[#4338CA]/25 bg-[#EEF2FF]/45 p-4 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-sm font-bold text-[#18181B]">
                      {activeExercise.title}
                    </h3>
                    <Badge variant={activeExercise.difficulty === 'beginner' ? 'success' : 'amber'}>
                      {activeExercise.difficulty === 'beginner' ? 'Başlanğıc' : 'Orta'}
                    </Badge>
                    <Badge variant="brand">{activeExercise.topic}</Badge>
                  </div>
                  <Badge variant="neutral">Baza: {activeDataset.title}</Badge>
                </div>
                <p className="mt-2 leading-relaxed text-zinc-800">{activeExercise.prompt}</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowHints((prev) => !prev)}
                  >
                    <Lightbulb className="h-3.5 w-3.5 text-[#F59E0B]" />
                    İpucu ({activeExercise.hints.length})
                    {showHints ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </Button>
                  <span className="text-[11px] text-zinc-500">
                    Gözlənilən sütunlar:{' '}
                    <code className="font-mono font-semibold text-zinc-700">
                      {activeExercise.expectedColumnLabels.join(', ')}
                    </code>
                  </span>
                </div>
                {showHints && (
                  <Alert variant="warning" title="İpucları" className="mt-2.5">
                    <ul className="list-disc space-y-1 pl-4 text-xs">
                      {activeExercise.hints.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </Alert>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {dbResetMessage && <Alert variant="success">{dbResetMessage}</Alert>}

      {/* Main Responsive Split: Schema Browser (left 4 cols) + Editor & Results (right 8 cols) */}
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-4">
          <SqlSchemaBrowser
            datasetTitle={activeDataset.title}
            schema={schema}
            loading={loadingSchema}
            resetting={resettingDb}
            onPreviewTable={handlePreviewTable}
            onResetDatabase={handleResetDatabase}
          />
        </div>

        <div className="min-w-0 space-y-4 xl:col-span-8">
          {/* CodeMirror 6 SQL Editor */}
          <div className="min-w-0 space-y-3">
            <CodeEditor
              id="sql-playground-editor"
              value={sql}
              onChange={setSql}
              language="sql"
              ariaLabel="SQL playground kod redaktoru"
              filename={`${datasetId}.sql`}
              minHeight="210px"
              maxHeight="400px"
              onRun={handleEditorShortcutRun}
              onReset={handleResetEditor}
              testId="sql-playground-editor"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-2xs">
              <div className="flex flex-wrap items-center gap-2">
                {mode === 'exercises' ? (
                  <>
                    <Button
                      type="button"
                      variant="primary"
                      isLoading={running}
                      onClick={() => void handleValidateExercise()}
                      data-testid="sql-validate-btn"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {running ? loadingStage : 'Həlli yoxla'}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={running}
                      onClick={() => void handleRunQuery()}
                      data-testid="sql-run-btn"
                    >
                      <Play className="h-3.5 w-3.5" />
                      Sorğunu sına
                    </Button>
                  </>
                ) : (
                  <Button
                    type="button"
                    variant="primary"
                    isLoading={running}
                    onClick={() => void handleRunQuery()}
                    data-testid="sql-run-btn"
                  >
                    <Play className="h-4 w-4" />
                    {running ? loadingStage : 'Sorğunu işə sal'}
                  </Button>
                )}

                {running && (
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={handleStop}
                    data-testid="sql-stop-btn"
                  >
                    <Square className="h-3.5 w-3.5" />
                    Dayandır
                  </Button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {canSyncServer && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    isLoading={savingDraft}
                    onClick={() => void handleSaveServerDraft()}
                    data-testid="sql-save-draft-btn"
                  >
                    <Save className="h-3.5 w-3.5" />
                    Serverdə saxla
                  </Button>
                )}
                {draftSyncNotice && (
                  <span className="text-xs font-medium text-emerald-700" data-testid="sql-draft-saved-notice">
                    {draftSyncNotice}
                  </span>
                )}
                {serverVerifiedAttempt?.is_passed && (
                  <Badge variant="success" data-testid="sql-server-verified-badge">
                    <ShieldCheck className="mr-1 h-3 w-3" />
                    Server tərəfindən təsdiqləndi
                  </Badge>
                )}
                <span className="hidden text-[11px] font-medium text-zinc-500 sm:inline">
                  Limit: {(DEFAULT_SQL_TIMEOUT_MS / 1000).toFixed(0)}s • Ctrl+Enter
                </span>
                <WhatsAppSupportButton
                  courseTitle={courseTitle}
                  lessonTitle={lessonTitle}
                  exerciseTitle={activeSupportTitle}
                  label="Müəllimdən soruş"
                  size="sm"
                  variant="outline"
                  testId="sql-whatsapp-support-link"
                />
              </div>
            </div>
          </div>

          {/* Results & Validation Diagnostics */}
          <Card className="border-zinc-200/90">
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle as="h3" className="flex items-center gap-2 text-sm font-bold text-[#18181B]">
                  <Table2 className="h-4 w-4 text-[#4338CA]" />
                  Sorğu Nəticələri
                </CardTitle>
                <div className="flex items-center gap-2">
                  {activeStatus && (
                    <>
                      <Badge
                        variant={
                          activeStatus === 'ok' || activeStatus === 'passed'
                            ? 'success'
                            : activeStatus === 'timeout'
                              ? 'amber'
                              : 'danger'
                        }
                        data-testid="sql-status-badge"
                      >
                        {activeStatus === 'passed'
                          ? 'Məşq keçildi!'
                          : activeStatus === 'ok'
                            ? 'Uğurla icra olundu'
                            : activeRuntimeError
                              ? 'SQLite yüklənmədi'
                              : activeStatus === 'timeout'
                                ? activeCancelled
                                  ? 'Dayandırıldı'
                                  : 'Vaxt limiti bitdi'
                                : activeStatus === 'failed'
                                  ? 'Uyğunsuzluq var'
                                  : 'SQL xətası'}
                      </Badge>
                      {activeElapsedMs !== null && (
                        <span className="text-xs font-medium text-zinc-500">
                          {activeElapsedMs} ms
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setRunOutcome(null);
                          setValidationOutcome(null);
                        }}
                        aria-label="SQL nəticələrini təmizlə"
                        className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 pt-0">
              {!runOutcome && !validationOutcome && !running && !schemaError && (
                <div className="rounded-xl border border-dashed border-zinc-300 bg-[#FAFAF9] p-5 text-center text-xs text-zinc-500">
                  Cədvəl nəticələrini görmək üçün{' '}
                  <span className="font-semibold text-[#18181B]">
                    {mode === 'exercises' ? 'Həlli yoxla' : 'Sorğunu işə sal'}
                  </span>{' '}
                  düyməsini sıxın və ya sxemdə hər hansı cədvəlin yanındakı{' '}
                  <span className="font-semibold text-[#4338CA]">Bax</span> düyməsini klikləyin.
                </div>
              )}

              {running && (
                <div className="flex items-center gap-2.5 rounded-xl border border-[#4338CA]/25 bg-[#EEF2FF]/60 px-4 py-3 text-xs font-medium text-[#312E81]">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#4338CA]" />
                  <span>{loadingStage}</span>
                </div>
              )}

              {activeRuntimeError && (
                <Alert variant="error" title="SQLite WebAssembly mühiti işə düşmədi">
                  <div className="space-y-3">
                    <p className="text-xs leading-relaxed">
                      {activeErrorText ||
                        schemaError ||
                        'SQLite WASM faylı yüklənərkən xəta baş verdi. Yenidən cəhd edin.'}
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        effectiveExecutor.stop();
                        void loadDatasetSchema(datasetId, false);
                      }}
                      data-testid="retry-sql-runtime-btn"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Yenidən cəhd et
                    </Button>
                  </div>
                </Alert>
              )}

              {/* Validation Feedback Card */}
              {validationOutcome?.validation && (
                <div
                  data-testid="sql-validation-banner"
                  className={`rounded-xl border p-4 text-xs ${
                    validationOutcome.validation.passed
                      ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950'
                      : 'border-amber-200 bg-amber-50/80 text-amber-950'
                  }`}
                >
                  <p className="font-display text-sm font-bold">
                    {validationOutcome.validation.passed ? '✓ ' : '✗ '}
                    {validationOutcome.validation.summary}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4">
                    {validationOutcome.validation.details.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* SQL Error + Deterministic Azerbaijani Explainer */}
              {activeErrorText && !activeRuntimeError && (
                <div className="space-y-2.5">
                  <div>
                    <p className="mb-1 text-[11px] font-semibold tracking-wide text-red-600 uppercase">
                      SQL Xəta Mesajı
                    </p>
                    <pre
                      data-testid="sql-error-output"
                      className="overflow-x-auto rounded-xl bg-red-950 p-3.5 font-mono text-xs whitespace-pre-wrap text-red-200"
                    >
                      {activeErrorText}
                    </pre>
                  </div>

                  {errorExplanation && (
                    <div
                      data-testid="sql-error-explanation"
                      className="rounded-xl border border-amber-200 bg-amber-50/85 p-3.5 text-xs text-amber-950"
                    >
                      <div className="flex items-start gap-2.5">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                        <div className="min-w-0 space-y-1">
                          <p className="font-display font-bold">
                            Xəta izahı ({errorExplanation.errorType}): {errorExplanation.title}
                          </p>
                          <p className="leading-relaxed text-amber-900/90">
                            {errorExplanation.hint}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Structured Sortable Result Tables */}
              {activeResults.length > 0 && (
                <div className="space-y-4">
                  {activeResults.map((stmtRes) => (
                    <SqlResultTable key={stmtRes.statementIndex} result={stmtRes} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Collapsible SQLite vs PostgreSQL Guide & Sandbox Resource Limits */}
      <Card className="border-zinc-200/90 bg-[#FAFAF9]" data-testid="sqlite-vs-postgresql-card">
        <CardHeader className="py-3.5">
          <button
            type="button"
            onClick={() => setShowDialectGuide((prev) => !prev)}
            aria-expanded={showDialectGuide}
            data-testid="toggle-dialect-guide-btn"
            className="flex w-full items-center justify-between gap-3 text-left"
          >
            <div className="flex min-w-0 items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#4338CA]" />
              <span className="font-display text-sm font-bold text-[#18181B]">
                SQLite vs PostgreSQL Fərqləri və Sandbox Limitləri
              </span>
            </div>
            {showDialectGuide ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-zinc-500" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-zinc-500" />
            )}
          </button>
        </CardHeader>

        {showDialectGuide && (
          <CardContent className="space-y-4 border-t border-zinc-200/80 pt-4 text-xs">
            <div className="rounded-xl border border-indigo-200/80 bg-[#EEF2FF]/60 p-3.5 text-indigo-950">
              <p className="font-semibold">Təhlükəsizlik və Resurs Limitləri</p>
              <p className="mt-1 leading-relaxed">
                Bu SQL Playground 100% brauzerdə izolyasiya olunmuş Web Worker daxilində SQLite
                WASM (<code className="font-mono">sql.js {SQLJS_RUNTIME_VERSION}</code>) işlədir və
                heç vaxt Kodera-nın istehsalat PostgreSQL bazasına qoşulmur. Təhlükəsizlik limitləri:{' '}
                <strong>{(DEFAULT_SQL_TIMEOUT_MS / 1000).toFixed(0)} san</strong> icra vaxtı,{' '}
                <strong>{MAX_SQL_ROWS_PER_STATEMENT}</strong> sətir/sorğu,{' '}
                <strong>{MAX_SQL_STATEMENTS}</strong> əmr/icra və{' '}
                <strong>{MAX_SQL_OUTPUT_CHARS.toLocaleString()}</strong> simvol çıxış limiti.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-zinc-900 text-zinc-100">
                  <tr>
                    <th scope="col" className="px-3 py-2 font-semibold">
                      Mövzu
                    </th>
                    <th scope="col" className="px-3 py-2 font-semibold">
                      SQLite (Brauzer Sandbox)
                    </th>
                    <th scope="col" className="px-3 py-2 font-semibold">
                      PostgreSQL (İstehsalat / Supabase)
                    </th>
                    <th scope="col" className="px-3 py-2 font-semibold">
                      Qeyd
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {SQLITE_VS_POSTGRESQL_GUIDE.map((row) => (
                    <tr key={row.topic} className="align-top">
                      <td className="px-3 py-2.5 font-semibold text-[#18181B]">{row.topic}</td>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-[#312E81]">
                        {row.sqliteExample}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-emerald-800">
                        {row.postgresqlExample}
                      </td>
                      <td className="px-3 py-2.5 leading-relaxed text-zinc-600">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
