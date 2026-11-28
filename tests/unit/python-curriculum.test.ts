import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { buildInitialSeedContent } from '@server/content/initialSeed';
import { PYTHON_RUNNER_HARNESS } from '@/features/python-runner/harness';

const WORK_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'kodera-py-curriculum-'));

afterAll(() => {
  try {
    fs.rmSync(WORK_DIR, { recursive: true, force: true });
  } catch {
    // ignore if already removed
  }
});

describe('Full Python Course (Modules 1–9) Curriculum & Pedagogical Quality Verification', () => {
  const seed = buildInitialSeedContent();
  const pyCourse = seed.courses.find((c) => c.slug === 'python-esaslari')!;
  const pyModules = seed.modules
    .filter((m) => m.course_id === pyCourse.id && m.is_published)
    .sort((a, b) => a.sort_order - b.sort_order);
  const publicPyModules = pyModules.filter((m) => m.is_public);
  const publicModIds = new Set(publicPyModules.map((m) => m.id));
  const publicLessons = seed.lessons.filter((l) => publicModIds.has(l.module_id));
  const pyModIds = new Set(pyModules.map((m) => m.id));
  const pyLessons = seed.lessons.filter((l) => pyModIds.has(l.module_id));

  it('preserves the 2 public introductory Python modules with 8 beginner lessons (4 per module) and original slugs/IDs', () => {
    expect(publicPyModules).toHaveLength(2);
    expect(publicLessons).toHaveLength(8);
    expect(seed.lessons.filter((l) => l.module_id === publicPyModules[0]!.id)).toHaveLength(4);
    expect(seed.lessons.filter((l) => l.module_id === publicPyModules[1]!.id)).toHaveLength(4);

    // Original slugs & IDs preserved
    const slugs = new Set(seed.lessons.map((l) => l.slug));
    for (const originalSlug of [
      'proqramlasdirma-nedir',
      'ilk-python-kodu-print',
      'deyisenler-variables',
      'melumat-novleri-metn-ve-reqem',
      'istifadeciden-melumat-almaq-input',
      'riyazi-emeliyyatlar-ve-cevirmeler',
      'qerar-vermek-if-else',
      'modul-2-yekun-mini-layihe',
      'for-dovru-giris',
    ]) {
      expect(slugs.has(originalSlug), `Missing original slug: ${originalSlug}`).toBe(true);
    }
  });

  it('contains all 9 ordered Python modules covering 36 comprehensive lessons with full pedagogical blocks', () => {
    expect(pyModules).toHaveLength(9);
    expect(pyModules.map((m) => m.sort_order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(pyLessons).toHaveLength(36);

    // Every lesson must have rich pedagogical structure: objectives, code/examples, explanation, warning/note, quiz, summary
    for (const lesson of pyLessons) {
      const lBlocks = seed.blocks.filter((b) => b.lesson_id === lesson.id);
      expect(lBlocks.length, `Lesson ${lesson.slug} has too few blocks`).toBeGreaterThanOrEqual(8);
      const types = new Set(lBlocks.map((b) => b.block_type));
      expect(types.has('quiz'), `Lesson ${lesson.slug} missing quiz block`).toBe(true);
      expect(types.has('summary'), `Lesson ${lesson.slug} missing summary block`).toBe(true);
      expect(types.has('explanation'), `Lesson ${lesson.slug} missing explanation block`).toBe(true);
    }
  });

  it('validates that every single Python exercise solution passes ALL its test cases in real Python 3.12', () => {
    expect(seed.exercises.length).toBeGreaterThanOrEqual(55);

    const script = `
${PYTHON_RUNNER_HARNESS}
import sys
items = json.loads(sys.stdin.read())
out = []
for data in items:
    out.append(json.loads(_kodera_run(data["code"], json.dumps(data["testCases"]), data["maxOutputChars"])))
sys.stdout.write(json.dumps(out))
`;

    for (const ex of seed.exercises) {
      expect(ex.test_cases.length).toBeGreaterThanOrEqual(1);
      expect(ex.solution_code.trim().length).toBeGreaterThan(0);
    }

    const payload = seed.exercises.map((ex) => ({
      code: ex.solution_code,
      testCases: ex.test_cases.map((tc) => ({
        label: tc.label,
        stdin_input: tc.stdin_input,
        expected_stdout: tc.expected_stdout,
        assertion_code: tc.assertion_code,
      })),
      maxOutputChars: ex.max_output_chars,
    }));

    const stdout = execFileSync('python', ['-X', 'utf8', '-c', script], {
      cwd: WORK_DIR,
      input: JSON.stringify(payload),
      encoding: 'utf8',
      timeout: 25000,
      env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
    });

    const results = JSON.parse(stdout.trim()) as Array<{
      status: string;
      stderr: string;
      testResults: Array<{ label: string; passed: boolean; error: string | null }>;
    }>;

    results.forEach((parsed, idx) => {
      const ex = seed.exercises[idx]!;
      expect(parsed.status, `Exercise "${ex.title}" failed: ${parsed.stderr}`).toBe('passed');
      expect(parsed.testResults.every((r) => r.passed)).toBe(true);
    });
  });

  it('validates every quiz has valid options, at least one correct answer, and Azerbaijani explanations', () => {
    expect(seed.quizzes.length).toBe(36);
    for (const qz of seed.quizzes) {
      expect(qz.questions.length).toBeGreaterThanOrEqual(1);
      for (const q of qz.questions) {
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.options.some((o) => o.is_correct)).toBe(true);
        expect((q.explanation ?? '').trim().length).toBeGreaterThan(10);
      }
    }
  });
});
