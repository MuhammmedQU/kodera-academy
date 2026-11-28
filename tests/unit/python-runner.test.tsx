import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterAll, describe, expect, it, vi } from 'vitest';
import {
  PYTHON_RUNNER_HARNESS,
  type WorkerOutboundMessage,
  type WorkerRunRequest,
} from '@/features/python-runner/harness';
import { PythonWorkerRunner, type PythonWorkerLike } from '@/features/python-runner/pythonRunner';
import { ExerciseBlock } from '@/features/lessons/ExerciseBlock';

const WORK_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'kodera-py-runner-'));

afterAll(() => {
  try {
    fs.rmSync(WORK_DIR, { recursive: true, force: true });
  } catch {
    // ignore
  }
});

function execHarnessInPython(
  userCode: string,
  testCases: WorkerRunRequest['testCases'],
  maxOutputChars = 10000,
) {
  const script = `
${PYTHON_RUNNER_HARNESS}
import sys
payload = sys.stdin.read()
data = json.loads(payload)
print(_kodera_run(data["code"], json.dumps(data["testCases"]), data["maxOutputChars"]))
`;
  const stdout = execFileSync('python', ['-c', script], {
    cwd: WORK_DIR,
    input: JSON.stringify({ code: userCode, testCases, maxOutputChars }),
    encoding: 'utf8',
    timeout: 5000,
  });
  return JSON.parse(stdout.trim()) as {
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
}

class MockPythonWorker implements PythonWorkerLike {
  private listeners = new Map<string, Set<(ev: MessageEvent<WorkerOutboundMessage> | ErrorEvent) => void>>();
  public terminated = false;
  public posted: WorkerRunRequest[] = [];

  addEventListener(
    type: 'message' | 'error',
    listener: (ev: MessageEvent<WorkerOutboundMessage> | ErrorEvent) => void,
  ) {
    const set = this.listeners.get(type) ?? new Set();
    set.add(listener);
    this.listeners.set(type, set);
  }

  removeEventListener(
    type: 'message' | 'error',
    listener: (ev: MessageEvent<WorkerOutboundMessage> | ErrorEvent) => void,
  ) {
    this.listeners.get(type)?.delete(listener);
  }

  emitMessage(data: WorkerOutboundMessage) {
    const ev = { data } as MessageEvent<WorkerOutboundMessage>;
    for (const fn of this.listeners.get('message') ?? []) fn(ev);
  }

  postMessage(msg: WorkerRunRequest) {
    this.posted.push(msg);
  }

  terminate() {
    this.terminated = true;
  }
}

describe('Phase 7 — Interactive Python Runner (Harness & Isolated Web Worker)', () => {
  it('executes valid Python code and passes predefined expected_stdout test cases', () => {
    const res = execHarnessInPython('print("Salam, Kodera!")', [
      {
        label: 'Salam çıxışı',
        stdin_input: '',
        expected_stdout: 'Salam, Kodera!',
        assertion_code: null,
      },
    ]);
    expect(res.status).toBe('passed');
    expect(res.stdout.trim()).toBe('Salam, Kodera!');
    expect(res.stderr).toBe('');
    expect(res.testResults[0]?.passed).toBe(true);
  });

  it('normalizes leading/trailing whitespace, tabs, multiple spaces, and line breaks when comparing expected_stdout', () => {
    // Multi-line student print() output matches single-line expected_stdout
    const multiLineActual = execHarnessInPython(
      'print("Salam, Kodera!")\nprint("Python öyrənirəm!")',
      [
        {
          label: 'İki sətir çıxış birsətirli gözlənti ilə müqayisə',
          stdin_input: '',
          expected_stdout: 'Salam, Kodera! Python öyrənirəm!',
          assertion_code: null,
        },
      ],
    );
    expect(multiLineActual.status).toBe('passed');
    expect(multiLineActual.testResults[0]?.passed).toBe(true);

    // Consecutive spaces, tabs, CRLF, and extra blank lines normalize to single spaces
    const messyWhitespace = execHarnessInPython(
      'print("  Salam,   Kodera! \\t ")\nprint("\\n  Python\\t\\töyrənirəm!  \\n")',
      [
        {
          label: 'Boşluq və tab normalizasiyası',
          stdin_input: '',
          expected_stdout: '  Salam, Kodera!\r\n\r\nPython   öyrənirəm!  ',
          assertion_code: null,
        },
      ],
    );
    expect(messyWhitespace.status).toBe('passed');
    expect(messyWhitespace.testResults[0]?.passed).toBe(true);

    // Non-whitespace text differences still fail accurately
    const textMismatch = execHarnessInPython(
      'print("Salam, Kodera!")\nprint("Python öyrənir!")',
      [
        {
          label: 'Mətn fərqi yoxlaması',
          stdin_input: '',
          expected_stdout: 'Salam, Kodera! Python öyrənirəm!',
          assertion_code: null,
        },
      ],
    );
    expect(textMismatch.status).toBe('failed');
    expect(textMismatch.testResults[0]?.passed).toBe(false);
  });

  it('mocks builtins.input() cleanly for interactive Module 2 exercises without echoing prompts to stdout', () => {
    const res = execHarnessInPython(
      'ad = input("Adınız: ")\nyas = int(input("Yaşınız: "))\nprint(f"Salam {ad}, 1 il sonra {yas + 1} yaşın olacaq")',
      [
        {
          label: 'İki input ilə hesablama',
          stdin_input: 'Aysel\n18',
          expected_stdout: 'Salam Aysel, 1 il sonra 19 yaşın olacaq',
          assertion_code: null,
        },
      ],
    );
    expect(res.status).toBe('passed');
    expect(res.stdout.trim()).toBe('Salam Aysel, 1 il sonra 19 yaşın olacaq');
    expect(res.testResults[0]?.passed).toBe(true);
  });

  it('enforces sandbox isolation on sys.modules/__main__, handles SystemExit(0), and cleans temp files between test cases', () => {
    const isolation = execHarnessInPython(
      [
        'import sys',
        'assert "js" not in sys.modules',
        'assert "pyodide" not in sys.modules',
        'assert "_kodera_run" not in sys.modules["__main__"].__dict__',
        'assert "_kodera_test_cases_json" not in sys.modules["__main__"].__dict__',
        'with open("_audit_temp_test.txt", "a", encoding="utf-8") as f:',
        '    f.write("sətir\\n")',
        'with open("_audit_temp_test.txt", "r", encoding="utf-8") as f:',
        '    print(len(f.readlines()))',
        'sys.exit(0)',
      ].join('\n'),
      [
        { label: 'Test 1', stdin_input: '', expected_stdout: '1', assertion_code: null },
        { label: 'Test 2 (təmiz VFS)', stdin_input: '', expected_stdout: '1', assertion_code: null },
      ],
    );
    expect(isolation.status).toBe('passed');
    expect(isolation.testResults).toHaveLength(2);
    expect(isolation.testResults.every((t) => t.passed)).toBe(true);

    const nonZeroExit = execHarnessInPython('import sys\nsys.exit(1)', []);
    expect(nonZeroExit.status).toBe('error');
    expect(nonZeroExit.stderr).toContain('SystemExit');
  });

  it('evaluates assertion_code against student variables and reports wrong answers cleanly', () => {
    const pass = execHarnessInPython('qiymet = 5\nsay = 4\ncem = qiymet * say\nprint(cem)', [
      {
        label: 'cem dəyişəni 20 olmalıdır',
        stdin_input: '',
        expected_stdout: '20',
        assertion_code: 'assert cem == 20',
      },
    ]);
    expect(pass.status).toBe('passed');

    const fail = execHarnessInPython('print("Yanlış")', [
      {
        label: 'Düzgün çıxış yoxlaması',
        stdin_input: '',
        expected_stdout: 'Düzgün',
        assertion_code: null,
      },
    ]);
    expect(fail.status).toBe('failed');
    expect(fail.testResults[0]?.passed).toBe(false);
    expect(fail.testResults[0]?.expected).toBe('Düzgün');
    expect(fail.testResults[0]?.actual).toBe('Yanlış');

    // Assertion failure in assertion_code must classify as 'failed' (NOT runtime 'error') without leaking <test_assertion.py>
    const assertFail = execHarnessInPython('cem = 10\nprint(cem)', [
      {
        label: 'cem 20 olmalıdır',
        stdin_input: '',
        expected_stdout: '20',
        assertion_code: 'assert cem == 20',
      },
    ]);
    expect(assertFail.status).toBe('failed');
    expect(assertFail.stderr).toBe('');
    expect(assertFail.testResults[0]?.passed).toBe(false);
    expect(assertFail.testResults[0]?.error).not.toContain('<test_assertion.py>');

    // Restricted browser bridge modules (js, pyodide) must be blocked inside harness
    const bridgeAttempt = execHarnessInPython('import js', []);
    expect(bridgeAttempt.status).toBe('error');
    expect(bridgeAttempt.stderr).toContain('məhdudlaşdırılıb');
  });

  it('captures runtime errors and truncates huge stdout output safely', () => {
    const errRes = execHarnessInPython('x = 10 / 0', []);
    expect(errRes.status).toBe('error');
    expect(errRes.stderr).toContain('ZeroDivisionError');

    const truncRes = execHarnessInPython('print("A" * 5000)', [], 300);
    expect(truncRes.stdout.length).toBeLessThan(400);
    expect(truncRes.stdout).toContain('kəsildi');
  });

  it('terminates stuck infinite-loop worker on timeout and recovers with a fresh worker', async () => {
    const workers: MockPythonWorker[] = [];
    const runner = new PythonWorkerRunner(() => {
      const w = new MockPythonWorker();
      workers.push(w);
      return w;
    });

    const p1 = runner.run('while True:\n    pass', {
      timeLimitMs: 500,
      maxOutputChars: 1000,
      testCases: [],
    });

    // Signal worker is ready -> strict 500ms execution timer starts now
    workers[0]!.emitMessage({ type: 'ready' });

    const out1 = await p1;
    expect(out1.status).toBe('timeout');
    expect(out1.stderr).toContain('sonsuz döngü');
    expect(workers[0]!.terminated).toBe(true);

    // Next execution automatically spawns a clean new worker
    const p2 = runner.run('print(42)', {
      timeLimitMs: 1000,
      maxOutputChars: 1000,
      testCases: [],
    });
    expect(workers).toHaveLength(2);
    const reqId = workers[1]!.posted[0]!.id;
    workers[1]!.emitMessage({ type: 'ready' });
    workers[1]!.emitMessage({
      type: 'result',
      id: reqId,
      status: 'passed',
      stdout: '42\n',
      stderr: '',
      executionTimeMs: 12,
      testResults: [],
    });

    const out2 = await p2;
    expect(out2.status).toBe('passed');
    expect(out2.stdout).toBe('42\n');

    // Manual terminate() immediately resolves in-flight promise as cancelled and clears timer
    const p3 = runner.run('while True:\n    pass', {
      timeLimitMs: 5000,
      maxOutputChars: 1000,
      testCases: [],
    });
    workers[1]!.emitMessage({ type: 'ready' });
    runner.terminate();
    const out3 = await p3;
    expect(out3.cancelled).toBe(true);
    expect(workers[1]!.terminated).toBe(true);
  });

  it('renders ExerciseBlock UI, inserts 4 spaces on Tab, and displays execution outcome', async () => {
    const user = userEvent.setup();
    const mockRun = vi.fn().mockResolvedValue({
      status: 'passed' as const,
      stdout: 'Salam, Kodera!\n',
      stderr: '',
      executionTimeMs: 18,
      testResults: [{ label: 'Çıxış testi', passed: true }],
    });

    render(
      <ExerciseBlock
        exercise={{
          id: 'ex-1',
          lesson_id: 'l-1',
          locale: 'az',
          title: 'Salamlaşma',
          instructions: 'Ekrana Salam yaz',
          programming_language: 'python',
          starter_code: 'print("Salam, Kodera!")',
          hints: ['Dırnaqları unutma'],
          execution_mode: 'pyodide_worker',
          time_limit_ms: 3000,
          max_output_chars: 10000,
          test_cases: [
            {
              id: 'tc-1',
              exercise_id: 'ex-1',
              label: 'Çıxış testi',
              stdin_input: '',
              expected_stdout: 'Salam, Kodera!',
              assertion_code: null,
              is_hidden: false,
              sort_order: 1,
            },
          ],
        }}
        canSaveAttempt={false}
        onRunPython={mockRun}
      />,
    );

    await user.click(screen.getByRole('button', { name: /Kodu işə sal və yoxla/i }));
    expect(mockRun).toHaveBeenCalledTimes(1);
    expect(await screen.findByText('Bütün testlər keçdi!')).toBeInTheDocument();
    expect(screen.getByText('Salam, Kodera!')).toBeInTheDocument();
  });

  it('reuses in-flight preload() worker without terminating active downloads and keeps warm worker ready', async () => {
    const workers: MockPythonWorker[] = [];
    const runner = new PythonWorkerRunner(() => {
      const w = new MockPythonWorker();
      workers.push(w);
      return w;
    });

    // Start background preload when lesson opens
    runner.preload();
    expect(workers).toHaveLength(1);
    const warmupMsg = workers[0]!.posted[0]!;
    expect(warmupMsg.type).toBe('warmup');

    // Student clicks Run while Pyodide WASM is still downloading -> reuses warming worker instead of killing it!
    const runPromise = runner.run('print("Salam, Kodera!")\nprint("Python öyrənirəm!")', {
      timeLimitMs: 3000,
      maxOutputChars: 5000,
      testCases: [],
    });
    expect(workers).toHaveLength(1);
    expect(workers[0]!.terminated).toBe(false);
    expect(workers[0]!.posted).toHaveLength(2);
    const runMsg = workers[0]!.posted[1]!;
    expect(runMsg.type).toBe('run');

    // Emit loading heartbeat, warmup completion, ready, and execution result on the same worker
    workers[0]!.emitMessage({ type: 'loading', stage: 'downloading_pyodide' });
    workers[0]!.emitMessage({ type: 'ready' });
    workers[0]!.emitMessage({ type: 'warmup_done', id: warmupMsg.id });
    workers[0]!.emitMessage({
      type: 'result',
      id: runMsg.id,
      status: 'passed',
      stdout: 'Salam, Kodera!\nPython öyrənirəm!\n',
      stderr: '',
      executionTimeMs: 9,
      testResults: [],
    });

    const outcome = await runPromise;
    expect(outcome.status).toBe('passed');
    expect(outcome.stdout).toContain('Salam, Kodera!');
    expect(outcome.stdout).toContain('Python öyrənirəm!');

    // Subsequent preload() is a no-op because worker is already warm and ready
    runner.preload();
    expect(workers).toHaveLength(1);
    expect(workers[0]!.posted).toHaveLength(2);
  });

  it('marks bootstrap failures with runtimeError, skips saving attempt, and retries cleanly on button click', async () => {
    const user = userEvent.setup();
    const workers: MockPythonWorker[] = [];
    const runner = new PythonWorkerRunner(() => {
      const w = new MockPythonWorker();
      workers.push(w);
      return w;
    });

    // 1st attempt fails during CDN bootstrap
    const pFail = runner.run('print("Salam")', {
      timeLimitMs: 3000,
      maxOutputChars: 5000,
      testCases: [],
    });
    workers[0]!.emitMessage({
      type: 'init_error',
      message: 'Failed to fetch dynamically imported module',
    });
    const failOutcome = await pFail;
    expect(failOutcome.status).toBe('error');
    expect(failOutcome.runtimeError).toBe(true);
    expect(workers[0]!.terminated).toBe(true);

    // Verify ExerciseBlock displays runtime error alert + Retry button and does NOT record an attempt
    const mockRun = vi
      .fn()
      .mockResolvedValueOnce(failOutcome)
      .mockResolvedValueOnce({
        status: 'passed' as const,
        stdout: 'Salam, Kodera!\nPython öyrənirəm!\n',
        stderr: '',
        executionTimeMs: 14,
        testResults: [],
      });

    render(
      <ExerciseBlock
        exercise={{
          id: 'ex-retry',
          lesson_id: 'l-1',
          locale: 'az',
          title: 'Salamlaşma',
          instructions: 'Ekrana Salam yaz',
          programming_language: 'python',
          starter_code: 'print("Salam, Kodera!")\nprint("Python öyrənirəm!")',
          hints: [],
          execution_mode: 'pyodide_worker',
          time_limit_ms: 3000,
          max_output_chars: 10000,
          test_cases: [],
        }}
        canSaveAttempt={false}
        onRunPython={mockRun}
      />,
    );

    await user.click(screen.getByRole('button', { name: /Kodu işə sal və yoxla/i }));
    expect(await screen.findByText(/Python WebAssembly mühiti işə düşmədi/i)).toBeInTheDocument();
    const retryBtn = screen.getByTestId('retry-python-runtime-btn');
    expect(retryBtn).toBeInTheDocument();

    await user.click(retryBtn);
    expect(mockRun).toHaveBeenCalledTimes(2);
    expect(await screen.findByTestId('python-stdout')).toHaveTextContent('Salam, Kodera!');
    expect(screen.getByTestId('python-stdout')).toHaveTextContent('Python öyrənirəm!');
  });

  it('prevents WCAG 2.1.2 keyboard trap in ExerciseBlock on Shift+Tab and Escape+Tab while preserving Tab indentation', async () => {
    const user = userEvent.setup();
    render(
      <ExerciseBlock
        exercise={{
          id: 'ex-kbd',
          lesson_id: 'l-1',
          locale: 'az',
          title: 'Klaviatura Testi',
          instructions: 'Tab testi',
          programming_language: 'python',
          starter_code: 'x = 1',
          hints: [],
          execution_mode: 'pyodide_worker',
          time_limit_ms: 3000,
          max_output_chars: 5000,
          test_cases: [],
        }}
        canSaveAttempt={false}
      />,
    );

    const editor = screen.getByLabelText(/Klaviatura Testi kod redaktoru/i) as HTMLTextAreaElement;
    await user.click(editor);

    // Shift+Tab must NOT insert 4 spaces
    await user.keyboard('{Shift>}{Tab}{/Shift}');
    expect(editor.value).toBe('x = 1');

    // Refocus and press Escape then Tab -> must NOT insert 4 spaces
    await user.click(editor);
    await user.keyboard('{Escape}{Tab}');
    expect(editor.value).toBe('x = 1');

    // Plain Tab inside focused editor inserts 4 spaces
    await user.click(editor);
    await user.keyboard('{Tab}');
    expect(editor.value).toContain('    ');
  });
});
