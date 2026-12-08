import type { PublicExercise } from '@shared/types/domain';
import type { PythonRunOutcome } from '@/features/lessons/ExerciseBlock';
import type { WorkerOutboundMessage, WorkerRunRequest } from './harness';

/**
 * Cold WebAssembly bootstrap inactivity/completion window.
 * Refreshed on worker loading heartbeats up to MAX_BOOTSTRAP_TOTAL_MS so slow connections
 * downloading Pyodide (~13 MB) are not killed mid-stream at 90%, while genuinely stalled
 * connections still fail cleanly with a retry option.
 */
const BOOTSTRAP_STALL_TIMEOUT_MS = 45_000;
const MAX_BOOTSTRAP_TOTAL_MS = 95_000;

export const PYODIDE_RUNTIME_VERSION = '0.27.5';

export interface PythonWorkerLike {
  postMessage: (msg: WorkerRunRequest) => void;
  terminate: () => void;
  addEventListener: (
    type: 'message' | 'error',
    listener: (ev: MessageEvent<WorkerOutboundMessage> | ErrorEvent) => void,
  ) => void;
  removeEventListener: (
    type: 'message' | 'error',
    listener: (ev: MessageEvent<WorkerOutboundMessage> | ErrorEvent) => void,
  ) => void;
}

export type WorkerFactory = () => PythonWorkerLike;

function createBrowserPythonWorker(): PythonWorkerLike {
  return new Worker(new URL('./python.worker.ts', import.meta.url), {
    type: 'module',
  }) as unknown as PythonWorkerLike;
}

/**
 * Isolated browser Python execution manager using a dedicated Web Worker + Pyodide.
 *
 * SECURITY & RELIABILITY GUARANTEES:
 * - Student code NEVER runs on the backend.
 * - UI main thread NEVER freezes.
 * - Background `preload()` warms up Pyodide when a Python lesson opens without blocking UI.
 * - Infinite loops (e.g. `while True: pass`) are strictly terminated via `worker.terminate()`
 *   once `timeLimitMs` expires after runtime readiness.
 * - Cancelling/stopping settles pending promises immediately and clears all timers (zero leaks).
 */
export class PythonWorkerRunner {
  private worker: PythonWorkerLike | null = null;
  private isReady = false;
  private isWarmingUp = false;
  private factory: WorkerFactory;
  private activeCancel: ((reason?: string) => void) | null = null;

  constructor(factory: WorkerFactory = createBrowserPythonWorker) {
    this.factory = factory;
  }

  private ensureWorker(): PythonWorkerLike {
    if (!this.worker) {
      this.worker = this.factory();
      this.isReady = false;
      this.isWarmingUp = false;
    }
    return this.worker;
  }

  /**
   * Starts loading Pyodide in the background Web Worker when a lesson page mounts.
   * Safe to call multiple times; never interrupts an active run or existing warmup.
   */
  public preload(): void {
    if (this.isReady || this.isWarmingUp || this.activeCancel) return;
    if (typeof Worker === 'undefined' && this.factory === createBrowserPythonWorker) return;

    const worker = this.ensureWorker();
    this.isWarmingUp = true;
    const warmupId = `warmup_${Date.now()}`;

    const cleanup = () => {
      worker.removeEventListener('message', onMsg);
      worker.removeEventListener('error', onErr);
      this.isWarmingUp = false;
    };

    const onMsg = (event: MessageEvent<WorkerOutboundMessage> | ErrorEvent) => {
      if (!('data' in event) || !event.data) return;
      const msg = event.data;
      if (msg.type === 'ready') {
        this.isReady = true;
      }
      if (
        (msg.type === 'warmup_done' && msg.id === warmupId) ||
        (msg.type === 'init_error' && (!msg.id || msg.id === warmupId))
      ) {
        cleanup();
        if (msg.type === 'init_error' && this.worker === worker && !this.activeCancel) {
          this.worker.terminate();
          this.worker = null;
          this.isReady = false;
        }
      }
    };

    const onErr = () => {
      cleanup();
      if (this.worker === worker && !this.activeCancel) {
        this.worker.terminate();
        this.worker = null;
        this.isReady = false;
      }
    };

    worker.addEventListener('message', onMsg);
    worker.addEventListener('error', onErr);
    worker.postMessage({
      type: 'warmup',
      id: warmupId,
      code: '',
      maxOutputChars: 0,
      testCases: [],
    });
  }

