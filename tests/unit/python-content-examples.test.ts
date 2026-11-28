import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { buildInitialSeedContent } from '@server/content/initialSeed';

const WORK_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'kodera-py-examples-'));

afterAll(() => {
  try {
    fs.rmSync(WORK_DIR, { recursive: true, force: true });
  } catch {
    // ignore
  }
});

/**
 * Educational-accuracy tests for ALL Python lesson content blocks.
 *
 * Uses a single Python 3.12 process per test to verify hundreds of snippets in < 1s:
 * - Every `code` / `example` block that declares `expected_output` is executed in real
 *   Python and its stdout must match exactly.
 * - If a block declares `verify_stdin`, input() calls are fed from it and echoed as a
 *   terminal transcript (prompt + typed text + newline).
 * - Every `warning` block with `common_mistake` + `expected_error` must really raise that error,
 *   and its `corrected_code` must run without error.
 * - Challenge and exercise reference solutions (`reveal_code`) must run without errors.
 */

const BATCH_RUNNER = `
import builtins, contextlib, io, json, sys, traceback

jobs = json.loads(sys.stdin.read())
results = []

for job in jobs:
    code_str = job["code"]
    stdin_val = job.get("stdin")
    use_stdin = stdin_val is not None
    lines = stdin_val.split("\\n") if use_stdin else []
    it = iter(lines)
    out_buf = io.StringIO()
    err_buf = io.StringIO()

    def _fake_input(prompt="", _it=it, _out=out_buf, _use=use_stdin):
        if not _use:
            raise EOFError("No verify_stdin provided for input()")
        v = next(_it)
        _out.write(str(prompt) + v + "\\n")
        return v

    b_src = __builtins__.__dict__ if hasattr(__builtins__, "__dict__") else __builtins__
    b_dict = dict(b_src)
    b_dict["input"] = _fake_input
    g = {"__name__": "__main__", "__builtins__": b_dict}

    status = 0
    with contextlib.redirect_stdout(out_buf), contextlib.redirect_stderr(err_buf):
        try:
            compiled = compile(code_str, "<lesson>", "exec")
            exec(compiled, g)
        except BaseException as exc:
            status = 1
            tb = traceback.format_exception(type(exc), exc, exc.__traceback__)
            err_buf.write("".join(tb[-3:]))

    results.append({
        "stdout": out_buf.getvalue(),
        "stderr": err_buf.getvalue(),
        "status": status,
    })

sys.stdout.write(json.dumps(results))
`;

interface BatchJob {
  code: string;
  stdin?: string;
}

interface RunResult {
  stdout: string;
  stderr: string;
  status: number;
}

function runPythonBatch(jobs: BatchJob[]): RunResult[] {
  if (jobs.length === 0) return [];
  const r = spawnSync('python', ['-X', 'utf8', '-c', BATCH_RUNNER], {
    cwd: WORK_DIR,
    input: JSON.stringify(jobs),
    encoding: 'utf8',
    timeout: 25000,
    env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
  });
  if (r.status !== 0) {
    throw new Error(`Batch Python runner failed: ${r.stderr}`);
  }
  return JSON.parse(r.stdout) as RunResult[];
}

const norm = (s: string) => s.replaceAll('\r\n', '\n').trimEnd();

const seed = buildInitialSeedContent();
const pyModuleIds = new Set(
  seed.modules
    .filter((m) => m.course_id === seed.courses.find((c) => c.slug === 'python-esaslari')!.id)
    .map((m) => m.id),
);
const pyLessons = seed.lessons.filter((l) => pyModuleIds.has(l.module_id));
const lessonTitle = new Map(pyLessons.map((l) => [l.id, l.title]));
const pyBlocks = seed.blocks.filter((b) => lessonTitle.has(b.lesson_id));

