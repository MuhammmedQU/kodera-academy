import { Fragment, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Eye,
  Info,
  ListChecks,
  PlayCircle,
  Sparkles,
  Target,
} from 'lucide-react';
import type {
  ExerciseAttemptSummary,
  LessonContentBlock,
  PublicExercise,
  QuizAttemptResult,
  QuizAttemptSummary,
} from '@shared/types/domain';
import { Button } from '@/components/ui';
import { CodeBlock } from './CodeBlock';
import { ExerciseBlock, type PythonRunOutcome } from './ExerciseBlock';
import { QuizBlock } from './QuizBlock';
import { isSafeImageUrl, isSafeUrl } from '@/lib/formatters';

interface LessonContentRendererProps {
  blocks: LessonContentBlock[];
  canTrackStudentActions: boolean;
  courseTitle?: string;
  lessonTitle?: string;
  previousQuizAttempts?: Record<string, QuizAttemptSummary[]>;
  previousExerciseAttempts?: Record<string, ExerciseAttemptSummary[]>;
  onRunPython?: (
    code: string,
    exercise: PublicExercise,
    onStatus?: (stage: string) => void,
  ) => Promise<PythonRunOutcome>;
  onQuizSubmitted?: (quizId: string, result: QuizAttemptResult) => void;
  onExerciseAttemptSaved?: (exerciseId: string, attempt: ExerciseAttemptSummary) => void;
}

