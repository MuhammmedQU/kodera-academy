import crypto from 'node:crypto';
import type {
  AdminQuiz,
  LessonContentBlock,
  LessonItem,
  QuizQuestionType,
} from '../../src/shared/types/domain.js';
import type { SeedExercise } from './initialSeed.js';

export interface ModuleContentBundle {
  lessons: LessonItem[];
  blocks: LessonContentBlock[];
  exercises: SeedExercise[];
  quizzes: AdminQuiz[];
}

const NOW = '2026-11-24T00:00:00.000Z';

/**
 * Generates a deterministic RFC-4122 v4-shaped UUID from a stable namespace key
 * so SQL seeds and local sandbox IDs never drift across runs.
 */
export function deterministicUuid(key: string): string {
  const hash = crypto.createHash('sha256').update(`kodera-py-v2:${key}`).digest('hex');
  return [
    hash.slice(0, 8),
    hash.slice(8, 12),
    `4${hash.slice(13, 16)}`,
    `8${hash.slice(17, 20)}`,
    hash.slice(20, 32),
  ].join('-');
}

export interface ProgressiveCodeExampleSpec {
  title: string;
  filename: string;
  code: string;
  expectedOutput?: string;
  /** Test-only: lines fed to input() when the test suite runs this example in real Python (output is then a terminal transcript). */
  verifyStdin?: string;
  walkthroughTitle?: string;
  walkthroughIntro: string;
  steps: Array<{ line: number; note: string }>;
}

export interface CommonMistakeSpec {
  title: string;
  description: string;
  wrongCode: string;
  whyItHappens: string;
  correctedCode: string;
  /** Test-only: Python error name the wrong code must raise (e.g. 'NameError'). Omit for logic errors that do not crash. */
  expectedError?: string;
  /** Test-only: lines fed to input() when running wrongCode/correctedCode. */
  verifyStdin?: string;
}

export interface ExerciseSpec {
  id?: string;
  title: string;
  instructions: string;
  starterCode: string;
  solutionCode: string;
  /** If set, a collapsed 'Həll və izah' block (solution + explanation) is added right after the exercise. */
  solutionExplanation?: string;
  hints: string[];
  testCases: Array<{
    id?: string;
    label: string;
    stdinInput?: string;
    expectedStdout?: string | null;
    assertionCode?: string | null;
    isHidden?: boolean;
  }>;
}

export interface QuizSpec {
  id?: string;
  title: string;
  description: string;
  questions: Array<{
    id?: string;
    questionType?: QuizQuestionType;
    prompt: string;
    codeSnippet?: string | null;
    explanation: string;
    options: Array<{
      id?: string;
      text: string;
      isCorrect: boolean;
    }>;
  }>;
}

export interface PedagogicalLessonSpec {
  id?: string;
  moduleId: string;
  sortOrder: number;
  slug: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  whyWeLearn: string;
  learningObjectives: string[];
  prerequisites: string[];
  simpleExplanationHeading: string;
  simpleExplanation: string;
  analogy?: {
    title: string;
    scenario: string;
    code?: string;
    expectedOutput?: string;
    technicalNote: string;
  };
  diagram?: {
    title: string;
    url: string;
    alt: string;
    caption: string;
  };
  technicalHeading: string;
  technicalExplanation: string;
  syntaxExample?: {
    title: string;
    filename: string;
    code: string;
    expectedOutput?: string;
  };
  examples: ProgressiveCodeExampleSpec[];
  extraNotes?: Array<{ title: string; text: string }>;
  mistakes: CommonMistakeSpec[];
  exercises: ExerciseSpec[];
  challenge: {
    title: string;
    problem: string;
    verifyStdin?: string;
    revealTitle?: string;
    solutionCode: string;
    solutionExplanation: string;
  };
  quiz: QuizSpec;
  keyTakeaways: string[];
  completionCriteria: string[];
  nextLessonConnection: string;
}

