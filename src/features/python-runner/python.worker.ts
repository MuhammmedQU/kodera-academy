/// <reference lib="webworker" />
import {
  PYTHON_RUNNER_HARNESS,
  type WorkerOutboundMessage,
  type WorkerRunRequest,
} from './harness';

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    set: (key: string, value: unknown) => void;
    get: (key: string) => unknown;
    delete: (key: string) => void;
  };
}

const PYODIDE_VERSION = '0.27.5';

function getPyodideAssetMirrors(): string[] {
  const mirrors: string[] = [];
  const origin = typeof self !== 'undefined' ? self.location?.origin : '';
  if (origin && /^https?:\/\//i.test(origin)) {
    mirrors.push(`${origin}/pyodide/v${PYODIDE_VERSION}/full/`);
  }
  mirrors.push(
    `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`,
    `https://fastly.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`,
  );
  return mirrors;
}

const PER_MIRROR_TIMEOUT_MS = 45_000;

function withMirrorTimeout<T>(promise: Promise<T>, ms: number, mirrorUrl: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => {
      reject(new Error(`CDN cavab vermədi (${mirrorUrl})`));
    }, ms);
    promise.then(
      (val) => {
        clearTimeout(t);
        resolve(val);
      },
      (err) => {
        clearTimeout(t);
        reject(err);
      },
    );
  });
}

let pyodidePromise: Promise<PyodideInstance> | null = null;
let executionQueue: Promise<void> = Promise.resolve();

function post(msg: WorkerOutboundMessage): void {
  self.postMessage(msg);
}

async function loadPyodideFromMirror(indexUrl: string): Promise<PyodideInstance> {
  post({
    type: 'loading',
    stage: 'Python WebAssembly mühiti yüklənir (pyodide.mjs)...',
  });

  const mod = (await import(
    /* @vite-ignore */ `${indexUrl}pyodide.mjs`
  )) as {
    loadPyodide: (opts: { indexURL: string }) => Promise<PyodideInstance>;
  };

  post({
    type: 'loading',
    stage: 'Python WebAssembly nüvəsi və standart kitabxana hazırlanır...',
  });

  const heartbeat = setInterval(() => {
    post({
      type: 'loading',
      stage: 'Python WebAssembly mühiti yüklənir, zəhmət olmasa gözləyin...',
    });
  }, 3000);

  try {
    const instance = await mod.loadPyodide({ indexURL: indexUrl });
    post({
      type: 'loading',
      stage: 'Python test mühiti başladılır...',
    });
    await instance.runPythonAsync(PYTHON_RUNNER_HARNESS);
    return instance;
  } finally {
    clearInterval(heartbeat);
  }
}

async function getPyodide(): Promise<PyodideInstance> {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      let lastError: unknown = null;
      for (const mirrorUrl of getPyodideAssetMirrors()) {
        try {
          return await withMirrorTimeout(
            loadPyodideFromMirror(mirrorUrl),
            PER_MIRROR_TIMEOUT_MS,
            mirrorUrl,
          );
        } catch (err) {
          lastError = err;
        }
      }
      pyodidePromise = null;
      throw lastError ?? new Error('Pyodide mühiti heç bir mənbədən yüklənə bilmədi.');
    })();
  }
  return pyodidePromise;
}

async function handleRequest(req: WorkerRunRequest): Promise<void> {
  let pyodide: PyodideInstance;
  try {
    pyodide = await getPyodide();
  } catch (err) {
    post({
      type: 'init_error',
      id: req.id,
      message:
        err instanceof Error
          ? `Python WebAssembly mühiti yüklənə bilmədi: ${err.message}`
          : 'Python WebAssembly mühiti yüklənərkən şəbəkə xətası baş verdi.',
    });
    return;
  }

  post({ type: 'ready' });

  if (req.type === 'warmup') {
    post({ type: 'warmup_done', id: req.id });
    return;
  }

  try {
    const start = performance.now();
    pyodide.globals.set('_kodera_user_code', req.code);
    pyodide.globals.set('_kodera_test_cases_json', JSON.stringify(req.testCases));
    pyodide.globals.set('_kodera_max_out', req.maxOutputChars);
    pyodide.globals.set('_kodera_default_stdin', req.stdin ?? '');

    let rawJson: string;
    try {
      rawJson = (await pyodide.runPythonAsync(
        '_kodera_run(_kodera_user_code, _kodera_test_cases_json, _kodera_max_out, _kodera_default_stdin)',
      )) as string;
    } finally {
      try {
        pyodide.globals.delete('_kodera_user_code');
        pyodide.globals.delete('_kodera_test_cases_json');
        pyodide.globals.delete('_kodera_max_out');
        pyodide.globals.delete('_kodera_default_stdin');
      } catch {
        // ignore if already cleared
      }
    }

    const elapsed = Math.round(performance.now() - start);
    const parsed = JSON.parse(rawJson) as {
      status: 'passed' | 'failed' | 'error';
      stdout: string;
      stderr: string;
      testResults: Array<{
        label: string;
        passed: boolean;
        expected: string | null;
        actual: string | null;
        error: string | null;
      }>;
    };

    post({
      type: 'result',
      id: req.id,
      status: parsed.status,
      stdout: parsed.stdout,
      stderr: parsed.stderr,
      executionTimeMs: elapsed,
      testResults: parsed.testResults,
    });
  } catch (err) {
    post({
      type: 'result',
      id: req.id,
      status: 'error',
      stdout: '',
      stderr:
        err instanceof Error
          ? `Python icra xətası: ${err.message}`
          : 'Kod icra olunarkən gözlənilməz xəta baş verdi.',
      executionTimeMs: 0,
      testResults: [],
    });
  }
}

self.addEventListener('message', (event: MessageEvent<WorkerRunRequest>) => {
  const req = event.data;
  if (!req || !req.id) return;
  executionQueue = executionQueue.then(() => handleRequest(req)).catch(() => {});
});
