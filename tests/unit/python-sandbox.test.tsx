import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';
import type { AuthSessionUser, PublicExercise } from '@shared/types/domain';
import * as AuthContextModule from '@/app/AuthContext';
import { formatPythonCode, formatSqlCode } from '@/components/code-editor/codeFormatter';
import { PythonSandboxPanel } from '@/features/lab/PythonSandboxPanel';
import { PYTHON_SANDBOX_PRESETS } from '@/features/lab/pythonPresets';
import { ExerciseBlock } from '@/features/lessons/ExerciseBlock';
import { explainPythonError } from '@/features/python-runner/errorExplainer';
import {
  PYTHON_RUNNER_HARNESS,
  type WorkerOutboundMessage,
  type WorkerRunRequest,
} from '@/features/python-runner/harness';
import { PythonWorkerRunner, type PythonWorkerLike } from '@/features/python-runner/pythonRunner';

const WORK_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'kodera-py-sandbox-'));

afterAll(() => {
  try {
    fs.rmSync(WORK_DIR, { recursive: true, force: true });
  } catch {
    // ignore cleanup failure
  }
});

afterEach(() => {
  vi.restoreAllMocks();
});

function runSandboxInRealPython(code: string, defaultStdin = '', maxOutputChars = 10000) {
  const script = `
${PYTHON_RUNNER_HARNESS}
import sys
payload = json.loads(sys.stdin.read())
print(_kodera_run(payload["code"], "[]", payload["maxOutputChars"], payload["stdin"]))
`;
  const stdout = execFileSync('python', ['-c', script], {
    cwd: WORK_DIR,
    input: JSON.stringify({ code, stdin: defaultStdin, maxOutputChars }),
    encoding: 'utf8',
    timeout: 5000,
  });
  return JSON.parse(stdout.trim()) as {
    status: 'passed' | 'failed' | 'error';
    stdout: string;
    stderr: string;
    testResults: unknown[];
  };
}

