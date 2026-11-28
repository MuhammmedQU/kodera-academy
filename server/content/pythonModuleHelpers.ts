import type { QuizSpec } from './pedagogicalBuilder.js';

/** Joins source lines into a Python code string (keeps lesson source readable). */
export const code = (...lines: string[]): string => lines.join('\n');

/**
 * Builds a single-choice quiz question. The correct answer is inserted at position `pos`
 * (0-based) so the correct option is not always first.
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
  return { prompt, explanation, options, ...(codeSnippet ? { codeSnippet } : {}) };
}
