import type { QuizSpec } from './pedagogicalBuilder.js';

/** Joins source lines into a Python code string (keeps lesson source readable). */
export const code = (...lines: string[]): string => lines.join('\n');

/**
 * Legacy 3-option single-choice helper (preserved for backwards compatibility).
 */
export function q(
  prompt: string,
  correct: string,
  wrong: [string, string],
  explanation: string,
  pos: 0 | 1 | 2,
  codeSnippet?: string,
): QuizSpec['questions'][number] {
  const options = [
    { text: wrong[0], isCorrect: false },
    { text: wrong[1], isCorrect: false },
  ];
  options.splice(pos, 0, { text: correct, isCorrect: true });
  return {
    questionType: 'single_choice',
    prompt,
    explanation,
    options,
    ...(codeSnippet ? { codeSnippet } : {}),
  };
}

/**
 * 4-option single-choice question helper. Inserts the correct option at 0-based `pos`.
 */
export function q4(
  prompt: string,
  correct: string,
  wrong: [string, string, string],
  explanation: string,
  pos: 0 | 1 | 2 | 3,
  codeSnippet?: string,
): QuizSpec['questions'][number] {
  const options = [
    { text: wrong[0], isCorrect: false },
    { text: wrong[1], isCorrect: false },
    { text: wrong[2], isCorrect: false },
  ];
  options.splice(pos, 0, { text: correct, isCorrect: true });
  return {
    questionType: 'single_choice',
    prompt,
    explanation,
    options,
    ...(codeSnippet ? { codeSnippet } : {}),
  };
}

/**
 * True / False question helper (`Doğru` / `Yanlış`).
 */
export function tf(
  prompt: string,
  isTrue: boolean,
  explanation: string,
  codeSnippet?: string,
): QuizSpec['questions'][number] {
  return {
    questionType: 'true_false',
    prompt,
    explanation,
    options: [
      { text: 'Doğru', isCorrect: isTrue },
      { text: 'Yanlış', isCorrect: !isTrue },
    ],
    ...(codeSnippet ? { codeSnippet } : {}),
  };
}

/**
 * Multiple-choice question helper (supports 2+ correct options out of 4).
 */
export function mc(
  prompt: string,
  optionPairs: Array<[string, boolean]>,
  explanation: string,
  codeSnippet?: string,
): QuizSpec['questions'][number] {
  return {
    questionType: 'multiple_choice',
    prompt,
    explanation,
    options: optionPairs.map(([text, isCorrect]) => ({ text, isCorrect })),
    ...(codeSnippet ? { codeSnippet } : {}),
  };
}
