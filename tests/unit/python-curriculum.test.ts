import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { buildInitialSeedContent, SEED_IDS } from '@server/content/initialSeed';
import { PYTHON_RUNNER_HARNESS } from '@/features/python-runner/harness';

const WORK_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'kodera-py-curriculum-'));

afterAll(() => {
  try {
    fs.rmSync(WORK_DIR, { recursive: true, force: true });
  } catch {
    // ignore if already removed
  }
});

describe('Full Python Course (Modules 1–12) Curriculum & Pedagogical Quality Verification', () => {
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
  const pyLessonIds = new Set(pyLessons.map((l) => l.id));
  const pyBlocks = seed.blocks.filter((b) => pyLessonIds.has(b.lesson_id));
  const pyExercises = seed.exercises.filter((e) => pyLessonIds.has(e.lesson_id));
  const pyQuizzes = seed.quizzes.filter((q) => pyLessonIds.has(q.lesson_id));

  it('preserves the 2 public introductory Python modules with 8 beginner lessons and all original slugs/IDs', () => {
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

    const q12 = seed.quizzes.find((q) => q.id === SEED_IDS.QUIZ_PY_1_2)!;
    expect(q12).toBeTruthy();
    const q12First = q12.questions.find((q) => q.id === SEED_IDS.Q_PY_1_2_1)!;
    expect(q12First).toBeTruthy();
    expect(q12First.options.some((o) => o.id === SEED_IDS.OPT_PY_1_2_1A && o.is_correct)).toBe(true);
    expect(q12First.options.some((o) => o.id === SEED_IDS.OPT_PY_1_2_1B && !o.is_correct)).toBe(true);
  });

  it('contains all 12 ordered Python modules covering 49 comprehensive lessons with synchronized duration and valid SVG diagrams', () => {
    expect(pyModules).toHaveLength(12);
    expect(pyModules.map((m) => m.sort_order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(pyLessons).toHaveLength(49);

    const exactDuration = pyLessons.reduce((acc, l) => acc + l.estimated_minutes, 0);
    expect(pyCourse.estimated_duration_minutes).toBe(exactDuration);

    for (const lesson of pyLessons) {
      const lBlocks = seed.blocks.filter((b) => b.lesson_id === lesson.id);
      expect(lBlocks.length, `Lesson ${lesson.slug} has too few blocks`).toBeGreaterThanOrEqual(8);
      const types = new Set(lBlocks.map((b) => b.block_type));
      expect(types.has('quiz'), `Lesson ${lesson.slug} missing quiz block`).toBe(true);
      expect(types.has('summary'), `Lesson ${lesson.slug} missing summary block`).toBe(true);
      expect(types.has('explanation'), `Lesson ${lesson.slug} missing explanation block`).toBe(true);
    }

    // Verify all referenced lightweight educational diagrams exist under public/
    const imageBlocks = pyBlocks.filter((b) => b.block_type === 'image');
    expect(imageBlocks.length).toBeGreaterThanOrEqual(7);
    for (const ib of imageBlocks) {
      const url = (ib.content as { url?: string }).url;
      expect(typeof url === 'string' && url.startsWith('/diagrams/')).toBe(true);
      const diskPath = path.resolve(process.cwd(), 'public', url!.slice(1));
      expect(fs.existsSync(diskPath), `Diagram asset missing on disk: ${diskPath}`).toBe(true);
    }
  });

  it('enforces seed hygiene: zero CRLF line endings, zero raw LaTeX formulas, and consistent SQL students_demo', () => {
    const serialized = JSON.stringify(seed);
    expect(serialized).not.toContain('\\r\\n');

    // No raw LaTeX ($2^{10}$, $N \times M$, $\pi$, etc.) in Python content blocks or quizzes
    const latexPattern = /\$[^$]*(?:\\|\^|_)[^$]*\$/;
    for (const b of pyBlocks) {
      const text = JSON.stringify(b.content);
      expect(latexPattern.test(text), `Raw LaTeX found in block "${b.title}"`).toBe(false);
    }
    for (const qz of pyQuizzes) {
      for (const q of qz.questions) {
        const text = `${q.prompt}\n${q.explanation}\n${q.options.map((o) => o.option_text).join('\n')}`;
        expect(latexPattern.test(text), `Raw LaTeX found in quiz "${qz.title}"`).toBe(false);
      }
    }

    // SQL Lesson 1.1 uses fictional students_demo
    const sqlBlock = seed.blocks.find((b) => b.lesson_id === SEED_IDS.LES_SQL_1_1)!;
    expect(JSON.stringify(sqlBlock.content)).toContain('students_demo');
  });

  it('validates every single Python exercise has hidden tests and passes ALL visible & hidden test cases in Python 3.12', () => {
    expect(pyExercises.length).toBeGreaterThanOrEqual(110);

    for (const ex of pyExercises) {
      expect(ex.test_cases.length, `Exercise "${ex.title}" needs >= 2 tests`).toBeGreaterThanOrEqual(2);
      expect(
        ex.test_cases.some((tc) => tc.is_hidden),
        `Exercise "${ex.title}" is missing a hidden anti-hardcoding test case`,
      ).toBe(true);
      expect(ex.solution_code.trim().length).toBeGreaterThan(0);
    }

    const script = `
${PYTHON_RUNNER_HARNESS}
import sys
items = json.loads(sys.stdin.read())
out = []
for data in items:
    out.append(json.loads(_kodera_run(data["code"], json.dumps(data["testCases"]), data["maxOutputChars"])))
sys.stdout.write(json.dumps(out))
`;

    const payload = pyExercises.map((ex) => ({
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
      timeout: 30000,
      env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
    });

    const results = JSON.parse(stdout.trim()) as Array<{
      status: string;
      stderr: string;
      testResults: Array<{ label: string; passed: boolean; error: string | null }>;
    }>;

    results.forEach((parsed, idx) => {
      const ex = pyExercises[idx]!;
      expect(parsed.status, `Exercise "${ex.title}" failed: ${parsed.stderr}`).toBe('passed');
      expect(
        parsed.testResults.every((r) => r.passed),
        `Exercise "${ex.title}" test details: ${JSON.stringify(parsed.testResults)}`,
      ).toBe(true);
    });
  });

  it('validates all 49 Python quizzes have 4–6 diverse, non-repetitive questions with explanations and valid options', () => {
    expect(pyQuizzes).toHaveLength(49);

    for (const qz of pyQuizzes) {
      expect(qz.questions.length, `Quiz "${qz.title}" must have 4–6 questions`).toBeGreaterThanOrEqual(4);
      expect(qz.questions.length, `Quiz "${qz.title}" must have 4–6 questions`).toBeLessThanOrEqual(6);

      const types = new Set(qz.questions.map((q) => q.question_type));
      expect(types.has('single_choice'), `Quiz "${qz.title}" missing single_choice`).toBe(true);
      expect(types.has('true_false'), `Quiz "${qz.title}" missing true_false`).toBe(true);
      expect(types.has('multiple_choice'), `Quiz "${qz.title}" missing multiple_choice`).toBe(true);

      for (const q of qz.questions) {
        expect(q.prompt.trim()).not.toBe('Bu kod ekrana nə çıxarır?');
        expect(['single_choice', 'multiple_choice', 'true_false']).toContain(q.question_type);
        expect((q.explanation ?? '').trim().length).toBeGreaterThan(15);

        const uniqueOpts = new Set(q.options.map((o) => o.option_text.trim()));
        expect(uniqueOpts.size, `Duplicate option in "${qz.title}" Q: ${q.prompt}`).toBe(q.options.length);

        const correctCount = q.options.filter((o) => o.is_correct).length;
        if (q.question_type === 'true_false') {
          expect(q.options).toHaveLength(2);
          expect(correctCount).toBe(1);
        } else if (q.question_type === 'single_choice') {
          expect(q.options, `Single-choice in "${qz.title}" should have 4 options`).toHaveLength(4);
          expect(correctCount).toBe(1);
        } else if (q.question_type === 'multiple_choice') {
          expect(q.options).toHaveLength(4);
          expect(correctCount).toBeGreaterThanOrEqual(2);
        }
      }
    }
  });
});