export function compilePedagogicalModule(specs: PedagogicalLessonSpec[]): ModuleContentBundle {
  const lessons: LessonItem[] = [];
  const blocks: LessonContentBlock[] = [];
  const exercises: SeedExercise[] = [];
  const quizzes: AdminQuiz[] = [];

  for (const spec of specs) {
    const lessonId = spec.id ?? deterministicUuid(`lesson:${spec.slug}`);
    lessons.push({
      id: lessonId,
      module_id: spec.moduleId,
      slug: spec.slug,
      title: spec.title,
      summary: spec.summary,
      estimated_minutes: spec.estimatedMinutes,
      sort_order: spec.sortOrder,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    });

    let blockOrder = 0;
    const pushBlock = (
      blockType: LessonContentBlock['block_type'],
      title: string | null,
      content: Record<string, unknown>,
      refs?: { exercise_id?: string; quiz_id?: string },
    ) => {
      blockOrder += 1;
      blocks.push({
        id: deterministicUuid(`block:${spec.slug}:${blockOrder}`),
        lesson_id: lessonId,
        locale: 'az',
        block_type: blockType,
        sort_order: blockOrder,
        title,
        content,
        exercise_id: refs?.exercise_id ?? null,
        quiz_id: refs?.quiz_id ?? null,
        is_published: true,
      });
    };

    // 1. Why we learn + Learning Objectives + Prerequisites
    pushBlock('paragraph', 'Niyə bu mövzunu öyrənirik?', {
      text: spec.whyWeLearn,
      objectives: spec.learningObjectives,
      prerequisites: spec.prerequisites,
    });

    // 2. Simple Explanation
    pushBlock('heading', null, { level: 2, text: spec.simpleExplanationHeading });
    pushBlock('paragraph', null, { text: spec.simpleExplanation });

    // 3. Real-life Analogy + Technical Distinction
    if (spec.analogy) {
      pushBlock('example', spec.analogy.title, {
        scenario: spec.analogy.scenario,
        language: 'python',
        ...(spec.analogy.code ? { code: spec.analogy.code } : {}),
        ...(spec.analogy.expectedOutput ? { expected_output: spec.analogy.expectedOutput } : {}),
        walkthrough: spec.analogy.technicalNote,
      });
    }

    // 3b. Optional Lightweight Educational SVG Diagram
    if (spec.diagram) {
      pushBlock('image', spec.diagram.title, {
        url: spec.diagram.url,
        alt: spec.diagram.alt,
        caption: spec.diagram.caption,
      });
    }

    // 4. Detailed Technical Explanation & Syntax
    pushBlock('heading', null, { level: 2, text: spec.technicalHeading });
    pushBlock('paragraph', null, { text: spec.technicalExplanation });
    if (spec.syntaxExample) {
      pushBlock('code', spec.syntaxExample.title, {
        language: 'python',
        filename: spec.syntaxExample.filename,
        code: spec.syntaxExample.code,
        ...(spec.syntaxExample.expectedOutput
          ? { expected_output: spec.syntaxExample.expectedOutput }
          : {}),
      });
    }

    // 5. Progressive Code Examples + Line-by-line & Execution Walkthroughs
    for (const ex of spec.examples) {
      pushBlock('code', ex.title, {
        language: 'python',
        filename: ex.filename,
        code: ex.code,
        ...(ex.expectedOutput ? { expected_output: ex.expectedOutput } : {}),
        ...(ex.verifyStdin !== undefined ? { verify_stdin: ex.verifyStdin } : {}),
      });
      pushBlock(
        'explanation',
        ex.walkthroughTitle ?? 'Sətir-sətir izah və İcra addımları',
        {
          text: ex.walkthroughIntro,
          steps: ex.steps,
        },
      );
    }

    if (spec.extraNotes) {
      for (const n of spec.extraNotes) {
        pushBlock('note', n.title, { text: n.text });
      }
    }

    // 6. Common Mistakes + Why + Corrected Code
    for (const m of spec.mistakes) {
      pushBlock('warning', m.title, {
        text: m.description,
        common_mistake: m.wrongCode,
        why_it_happens: m.whyItHappens,
        corrected_code: m.correctedCode,
        ...(m.expectedError ? { expected_error: m.expectedError } : {}),
        ...(m.verifyStdin !== undefined ? { verify_stdin: m.verifyStdin } : {}),
      });
    }

    // 7. Practical Interactive Exercises
    spec.exercises.forEach((exSpec, exIdx) => {
      const exId = exSpec.id ?? deterministicUuid(`exercise:${spec.slug}:${exIdx + 1}`);
      const builtEx: SeedExercise = {
        id: exId,
        lesson_id: lessonId,
        locale: 'az',
        title: exSpec.title,
        instructions: exSpec.instructions,
        programming_language: 'python',
        starter_code: exSpec.starterCode,
        solution_code: exSpec.solutionCode,
        hints: exSpec.hints,
        execution_mode: 'pyodide_worker',
        time_limit_ms: 4000,
        max_output_chars: 10000,
        test_cases: exSpec.testCases.map((tc, tcIdx) => ({
          id: tc.id ?? deterministicUuid(`tc:${spec.slug}:${exIdx + 1}:${tcIdx + 1}`),
          exercise_id: exId,
          label: tc.label,
          stdin_input: tc.stdinInput ?? '',
          expected_stdout: tc.expectedStdout ?? null,
          assertion_code: tc.assertionCode ?? null,
          is_hidden: tc.isHidden ?? false,
          sort_order: tcIdx + 1,
        })),
      };
      exercises.push(builtEx);
      pushBlock(
        'exercise',
        `Praktik Tapşırıq: ${exSpec.title}`,
        { display_mode: 'inline' },
        { exercise_id: exId },
      );
      if (exSpec.solutionExplanation) {
        pushBlock('explanation', `Həll və izah: ${exSpec.title}`, {
          text: 'Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.',
          language: 'python',
          reveal_title: 'Həlli və izahı göstər',
          reveal_code: exSpec.solutionCode,
          reveal_explanation: exSpec.solutionExplanation,
          verify_stdin: (exSpec.testCases[0]?.stdinInput ?? ''),
        });
      }
    });

    // 8. Independent Challenge with Collapsible Solution & Detailed Explanation
    pushBlock('explanation', spec.challenge.title, {
      text: spec.challenge.problem,
      language: 'python',
      reveal_title:
        spec.challenge.revealTitle ??
        'Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər',
      reveal_code: spec.challenge.solutionCode,
      ...(spec.challenge.verifyStdin !== undefined ? { verify_stdin: spec.challenge.verifyStdin } : {}),
      reveal_explanation: spec.challenge.solutionExplanation,
    });

    // 9. Knowledge Check Quiz
    const quizId = spec.quiz.id ?? deterministicUuid(`quiz:${spec.slug}`);
    const builtQuiz: AdminQuiz = {
      id: quizId,
      lesson_id: lessonId,
      locale: 'az',
      title: spec.quiz.title,
      description: spec.quiz.description,
      passing_score_percent: 70,
      max_attempts: null,
      status: 'published',
      questions: spec.quiz.questions.map((q, qIdx) => {
        const qId = q.id ?? deterministicUuid(`qq:${spec.slug}:${qIdx + 1}`);
        return {
          id: qId,
          quiz_id: quizId,
          question_type: q.questionType ?? 'single_choice',
          prompt: q.prompt,
          code_snippet: q.codeSnippet ?? null,
          code_language: q.codeSnippet ? 'python' : null,
          explanation: q.explanation,
          points: 1,
          sort_order: qIdx + 1,
          options: q.options.map((o, oIdx) => ({
            id: o.id ?? deterministicUuid(`qo:${spec.slug}:${qIdx + 1}:${oIdx + 1}`),
            question_id: qId,
            option_text: o.text,
            is_correct: o.isCorrect,
            sort_order: oIdx + 1,
          })),
        };
      }),
    };
    quizzes.push(builtQuiz);
    pushBlock('quiz', spec.quiz.title, { display_mode: 'inline' }, { quiz_id: quizId });

    // 10. Lesson Summary + Completion Criteria + Next Lesson Connection
    pushBlock('summary', 'Dərsin Xülasəsi', {
      key_takeaways: spec.keyTakeaways,
      completion_criteria: spec.completionCriteria,
      next_step_hint: spec.nextLessonConnection,
    });
  }

  return { lessons, blocks, exercises, quizzes };
}
