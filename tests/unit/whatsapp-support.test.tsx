import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  buildTeacherSupportMessage,
  buildTeacherSupportWhatsAppUrl,
  normalizeWhatsAppPhone,
  TEACHER_SUPPORT_WHATSAPP_BASE_URL,
  TEACHER_SUPPORT_WHATSAPP_DISPLAY,
} from '@/lib/whatsapp';
import {
  useRegisterWhatsAppSupportContext,
  WhatsAppSupportProvider,
} from '@/app/WhatsAppSupportContext';
import { FloatingWhatsAppButton } from '@/components/support/FloatingWhatsAppButton';
import {
  LessonTeacherSupportCard,
  WhatsAppSupportButton,
} from '@/components/support/WhatsAppSupportButton';
import { ExerciseBlock } from '@/features/lessons/ExerciseBlock';
import type { PublicExercise } from '@shared/types/domain';

function LessonContextFixture({
  courseTitle,
  lessonTitle,
}: {
  courseTitle: string;
  lessonTitle: string;
}) {
  useRegisterWhatsAppSupportContext(courseTitle, lessonTitle);
  return null;
}

describe('Permanent WhatsApp Teacher-Support System', () => {
  it('normalizes local Azerbaijani 0702045610 and international +994702045610 into 994702045610', () => {
    expect(normalizeWhatsAppPhone('0702045610')).toBe('994702045610');
    expect(normalizeWhatsAppPhone('+994702045610')).toBe('994702045610');
    expect(normalizeWhatsAppPhone('+994 70 204 56 10')).toBe('994702045610');
    expect(normalizeWhatsAppPhone(null)).toBe('994702045610');
    expect(TEACHER_SUPPORT_WHATSAPP_DISPLAY).toBe('+994702045610');
    expect(TEACHER_SUPPORT_WHATSAPP_BASE_URL).toBe('https://wa.me/994702045610');
  });

  it('builds teacher-friendly pre-filled WhatsApp messages with course, lesson, exercise, and question placeholder', () => {
    const withExercise = buildTeacherSupportWhatsAppUrl({
      courseTitle: 'Python Proqramlaşdırma',
      lessonTitle: '1.2 İlk Python proqramın',
      exerciseTitle: 'Ekrana salam yazdır',
    });
    expect(withExercise.url.startsWith('https://wa.me/994702045610?text=')).toBe(true);
    expect(withExercise.message).toContain('Python Proqramlaşdırma');
    expect(withExercise.message).toContain('1.2 İlk Python proqramın');
    expect(withExercise.message).toContain('Ekrana salam yazdır');
    expect(withExercise.message).toContain('Sualım:');

    const withLesson = buildTeacherSupportMessage({
      courseTitle: 'Python Proqramlaşdırma',
      lessonTitle: '3.1 for dövrü',
    });
    expect(withLesson).toContain('Python Proqramlaşdırma');
    expect(withLesson).toContain('3.1 for dövrü');
    expect(withLesson).toContain('Sualım:');

    const general = buildTeacherSupportMessage();
    expect(general).toContain('Kodera Academy');
    expect(general).toContain('Sualım:');
  });

  it('renders FloatingWhatsAppButton with recognizable WhatsApp icon, safe external link, and active lesson context', () => {
    const { container } = render(
      <WhatsAppSupportProvider>
        <LessonContextFixture
          courseTitle="Python Proqramlaşdırma"
          lessonTitle="1.1 Proqramlaşdırma nədir?"
        />
        <FloatingWhatsAppButton />
      </WhatsAppSupportProvider>,
    );

    const link = screen.getByTestId('floating-whatsapp-support-btn');
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    const href = link.getAttribute('href') ?? '';
    expect(href.startsWith('https://wa.me/994702045610?text=')).toBe(true);
    const decoded = decodeURIComponent(href);
    expect(decoded).toContain('Python Proqramlaşdırma');
    expect(decoded).toContain('1.1 Proqramlaşdırma nədir?');
    expect(decoded).toContain('Sualım:');
    expect(link.querySelector('svg')).not.toBeNull();
    // Never nest interactive elements inside <a>
    expect(container.querySelectorAll('a button, button a')).toHaveLength(0);
  });

  it('renders contextual WhatsApp support buttons next to lessons and exercises', () => {
    const sampleExercise: PublicExercise = {
      id: 'ex-support-1',
      lesson_id: 'les-1',
      locale: 'az',
      title: 'İki ədədin cəmi',
      instructions: 'Ekrana 7 çıxarın.',
      programming_language: 'python',
      starter_code: 'print(3 + 4)',
      hints: ['print() istifadə edin'],
      execution_mode: 'pyodide_worker',
      time_limit_ms: 3000,
      max_output_chars: 5000,
      test_cases: [],
    };

    const { container } = render(
      <>
        <WhatsAppSupportButton
          courseTitle="Python Proqramlaşdırma"
          lessonTitle="2.1 Dəyişənlər"
          testId="inline-wa-btn"
        />
        <LessonTeacherSupportCard
          courseTitle="Python Proqramlaşdırma"
          lessonTitle="2.1 Dəyişənlər"
        />
        <ExerciseBlock
          exercise={sampleExercise}
          courseTitle="Python Proqramlaşdırma"
          lessonTitle="2.1 Dəyişənlər"
          canSaveAttempt={false}
        />
      </>,
    );

    const lessonCardLink = screen.getByTestId('lesson-whatsapp-support-link');
    expect(lessonCardLink.getAttribute('href')?.startsWith('https://wa.me/994702045610?text=')).toBe(
      true,
    );
    expect(decodeURIComponent(lessonCardLink.getAttribute('href') ?? '')).toContain('2.1 Dəyişənlər');

    const exerciseLink = screen.getByTestId('exercise-whatsapp-support-ex-support-1');
    const exHref = exerciseLink.getAttribute('href') ?? '';
    expect(exHref.startsWith('https://wa.me/994702045610?text=')).toBe(true);
    const decodedEx = decodeURIComponent(exHref);
    expect(decodedEx).toContain('Python Proqramlaşdırma');
    expect(decodedEx).toContain('2.1 Dəyişənlər');
    expect(decodedEx).toContain('İki ədədin cəmi');
    expect(decodedEx).toContain('Sualım:');

    expect(container.querySelectorAll('a button, button a')).toHaveLength(0);
  });
});