describe('Python lesson content — code examples are real and correct', () => {
  it('every code/example block with expected_output prints exactly that output in real Python', () => {
    const items: Array<{ where: string; expected: string; job: BatchJob }> = [];
    for (const b of pyBlocks) {
      if (b.block_type !== 'code' && b.block_type !== 'example') continue;
      const c = b.content as Record<string, unknown>;
      if (typeof c.code !== 'string' || typeof c.expected_output !== 'string') continue;
      const stdin = typeof c.verify_stdin === 'string' ? c.verify_stdin : undefined;
      items.push({
        where: `${lessonTitle.get(b.lesson_id)} / "${b.title}"`,
        expected: c.expected_output,
        job: { code: c.code, ...(stdin !== undefined ? { stdin } : {}) },
      });
    }

    const results = runPythonBatch(items.map((x) => x.job));
    const failures: string[] = [];
    results.forEach((r, idx) => {
      const item = items[idx]!;
      if (r.status !== 0) {
        failures.push(`${item.where}: crashed\n${r.stderr.trim()}`);
      } else if (norm(r.stdout) !== norm(item.expected)) {
        failures.push(
          `${item.where}: output mismatch\n--- expected ---\n${item.expected}\n--- actual ---\n${r.stdout}`,
        );
      }
    });
    expect(failures, failures.join('\n\n')).toEqual([]);
  });

  it('every documented common mistake really fails as described and its correction runs', () => {
    const mistakeJobs: Array<{ where: string; expectedError: string; job: BatchJob }> = [];
    const fixJobs: Array<{ where: string; job: BatchJob }> = [];

    for (const b of pyBlocks) {
      if (b.block_type !== 'warning') continue;
      const c = b.content as Record<string, unknown>;
      const where = `${lessonTitle.get(b.lesson_id)} / "${b.title}"`;
      const stdin = typeof c.verify_stdin === 'string' ? c.verify_stdin : undefined;
      if (typeof c.common_mistake === 'string' && typeof c.expected_error === 'string') {
        mistakeJobs.push({
          where,
          expectedError: c.expected_error,
          job: { code: c.common_mistake, ...(stdin !== undefined ? { stdin } : {}) },
        });
      }
      if (typeof c.corrected_code === 'string' && c.corrected_code.trim()) {
        fixJobs.push({
          where,
          job: { code: c.corrected_code, ...(stdin !== undefined ? { stdin } : {}) },
        });
      }
    }

    const mistakeResults = runPythonBatch(mistakeJobs.map((x) => x.job));
    const fixResults = runPythonBatch(fixJobs.map((x) => x.job));
    const failures: string[] = [];

    mistakeResults.forEach((r, idx) => {
      const item = mistakeJobs[idx]!;
      if (r.status === 0 || !r.stderr.includes(item.expectedError)) {
        failures.push(
          `${item.where}: wrong code should raise ${item.expectedError} but got status=${r.status}\n${r.stderr.trim()}`,
        );
      }
    });

    fixResults.forEach((r, idx) => {
      const item = fixJobs[idx]!;
      if (r.status !== 0) {
        failures.push(`${item.where}: corrected_code crashed\n${r.stderr.trim()}`);
      }
    });

    expect(failures, failures.join('\n\n')).toEqual([]);
  });

  it('every challenge reference solution runs without errors', () => {
    const items: Array<{ where: string; job: BatchJob }> = [];
    for (const b of pyBlocks) {
      const c = b.content as Record<string, unknown>;
      if (b.block_type !== 'explanation' || typeof c.reveal_code !== 'string') continue;
      const stdin = typeof c.verify_stdin === 'string' ? c.verify_stdin : undefined;
      items.push({
        where: `${lessonTitle.get(b.lesson_id)} / "${b.title}"`,
        job: { code: c.reveal_code, ...(stdin !== undefined ? { stdin } : {}) },
      });
    }
    const results = runPythonBatch(items.map((x) => x.job));
    const failures: string[] = [];
    results.forEach((r, idx) => {
      if (r.status !== 0) {
        failures.push(`${items[idx]!.where}: ${r.stderr.trim()}`);
      }
    });
    expect(failures, failures.join('\n\n')).toEqual([]);
  });
});