class MockSandboxWorker implements PythonWorkerLike {
  private listeners = new Map<
    string,
    Set<(ev: MessageEvent<WorkerOutboundMessage> | ErrorEvent) => void>
  >();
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

const ACTIVE_STUDENT_USER: AuthSessionUser = {
  profile: {
    id: 'stu-lab-1',
    email: 'student@kodera.local',
    full_name: 'Aysel Məmmədova',
    phone: '+994702045610',
    learning_goals: 'Python öyrənmək',
    avatar_url: null,
    preferred_locale: 'az',
    account_status: 'active',
    archived_at: null,
    created_at: '2026-11-23T12:00:00.000Z',
    updated_at: '2026-11-23T12:00:00.000Z',
  },
  roles: ['student'],
  isAdmin: false,
  isActiveStudent: true,
  application: {
    id: 'app-lab-1',
    user_id: 'stu-lab-1',
    reference_code: 'KDR-2026-LAB001',
    status: 'approved',
    submitted_at: '2026-11-23T12:00:00.000Z',
    reviewed_by: 'admin-1',
    reviewed_at: '2026-11-23T12:05:00.000Z',
    rejection_reason: null,
    created_at: '2026-11-23T12:00:00.000Z',
    updated_at: '2026-11-23T12:05:00.000Z',
  },
};

const ADMIN_USER: AuthSessionUser = {
  ...ACTIVE_STUDENT_USER,
  profile: { ...ACTIVE_STUDENT_USER.profile, id: 'admin-lab-1', email: 'koderaaz@gmail.com' },
  roles: ['admin'],
  isAdmin: true,
  isActiveStudent: false,
  application: null,
};

describe('Phase 2 Stage 2 — Python Sandbox, Code Formatter, Error Explainer & Security', () => {
  describe('Deterministic Code Formatter (zero AI/external dependencies)', () => {
    it('formats Python code: expands tabs to 4 spaces, strips trailing spaces, collapses excess blank lines', () => {
      const messy = 'def greet():   \r\n\tprint("Salam\\tKodera")  \r\n\r\n\r\n\r\n\treturn True   \r\n\r\n';
      const formatted = formatPythonCode(messy);
      expect(formatted).toBe('def greet():\n    print("Salam\\tKodera")\n\n\n    return True');
    });

    it('formats SQL keywords cleanly while preserving string literals', () => {
      const messy = "select name, 'select from where' as note from students where score >= 80 order by score desc";
      const formatted = formatSqlCode(messy);
      expect(formatted).toContain('SELECT name');
      expect(formatted).toContain("'select from where'");
      expect(formatted).toContain('\nFROM students');
      expect(formatted).toContain('\nWHERE score >= 80');
      expect(formatted).toContain('\nORDER BY score DESC');
    });
  });

  describe('Deterministic Azerbaijani Python Error Explainer', () => {
    it('produces helpful Azerbaijani hints for common beginner and runtime Python errors', () => {
      expect(explainPythonError('')).toBeNull();
      expect(explainPythonError('SyntaxError: expected ":"')?.errorType).toBe('SyntaxError');
      expect(explainPythonError('IndentationError: unexpected indent')?.errorType).toBe('IndentationError');
      expect(explainPythonError('TabError: inconsistent use of tabs')?.errorType).toBe('IndentationError');

      const nameErr = explainPythonError("NameError: name 'prnit' is not defined");
      expect(nameErr?.errorType).toBe('NameError');
      expect(nameErr?.title).toContain('prnit');

      expect(explainPythonError('ZeroDivisionError: division by zero')?.errorType).toBe('ZeroDivisionError');
      expect(explainPythonError('EOFError: EOF when reading a line')?.errorType).toBe('EOFError');
      expect(explainPythonError('TypeError: can only concatenate str')?.errorType).toBe('TypeError');
      expect(explainPythonError('ValueError: invalid literal for int()')?.errorType).toBe('ValueError');
      expect(explainPythonError('IndexError: list index out of range')?.errorType).toBe('IndexError');
      expect(explainPythonError("KeyError: 'bal'")?.errorType).toBe('KeyError');
      expect(explainPythonError("AttributeError: 'int' object has no attribute 'append'")?.errorType).toBe('AttributeError');
      expect(explainPythonError('RecursionError: maximum recursion depth exceeded')?.errorType).toBe('RecursionError');
      expect(explainPythonError("ModuleNotFoundError: No module named 'fastapi'")?.errorType).toBe('ImportError');
      expect(explainPythonError('UnboundLocalError: cannot access local variable')?.errorType).toBe('UnboundLocalError');
      expect(explainPythonError('İcra vaxtı limiti (5.0 san) aşıldı. Kodda sonsuz döngü ola bilər.')?.errorType).toBe('Timeout');
    });
  });

  describe('Real Python Harness Execution & Sandbox Isolation', () => {
    it('executes every curated Azerbaijani Python preset cleanly with expected output', () => {
      expect(PYTHON_SANDBOX_PRESETS.length).toBeGreaterThanOrEqual(8);
      for (const preset of PYTHON_SANDBOX_PRESETS) {
        const res = runSandboxInRealPython(preset.code, preset.defaultStdin);
        expect(res.status, `Preset "${preset.id}" failed: ${res.stderr}`).toBe('passed');
        expect(res.stderr).toBe('');
        expect(res.stdout.trim().length).toBeGreaterThan(0);
      }
    });

    it('reads multi-line stdin in standalone sandbox mode and raises EOFError when stdin is exhausted', () => {
      const ok = runSandboxInRealPython(
        'ad = input("Ad: ")\nyas = int(input("Yaş: "))\nprint(f"{ad} -> {yas + 1}")',
        'Rəşad\n21\n',
      );
      expect(ok.status).toBe('passed');
      expect(ok.stdout.trim()).toBe('Rəşad -> 22');

      const missingInput = runSandboxInRealPython('a = input()\nb = input()', 'tək sətir');
      expect(missingInput.status).toBe('error');
      expect(missingInput.stderr).toContain('EOFError');
    });

    it('blocks Pyodide/JS bridge imports and hides internal runner globals from student code', () => {
      const blockedJs = runSandboxInRealPython('import js\nprint(js)');
      expect(blockedJs.status).toBe('error');
      expect(blockedJs.stderr).toContain('ImportError');

      const blockedPyodide = runSandboxInRealPython('import pyodide');
      expect(blockedPyodide.status).toBe('error');
      expect(blockedPyodide.stderr).toContain('ImportError');

      const leakCheck = runSandboxInRealPython(
        'leaked = [k for k in globals().keys() if k.startswith("_kodera")]\nprint(leaked)',
        'secret_stdin_line',
      );
      expect(leakCheck.status).toBe('passed');
      expect(leakCheck.stdout.trim()).toBe('[]');
    });

    it('truncates excessively large stdout safely at maxOutputChars', () => {
      const res = runSandboxInRealPython('for i in range(5000):\n    print("A" * 50)', '', 500);
      expect(res.status).toBe('passed');
      expect(res.stdout).toContain('...[çıxış limiti aşıldı, kəsildi]');
      expect(res.stdout.length).toBeLessThan(700);
    });

    it('forwards stdin to PythonWorkerRunner and strictly terminates infinite loops on timeout', async () => {
      vi.useFakeTimers();
      try {
        const workers: MockSandboxWorker[] = [];
        const runner = new PythonWorkerRunner(() => {
          const w = new MockSandboxWorker();
          workers.push(w);
          return w;
        });

        const runPromise = runner.run('while True:\n    pass', {
          stdin: '10\n20\n',
          timeLimitMs: 1000,
          maxOutputChars: 5000,
          testCases: [],
        });

        expect(workers).toHaveLength(1);
        expect(workers[0]!.posted[0]?.stdin).toBe('10\n20\n');

        // Runtime becomes ready -> execution timeout timer (1000ms) starts
        workers[0]!.emitMessage({ type: 'ready' });
        vi.advanceTimersByTime(1100);

        const outcome = await runPromise;
        expect(outcome.status).toBe('timeout');
        expect(outcome.stderr).toContain('sonsuz döngü');
        expect(workers[0]!.terminated).toBe(true);
      } finally {
        vi.useRealTimers();
      }
    });
  });

  describe('PythonSandboxPanel & ExerciseBlock UI Integration', () => {
    it('loads presets with default stdin, runs code, explains errors in Azerbaijani, formats code, and renders contextual WhatsApp support for students', async () => {
      const user = userEvent.setup();
      vi.spyOn(AuthContextModule, 'useOptionalAuth').mockReturnValue({
        user: ACTIVE_STUDENT_USER,
      } as ReturnType<typeof AuthContextModule.useOptionalAuth>);

      const mockRun = vi
        .fn()
        .mockResolvedValueOnce({
          status: 'passed' as const,
          stdout: 'Hesablama: 24.0 + 6.0 = 30.0\n',
          stderr: '',
          executionTimeMs: 12,
          testResults: [],
        })
        .mockResolvedValueOnce({
          status: 'error' as const,
          stdout: '',
          stderr: 'ZeroDivisionError: division by zero',
          executionTimeMs: 8,
          testResults: [],
        });

      render(
        <MemoryRouter initialEntries={['/dashboard/lab']}>
          <PythonSandboxPanel onRunCode={mockRun} />
        </MemoryRouter>,
      );

      // Select interactive input() preset -> loads matching stdin automatically
      await user.click(screen.getByTestId('python-preset-interactive-input'));
      const stdinEl = screen.getByTestId('python-sandbox-stdin') as HTMLTextAreaElement;
      expect(stdinEl.value).toContain('24');

      // Run preset
      await user.click(screen.getByTestId('sandbox-run-btn'));
      expect(mockRun).toHaveBeenCalledTimes(1);
      expect(mockRun.mock.calls[0]?.[1]?.stdin).toContain('24');
      expect(await screen.findByTestId('sandbox-stdout')).toHaveTextContent('30.0');

      // Second run triggers ZeroDivisionError -> renders Azerbaijani error explanation
      await user.click(screen.getByTestId('sandbox-run-btn'));
      expect(await screen.findByTestId('sandbox-stderr')).toHaveTextContent('ZeroDivisionError');
      expect(screen.getByTestId('sandbox-error-explanation')).toHaveTextContent(
        /Sıfıra bölmə xətası/i,
      );

      // Contextual WhatsApp support link uses +994702045610
      const waLink = screen.getByTestId('lab-whatsapp-support-link');
      expect(waLink).toHaveAttribute(
        'href',
        expect.stringContaining('https://wa.me/994702045610?text='),
      );
    });

    it('NEVER displays WhatsApp support button in PythonSandboxPanel or "Laboratoriyada aç" in ExerciseBlock for admins', () => {
      vi.spyOn(AuthContextModule, 'useOptionalAuth').mockReturnValue({
        user: ADMIN_USER,
      } as ReturnType<typeof AuthContextModule.useOptionalAuth>);

      const sampleExercise: PublicExercise = {
        id: 'ex-admin-check',
        lesson_id: 'l-1',
        locale: 'az',
        title: 'Admin Test',
        instructions: 'Test',
        programming_language: 'python',
        starter_code: 'print(1)',
        hints: [],
        execution_mode: 'pyodide_worker',
        time_limit_ms: 3000,
        max_output_chars: 5000,
        test_cases: [],
      };

      const { container } = render(
        <MemoryRouter initialEntries={['/admin/lessons/l-1/editor']}>
          <PythonSandboxPanel onRunCode={vi.fn()} />
          <ExerciseBlock exercise={sampleExercise} canSaveAttempt={false} />
        </MemoryRouter>,
      );

      expect(container.querySelectorAll('a[href*="wa.me"]')).toHaveLength(0);
      expect(screen.queryByTestId(`open-in-lab-${sampleExercise.id}`)).not.toBeInTheDocument();
    });

    it('renders "Laboratoriyada aç" link and Azerbaijani error explanation inside ExerciseBlock for active students', async () => {
      const user = userEvent.setup();
      vi.spyOn(AuthContextModule, 'useOptionalAuth').mockReturnValue({
        user: ACTIVE_STUDENT_USER,
      } as ReturnType<typeof AuthContextModule.useOptionalAuth>);

      const sampleExercise: PublicExercise = {
        id: 'ex-stu-lab',
        lesson_id: 'l-1',
        locale: 'az',
        title: 'Bölmə Məşqi',
        instructions: 'Sınaq',
        programming_language: 'python',
        starter_code: 'print(10 / 0)',
        hints: [],
        execution_mode: 'pyodide_worker',
        time_limit_ms: 3000,
        max_output_chars: 5000,
        test_cases: [],
      };

      render(
        <MemoryRouter initialEntries={['/dashboard/courses/python-esaslari/lessons/test']}>
          <ExerciseBlock
            exercise={sampleExercise}
            courseTitle="Python Proqramlaşdırma"
            lessonTitle="Dərs 1"
            canSaveAttempt={false}
            onRunPython={vi.fn().mockResolvedValue({
              status: 'error',
              stdout: '',
              stderr: 'ZeroDivisionError: division by zero',
              executionTimeMs: 5,
              testResults: [],
            })}
          />
        </MemoryRouter>,
      );

      const labLink = screen.getByTestId(`open-in-lab-${sampleExercise.id}`);
      expect(labLink).toHaveAttribute('href', '/dashboard/lab');

      await user.click(screen.getByRole('button', { name: /Kodu işə sal və yoxla/i }));
      expect(await screen.findByTestId('python-error-explanation')).toHaveTextContent(
        /Sıfıra bölmə xətası/i,
      );
    });
  });
});
