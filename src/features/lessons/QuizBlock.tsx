import { useEffect, useRef, useState } from 'react';
import { Award, CheckCircle2, HelpCircle, Lock, MessageCircle, XCircle } from 'lucide-react';
import type { PublicQuiz, QuizAttemptResult, QuizAttemptSummary } from '@shared/types/domain';
import {
  Alert,
  Badge,
  Button,
  ButtonLink,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui';
import { useOptionalAuth } from '@/app/AuthContext';
import { usePlatformSettings } from '@/app/SettingsContext';
import { CodeBlock } from './CodeBlock';
import { RichInlineText } from './LessonContentRenderer';
import { apiRequest, ApiError } from '@/lib/apiClient';
import { formatDateAz } from '@/lib/formatters';
import {
  DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL,
  buildDirectWhatsAppUrl,
} from '@/lib/whatsapp';

interface QuizBlockProps {
  quiz: PublicQuiz;
  canSubmit: boolean;
  previousAttempts?: QuizAttemptSummary[];
  onAttemptRecorded?: (result: QuizAttemptResult) => void;
}

export function QuizBlock({
  quiz,
  canSubmit,
  previousAttempts = [],
  onAttemptRecorded,
}: QuizBlockProps) {
  const auth = useOptionalAuth();
  const viewer = auth?.user ?? null;
  const { settings } = usePlatformSettings();
  const [selections, setSelections] = useState<Record<string, string[]>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<QuizAttemptResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const prevQuizIdRef = useRef(quiz.id);

  useEffect(() => {
    if (prevQuizIdRef.current !== quiz.id) {
      prevQuizIdRef.current = quiz.id;
      setSelections({});
      setResult(null);
      setError(null);
    }
  }, [quiz.id]);

  const attemptsUsed = previousAttempts.length;
  const attemptsExhausted = quiz.max_attempts !== null && attemptsUsed >= quiz.max_attempts;

  const toggleOption = (questionId: string, optionId: string, multiple: boolean) => {
    if (result) setResult(null);
    if (error) setError(null);
    setSelections((prev) => {
      const current = prev[questionId] ?? [];
      if (!multiple) {
        return { ...prev, [questionId]: [optionId] };
      }
      return {
        ...prev,
        [questionId]: current.includes(optionId)
          ? current.filter((id) => id !== optionId)
          : [...current, optionId],
      };
    });
  };

  const handleSubmit = async () => {
    if (quiz.questions.length === 0 || attemptsExhausted) return;
    setSubmitting(true);
    setError(null);
    try {
      const answers = quiz.questions.map((q) => ({
        question_id: q.id,
        selected_option_ids: selections[q.id] ?? [],
      }));
      const res = await apiRequest<QuizAttemptResult>(`/api/student/quizzes/${quiz.id}/submit`, {
        method: 'POST',
        body: { answers },
      });
      setResult(res);
      onAttemptRecorded?.(res);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Quiz göndərilərkən xəta baş verdi.');
    } finally {
      setSubmitting(false);
    }
  };

  const allAnswered =
    quiz.questions.length > 0 &&
    quiz.questions.every((q) => (selections[q.id]?.length ?? 0) > 0);

  const courseAccessWhatsAppUrl = buildDirectWhatsAppUrl({
    phone: settings.whatsapp_phone ?? DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL,
    template:
      'Salam! Hesabım təsdiqlənib ({{full_name}}, {{email}}). Kurs təyinatımın aktivləşdirilməsini xahiş edirəm.',
    fullName: viewer?.profile.full_name,
    email: viewer?.profile.email,
  });

  return (
    <Card className="border-[#4338CA]/25">
      <CardHeader className="rounded-t-2xl bg-[#EEF2FF]/45">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <HelpCircle className="h-5 w-5 text-[#4338CA]" />
            {quiz.title}
          </CardTitle>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">Keçid balı: {quiz.passing_score_percent}%</Badge>
            {quiz.max_attempts !== null && (
              <Badge variant={attemptsExhausted ? 'danger' : 'neutral'}>
                Cəhd: {attemptsUsed}/{quiz.max_attempts}
              </Badge>
            )}
          </div>
        </div>
        {quiz.description && <CardDescription>{quiz.description}</CardDescription>}
      </CardHeader>

      <CardContent className="space-y-5 pt-5">
        {!canSubmit && (
          <Alert variant="info">
            {viewer?.isActiveStudent
              ? 'Bu quiz-in suallarını önizləyə bilərsiniz; cavabların serverdə yoxlanılması və irəliləyişin saxlanılması üçün bu kurs hesabınıza təyin edilməlidir.'
              : viewer?.isAdmin
                ? 'Administrator önizləmə rejimi: suallar görünür, tələbə qiymətləndirməsi yalnız təyinli tələbələr üçün aktivdir.'
                : 'Bu quiz-in suallarını önizləyə bilərsiniz; qiymətləndirmə yalnız kursa təyin olunmuş tələbələr üçün serverdə aparılır.'}
          </Alert>
        )}

        {error && <Alert variant="error">{error}</Alert>}

        {quiz.questions.length === 0 ? (
          <Alert variant="info">Bu quiz üçün hələ sual əlavə edilməyib.</Alert>
        ) : (
          quiz.questions.map((question, qIndex) => {
            const isMultiple = question.question_type === 'multiple_choice';
            const selected = selections[question.id] ?? [];
            const qFeedback = result?.feedback.find((f) => f.question_id === question.id);

            return (
              <fieldset
                key={question.id}
                className="space-y-3 rounded-xl border border-zinc-200/80 bg-[#FAFAF9] p-4"
              >
                <legend className="sr-only">
                  Sual {qIndex + 1}: {question.prompt}
                </legend>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-[#18181B]" aria-hidden="true">
                    {qIndex + 1}. <RichInlineText text={question.prompt} />
                  </p>
                  <span className="shrink-0 text-xs text-zinc-500">{question.points} bal</span>
                </div>

                {question.code_snippet && (
                  <CodeBlock
                    code={question.code_snippet}
                    language={question.code_language || 'python'}
                  />
                )}

                <div className="space-y-2">
                  {question.options.map((opt) => {
                    const isChecked = selected.includes(opt.id);
                    return (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border bg-white px-3.5 py-2.5 text-sm transition-colors ${
                          isChecked
                            ? 'border-[#4338CA] bg-[#EEF2FF]/50 font-medium text-[#18181B]'
                            : 'border-zinc-200 text-zinc-700 hover:border-zinc-300'
                        }`}
                      >
                        <input
                          type={isMultiple ? 'checkbox' : 'radio'}
                          name={`quiz-${quiz.id}-q-${question.id}`}
                          checked={isChecked}
                          disabled={attemptsExhausted}
                          onChange={() => toggleOption(question.id, opt.id, isMultiple)}
                          className="h-4 w-4 accent-[#4338CA]"
                        />
                        <span className="whitespace-pre-line">
                          <RichInlineText text={opt.option_text} />
                        </span>
                      </label>
                    );
                  })}
                </div>

                {qFeedback && (
                  <div
                    className={`flex items-start gap-2 rounded-xl p-3 text-xs ${
                      qFeedback.is_correct
                        ? 'bg-emerald-50 text-emerald-900'
                        : 'bg-red-50 text-red-900'
                    }`}
                  >
                    {qFeedback.is_correct ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    )}
                    <div>
                      <p className="font-semibold">
                        {qFeedback.is_correct ? 'Düzgün cavab!' : 'Yanlış cavab'}
                      </p>
                      {qFeedback.explanation && (
                        <p className="mt-0.5 leading-relaxed">
                          <RichInlineText text={qFeedback.explanation} />
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </fieldset>
            );
          })
        )}

        {result && (
          <Alert
            variant={result.is_passed ? 'success' : 'warning'}
            title={
              result.is_passed
                ? `Təbriklər! Quiz-dən keçdiniz (${result.score_percent}%)`
                : attemptsExhausted
                  ? `Nəticə: ${result.score_percent}%`
                  : `Nəticə: ${result.score_percent}% — Yenidən cəhd edə bilərsiniz`
            }
          >
            Cəhd #{result.attempt_number}: {result.earned_points} / {result.total_points} bal.
          </Alert>
        )}

        {canSubmit ? (
          attemptsExhausted ? (
            <Alert variant="warning">
              Bu quiz üçün icazə verilən maksimum cəhd sayına ({quiz.max_attempts}) çatmısınız.
            </Alert>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button
                variant="primary"
                disabled={!allAnswered}
                isLoading={submitting}
                onClick={handleSubmit}
              >
                <Award className="h-4 w-4" />
                Cavabları yoxla
              </Button>
              {!allAnswered && quiz.questions.length > 0 && (
                <span className="text-xs text-zinc-500">
                  Göndərmək üçün bütün suallara cavab seçin.
                </span>
              )}
            </div>
          )
        ) : viewer?.isActiveStudent ? (
          <div
            data-testid="quiz-enrollment-required-banner"
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-[#EEF2FF]/70 p-4 text-sm text-[#1E1B4B]"
          >
            <div className="flex items-start gap-2.5">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#4338CA]" />
              <p className="text-xs leading-relaxed">
                Hesabınız təsdiqlənib, lakin bu kurs hələ hesabınıza təyin edilməyib. Quiz
                cavablarını serverdə yoxlamaq və irəliləyişinizi yadda saxlamaq üçün administrator
                tərəfindən kurs təyinatı edilməlidir.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ButtonLink to="/dashboard" variant="outline" size="sm">
                Tələbə Paneli
              </ButtonLink>
              <a
                href={courseAccessWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Kurs təyinatı üçün yaz
              </a>
            </div>
          </div>
        ) : viewer?.isAdmin ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-700">
            <span>Administrator önizləməsi aktivdir.</span>
            <ButtonLink to="/admin/enrollments" variant="outline" size="sm">
              Kurs təyinatları
            </ButtonLink>
          </div>
        ) : viewer ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
            <div className="flex items-start gap-2.5">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
              <p className="text-xs leading-relaxed">
                Quiz qiymətləndirməsi və irəliləyişin saxlanılması qeydiyyat müraciətiniz
                administrator tərəfindən təsdiqləndikdən və kurs təyin edildikdən sonra açılır.
              </p>
            </div>
            <ButtonLink to="/application-status" variant="accent" size="sm">
              Müraciət statusuna bax
            </ButtonLink>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
            <div className="flex items-start gap-2.5">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
              <p className="text-xs leading-relaxed">
                Quiz cavabları təhlükəsizlik məqsədilə yalnız serverdə qiymətləndirilir. Balınızı
                yoxlamaq və irəliləyişinizi yadda saxlamaq üçün hesabınıza daxil olun və ya
                qeydiyyat müraciəti edin.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ButtonLink to="/login" variant="outline" size="sm">
                Daxil ol
              </ButtonLink>
              {settings.registration_enabled && (
                <ButtonLink to="/register" variant="accent" size="sm">
                  Qeydiyyat müraciəti
                </ButtonLink>
              )}
            </div>
          </div>
        )}

        {previousAttempts.length > 0 && (
          <div className="border-t border-zinc-100 pt-3">
            <p className="mb-2 text-xs font-semibold text-zinc-500 uppercase">Əvvəlki cəhdləriniz</p>
            <div className="flex flex-wrap gap-2">
              {previousAttempts.slice(0, 5).map((att) => (
                <Badge key={att.id} variant={att.is_passed ? 'success' : 'neutral'}>
                  #{att.attempt_number}: {att.score_percent}% ({formatDateAz(att.submitted_at)})
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