  public terminate(reason = 'İcra istifadəçi tərəfindən dayandırıldı.'): void {
    const cancel = this.activeCancel;
    this.activeCancel = null;
    this.isWarmingUp = false;
    if (cancel) {
      cancel(reason);
    }
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
      this.isReady = false;
    }
  }

  public run(
    code: string,
    options: {
      stdin?: string;
      timeLimitMs: number;
      maxOutputChars: number;
      testCases: WorkerRunRequest['testCases'];
      onStatus?: (stage: string) => void;
    },
  ): Promise<PythonRunOutcome> {
    if (typeof Worker === 'undefined' && this.factory === createBrowserPythonWorker) {
      return Promise.resolve({
        status: 'error',
        stdout: '',
        stderr: 'Bu brauzer Web Worker dəstəkləmir; interaktiv Python mühiti işlədilə bilmədi.',
        executionTimeMs: 0,
        runtimeError: true,
        testResults: [],
      });
    }

    if (this.activeCancel) {
      this.terminate('Əvvəlki icra yeni sorğu ilə əvəz olundu.');
    }

    // Reuse an already-warming worker instead of killing its in-progress WebAssembly download!
    const worker = this.ensureWorker();
    const runId = `run_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const clampedLimit = Math.min(Math.max(options.timeLimitMs, 500), 15_000);
    const bootstrapStartedAt = Date.now();

    return new Promise<PythonRunOutcome>((resolve) => {
      let settled = false;
      let timer: ReturnType<typeof setTimeout> | null = null;
      let runPhaseStarted = this.isReady;

      const finish = (outcome: PythonRunOutcome) => {
        if (settled) return;
        settled = true;
        if (timer) {
          clearTimeout(timer);
          timer = null;
        }
        worker.removeEventListener('message', onMessage);
        worker.removeEventListener('error', onError);
        if (this.activeCancel === cancelCurrent) {
          this.activeCancel = null;
        }
        resolve(outcome);
      };

      const cancelCurrent = (reason?: string) => {
        finish({
          status: 'timeout',
          stdout: '',
          stderr: reason || 'İcra istifadəçi tərəfindən dayandırıldı.',
          executionTimeMs: 0,
          testResults: [],
          cancelled: true,
        });
      };

      this.activeCancel = cancelCurrent;

      const armTimer = (ms: number, isBootstrap: boolean) => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          if (settled) return;
          finish({
            status: isBootstrap ? 'error' : 'timeout',
            stdout: '',
            stderr: isBootstrap
              ? 'Python WebAssembly mühiti vaxtında yüklənmədi. İnternet bağlantınızı yoxlayın və "Yenidən cəhd et" düyməsini sıxın.'
              : `İcra vaxtı limiti (${(clampedLimit / 1000).toFixed(1)} san) aşıldı. Kodda sonsuz döngü ola bilər.`,
            executionTimeMs: ms,
            runtimeError: isBootstrap,
            testResults: [],
          });
          if (this.worker === worker) {
            this.worker.terminate();
            this.worker = null;
            this.isReady = false;
            this.isWarmingUp = false;
          }
        }, ms);
      };

      const onMessage = (event: MessageEvent<WorkerOutboundMessage> | ErrorEvent) => {
        if (!('data' in event)) return;
        const msg = event.data;
        if (!msg) return;

        if (msg.type === 'loading') {
          options.onStatus?.(msg.stage);
          // Refresh bootstrap timer on active download heartbeats up to MAX_BOOTSTRAP_TOTAL_MS
          if (!runPhaseStarted) {
            const elapsed = Date.now() - bootstrapStartedAt;
            const remainingMax = Math.max(5_000, MAX_BOOTSTRAP_TOTAL_MS - elapsed);
            armTimer(Math.min(BOOTSTRAP_STALL_TIMEOUT_MS, remainingMax), true);
          }
          return;
        }

        if (msg.type === 'ready') {
          this.isReady = true;
          this.isWarmingUp = false;
          if (!runPhaseStarted) {
            runPhaseStarted = true;
            options.onStatus?.('Python kodu icra olunur...');
            armTimer(clampedLimit, false);
          }
          return;
        }

        if (
          msg.type === 'init_error' &&
          (!msg.id || msg.id === runId || msg.id.startsWith('warmup_'))
        ) {
          finish({
            status: 'error',
            stdout: '',
            stderr: msg.message,
            executionTimeMs: 0,
            runtimeError: true,
            testResults: [],
          });
          if (this.worker === worker) {
            this.worker.terminate();
            this.worker = null;
            this.isReady = false;
            this.isWarmingUp = false;
          }
          return;
        }

        if (msg.type === 'result' && msg.id === runId) {
          finish({
            status: msg.status,
            stdout: msg.stdout,
            stderr: msg.stderr,
            executionTimeMs: msg.executionTimeMs,
            testResults: msg.testResults,
          });
        }
      };

      const onError = (ev: MessageEvent<WorkerOutboundMessage> | ErrorEvent) => {
        const message =
          'message' in ev && ev.message
            ? ev.message
            : 'Python Web Worker mühitində yükləmə xətası baş verdi.';
        finish({
          status: 'error',
          stdout: '',
          stderr: message,
          executionTimeMs: 0,
          runtimeError: !this.isReady,
          testResults: [],
        });
        if (this.worker === worker) {
          this.worker.terminate();
          this.worker = null;
          this.isReady = false;
          this.isWarmingUp = false;
        }
      };

      worker.addEventListener('message', onMessage);
      worker.addEventListener('error', onError);

      armTimer(this.isReady ? clampedLimit : BOOTSTRAP_STALL_TIMEOUT_MS, !this.isReady);

      worker.postMessage({
        type: 'run',
        id: runId,
        code,
        stdin: options.stdin ?? '',
        maxOutputChars: options.maxOutputChars,
        testCases: options.testCases,
      });
    });
  }
}

const sharedRunner = new PythonWorkerRunner();

export function preloadPythonRuntime(): void {
  sharedRunner.preload();
}

export function runPythonExercise(
  code: string,
  exercise: PublicExercise,
  onStatus?: (stage: string) => void,
): Promise<PythonRunOutcome> {
  return sharedRunner.run(code, {
    timeLimitMs: exercise.time_limit_ms,
    maxOutputChars: exercise.max_output_chars,
    testCases: exercise.test_cases.map((tc) => ({
      label: tc.label,
      stdin_input: tc.stdin_input,
      expected_stdout: tc.expected_stdout,
      assertion_code: tc.assertion_code,
    })),
    onStatus,
  });
}

export function runPythonSandboxCode(
  code: string,
  options?: {
    stdin?: string;
    timeLimitMs?: number;
    maxOutputChars?: number;
    testCases?: WorkerRunRequest['testCases'];
    onStatus?: (stage: string) => void;
  },
): Promise<PythonRunOutcome> {
  return sharedRunner.run(code, {
    stdin: options?.stdin ?? '',
    timeLimitMs: options?.timeLimitMs ?? 5000,
    maxOutputChars: Math.min(Math.max(options?.maxOutputChars ?? 10000, 256), 20000),
    testCases: options?.testCases ?? [],
    onStatus: options?.onStatus,
  });
}

export function resetSharedPythonRunner(): void {
  sharedRunner.terminate();
}