function renderBacktickSpans(input: string) {
  const parts = input.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className="rounded-md bg-[#EEF2FF] px-1.5 py-0.5 font-mono text-[0.9em] font-medium text-[#3730A3]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

/**
 * Safely renders text with inline `code` backtick spans and **bold** markers
 * (including bold wrapping inline `code`) using pure React elements (zero XSS surface).
 */
export function RichInlineText({ text }: { text: string }) {
  const tokens = text.split(/(\*\*(?:`[^`]*`|(?!\*\*)[^`])+\*\*|`[^`]+`)/g);
  return (
    <>
      {tokens.map((token, idx) => {
        if (token.startsWith('**') && token.endsWith('**') && token.length >= 4) {
          return (
            <strong key={idx} className="font-semibold text-[#18181B]">
              {renderBacktickSpans(token.slice(2, -2))}
            </strong>
          );
        }
        if (token.startsWith('`') && token.endsWith('`') && token.length >= 2) {
          return (
            <code
              key={idx}
              className="rounded-md bg-[#EEF2FF] px-1.5 py-0.5 font-mono text-[0.9em] font-medium text-[#3730A3]"
            >
              {token.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={idx}>{token}</Fragment>;
      })}
    </>
  );
}

function SafeLessonImage({ url, alt, caption }: { url: string; alt: string; caption?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <figure className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 text-center text-xs text-zinc-500">
        Şəkil yüklənə bilmədi ({alt}).
      </figure>
    );
  }
  return (
    <figure className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-3">
      <img
        src={url}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="mx-auto max-h-[420px] w-full rounded-xl object-contain"
      />
      {caption && (
        <figcaption className="mt-2.5 text-center text-xs text-zinc-500">{caption}</figcaption>
      )}
    </figure>
  );
}

function CollapsibleSolution({
  title,
  code,
  language,
  explanation,
}: {
  title?: string;
  code?: string;
  language?: string;
  explanation?: string;
}) {
  const [open, setOpen] = useState(false);
  if (!code && !explanation) return null;

  return (
    <div className="mt-4 rounded-xl border border-[#4338CA]/25 bg-white p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-xs font-semibold text-[#312E81]">
          <Eye className="h-4 w-4 text-[#4338CA]" />
          {title || 'Nümunə həll və izah (əvvəlcə özünüz yazmağa cəhd edin)'}
        </span>
        <Button variant="outline" size="sm" onClick={() => setOpen((prev) => !prev)}>
          {open ? (
            <>
              Həlli gizlət <ChevronUp className="h-3.5 w-3.5" />
            </>
          ) : (
            <>
              Həlli göstər <ChevronDown className="h-3.5 w-3.5" />
            </>
          )}
        </Button>
      </div>
      {open && (
        <div className="mt-3 space-y-3 border-t border-zinc-100 pt-3">
          {code && <CodeBlock code={code} language={language || 'python'} filename="solution.py" />}
          {explanation && (
            <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-700">
              <RichInlineText text={explanation} />
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((x): x is string => typeof x === 'string') : [];
}

function asLinksArray(value: unknown): Array<{ label: string; url: string }> {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (item): item is { label: string; url: string } =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as { label?: unknown }).label === 'string' &&
        typeof (item as { url?: unknown }).url === 'string' &&
        isSafeUrl((item as { url: string }).url),
    )
    .map((item) => ({ label: item.label.trim(), url: item.url.trim() }))
    .filter((item) => item.label.length > 0);
}

export function LessonContentRenderer({
  blocks,
  canTrackStudentActions,
  courseTitle,
  lessonTitle,
  previousQuizAttempts = {},
  previousExerciseAttempts = {},
  onRunPython,
  onQuizSubmitted,
  onExerciseAttemptSaved,
}: LessonContentRendererProps) {
  return (
    <div className="space-y-6">
      {blocks.map((block) => {
        const c = block.content;

        switch (block.block_type) {
          case 'heading': {
            const level = c.level === 3 ? 3 : 2;
            const text = asString(c.text, block.title ?? '');
            return level === 3 ? (
              <h3 key={block.id} className="pt-2 font-display text-xl font-bold text-[#18181B]">
                {text}
              </h3>
            ) : (
              <h2
                key={block.id}
                className="border-b border-zinc-200/80 pb-2 pt-3 font-display text-2xl font-extrabold text-[#18181B]"
              >
                {text}
              </h2>
            );
          }

          case 'paragraph': {
            const text = asString(c.text);
            const objectives = asStringArray(c.objectives);
            const prerequisites = asStringArray(c.prerequisites);
            const links = asLinksArray(c.links);
            const videoUrl = asString(c.video_url);
            const videoTitle = asString(c.video_title, 'Video izaha keçid');
            const resourceUrl = asString(c.resource_url);
            const resourceLabel = asString(c.resource_label, 'Dərs faylını yüklə');

            return (
              <div key={block.id} className="space-y-3">
                {block.title && (
                  <h3 className="font-display text-base font-bold text-[#18181B]">
                    <RichInlineText text={block.title} />
                  </h3>
                )}
                {text && (
                  <p className="whitespace-pre-line text-base leading-relaxed text-zinc-700">
                    <RichInlineText text={text} />
                  </p>
                )}

                {objectives.length > 0 && (
                  <div className="rounded-2xl border border-indigo-200/80 bg-[#EEF2FF]/50 p-4">
                    <p className="flex items-center gap-2 font-display text-xs font-bold tracking-wide text-[#312E81] uppercase">
                      <Target className="h-4 w-4 text-[#4338CA]" />
                      Bu dərsin öyrənmə hədəfləri
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {objectives.map((obj, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm leading-relaxed text-zinc-800"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4338CA]" />
                          <span>
                            <RichInlineText text={obj} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {prerequisites.length > 0 && (
                  <div className="rounded-xl border border-zinc-200 bg-[#FAFAF9] px-4 py-3 text-xs text-zinc-700">
                    <span className="font-semibold text-[#18181B]">İlkin tələblər: </span>
                    {prerequisites.join(' • ')}
                  </div>
                )}

                {(isSafeUrl(videoUrl) || isSafeUrl(resourceUrl) || links.length > 0) && (
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {isSafeUrl(videoUrl) && (
                      <a
                        href={videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#4338CA]/30 bg-[#EEF2FF] px-3.5 py-2 text-xs font-semibold text-[#312E81] hover:bg-[#E0E7FF]"
                      >
                        <PlayCircle className="h-4 w-4 text-[#4338CA]" />
                        {videoTitle}
                        <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                      </a>
                    )}
                    {isSafeUrl(resourceUrl) && (
                      <a
                        href={resourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
                      >
                        <Download className="h-4 w-4 text-emerald-600" />
                        {resourceLabel}
                      </a>
                    )}
                    {links.map((lnk, idx) => (
                      <a
                        key={idx}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#18181B] hover:border-[#4338CA]/40 hover:text-[#4338CA]"
                      >
                        {lnk.label}
                        <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          case 'image': {
            const url = asString(c.url || c.storage_path);
            const alt = asString(c.alt, block.title ?? 'Dərs illüstrasiyası');
            const caption = asString(c.caption);
            if (!isSafeImageUrl(url)) return null;
            return <SafeLessonImage key={block.id} url={url} alt={alt} caption={caption} />;
          }

          case 'code': {
            const highlightLines = Array.isArray(c.highlight_lines)
              ? c.highlight_lines.filter((n): n is number => typeof n === 'number')
              : [];
            return (
              <CodeBlock
                key={block.id}
                code={asString(c.code)}
                language={asString(c.language, 'python')}
                filename={asString(c.filename) || undefined}
                title={block.title}
                expectedOutput={asString(c.expected_output) || undefined}
                highlightLines={highlightLines}
              />
            );
          }

          case 'explanation': {
            const text = asString(c.text);
            const steps = Array.isArray(c.steps)
              ? (c.steps as Array<{ line?: number | string; note?: string }>)
              : [];
            const revealCode = asString(c.reveal_code);
            const revealExplanation = asString(c.reveal_explanation);
            const revealTitle = asString(c.reveal_title);

            return (
              <div
                key={block.id}
                className="rounded-2xl border border-[#4338CA]/20 bg-[#EEF2FF]/60 p-5"
              >
                <div className="mb-2 flex items-center gap-2 font-display text-sm font-bold text-[#312E81]">
                  <Sparkles className="h-4 w-4 text-[#4338CA]" />
                  {block.title || 'Bu kod necə işləyir?'}
                </div>
                {text && (
                  <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-800">
                    <RichInlineText text={text} />
                  </p>
                )}
                {steps.length > 0 && (
                  <ol className="mt-3 space-y-2">
                    {steps.map((st, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl bg-white/85 px-3.5 py-2.5 text-sm text-zinc-800"
                      >
                        <span className="mt-0.5 flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-[#4338CA] px-1.5 font-mono text-[11px] font-bold text-white">
                          {st.line ?? idx + 1}
                        </span>
                        <span className="leading-relaxed">
                          <RichInlineText text={st.note ?? ''} />
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
                <CollapsibleSolution
                  title={revealTitle || undefined}
                  code={revealCode || undefined}
                  language={asString(c.language, 'python')}
                  explanation={revealExplanation || undefined}
                />
              </div>
            );
          }

          case 'example': {
            const scenario = asString(c.scenario);
            const code = asString(c.code);
            const walkthrough = asString(c.walkthrough);
            return (
              <div
                key={block.id}
                className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs"
              >
                <div className="flex items-center gap-2 font-display text-sm font-bold text-[#18181B]">
                  <BookMarked className="h-4 w-4 text-[#F59E0B]" />
                  {block.title || 'Real Həyat Nümunəsi'}
                </div>
                {scenario && (
                  <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-700">
                    <RichInlineText text={scenario} />
                  </p>
                )}
                {code && (
                  <CodeBlock
                    code={code}
                    language={asString(c.language, 'python')}
                    expectedOutput={asString(c.expected_output) || undefined}
                  />
                )}
                {walkthrough && (
                  <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-600">
                    <RichInlineText text={walkthrough} />
                  </p>
                )}
              </div>
            );
          }

          case 'note': {
            return (
              <div
                key={block.id}
                className="flex gap-3 rounded-2xl border border-sky-200 bg-sky-50/75 p-4 text-sm text-sky-950"
              >
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
                <div className="space-y-1">
                  <p className="font-semibold">
                    <RichInlineText text={block.title || 'Vacib qeyd'} />
                  </p>
                  <p className="whitespace-pre-line leading-relaxed">
                    <RichInlineText text={asString(c.text)} />
                  </p>
                </div>
              </div>
            );
          }

          case 'warning': {
            const commonMistake = asString(c.common_mistake);
            const whyItHappens = asString(c.why_it_happens);
            const correctedCode = asString(c.corrected_code);
            return (
              <div
                key={block.id}
                className="flex gap-3 rounded-2xl border border-[#F59E0B]/45 bg-[#FEF3C7]/65 p-4 text-sm text-[#78350F]"
              >
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div className="min-w-0 flex-1 space-y-2.5">
                  <p className="font-bold">
                    <RichInlineText text={block.title || 'Diqqət: Tez-tez edilən xəta'} />
                  </p>
                  <p className="whitespace-pre-line leading-relaxed">
                    <RichInlineText text={asString(c.text)} />
                  </p>
                  {commonMistake && (
                    <div className="space-y-1">
                      <span className="text-xs font-bold tracking-wide text-red-800 uppercase">
                        Yanlış kod:
                      </span>
                      <pre className="overflow-x-auto rounded-lg bg-[#18181B] px-3 py-2.5 font-mono text-xs text-amber-200">
                        {commonMistake}
                      </pre>
                    </div>
                  )}
                  {whyItHappens && (
                    <p className="rounded-lg bg-amber-100/70 px-3 py-2 text-xs leading-relaxed text-[#78350F]">
                      <strong>Niyə xəta baş verir?</strong> <RichInlineText text={whyItHappens} />
                    </p>
                  )}
                  {correctedCode && (
                    <div className="space-y-1">
                      <span className="text-xs font-bold tracking-wide text-emerald-800 uppercase">
                        Düzgün həll:
                      </span>
                      <pre className="overflow-x-auto rounded-lg bg-[#18181B] px-3 py-2.5 font-mono text-xs text-emerald-300">
                        {correctedCode}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            );
          }

          case 'exercise': {
            if (!block.exercise) return null;
            return (
              <ExerciseBlock
                key={block.id}
                exercise={block.exercise}
                courseTitle={courseTitle}
                lessonTitle={lessonTitle}
                canSaveAttempt={canTrackStudentActions}
                previousAttempts={previousExerciseAttempts[block.exercise.id]}
                onRunPython={onRunPython}
                onAttemptSaved={(attempt) =>
                  onExerciseAttemptSaved?.(block.exercise!.id, attempt)
                }
              />
            );
          }

          case 'quiz': {
            if (!block.quiz) return null;
            return (
              <QuizBlock
                key={block.id}
                quiz={block.quiz}
                canSubmit={canTrackStudentActions}
                previousAttempts={previousQuizAttempts[block.quiz.id]}
                onAttemptRecorded={(res) => onQuizSubmitted?.(block.quiz!.id, res)}
              />
            );
          }

          case 'summary': {
            const takeaways = asStringArray(c.key_takeaways);
            const criteria = asStringArray(c.completion_criteria);
            const nextHint = asString(c.next_step_hint);
            return (
              <div
                key={block.id}
                className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5"
              >
                <h3 className="font-display text-base font-bold text-emerald-950">
                  {block.title || 'Bu dərsdən yadda saxlamalı olduqların'}
                </h3>
                {takeaways.length > 0 && (
                  <ul className="space-y-2">
                    {takeaways.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-emerald-950">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>
                          <RichInlineText text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {criteria.length > 0 && (
                  <div className="rounded-xl border border-emerald-200/90 bg-white/80 p-3.5 text-xs text-emerald-950">
                    <p className="mb-1.5 flex items-center gap-1.5 font-bold">
                      <ListChecks className="h-4 w-4 text-emerald-700" />
                      Dərsi tamamlama meyarları:
                    </p>
                    <ul className="list-disc space-y-1 pl-4">
                      {criteria.map((cr, idx) => (
                        <li key={idx}>
                          <RichInlineText text={cr} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {nextHint && (
                  <p className="border-t border-emerald-200/80 pt-3 text-xs font-medium text-emerald-800">
                    Növbəti dərs ilə əlaqə: <RichInlineText text={nextHint} />
                  </p>
                )}
              </div>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}
