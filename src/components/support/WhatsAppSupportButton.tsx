import { ExternalLink } from 'lucide-react';
import { useOptionalAuth } from '@/app/AuthContext';
import { usePlatformSettings } from '@/app/SettingsContext';
import { cn } from '@/lib/cn';
import {
  shouldShowContextualTeacherSupport,
  useOptionalPathname,
} from '@/lib/portalVisibility';
import {
  buildTeacherSupportWhatsAppUrl,
  TEACHER_SUPPORT_WHATSAPP_DISPLAY,
  type TeacherSupportContext,
} from '@/lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WhatsAppSupportButtonProps {
  courseTitle?: string | null;
  lessonTitle?: string | null;
  exerciseTitle?: string | null;
  label?: string;
  size?: 'sm' | 'md';
  variant?: 'solid' | 'outline' | 'subtle';
  className?: string;
  testId?: string;
}

/**
 * Direct contextual WhatsApp teacher-support link (opens wa.me with pre-filled course/lesson/exercise context).
 * Rendered as a single accessible <a> element (no nested interactive tags).
 */
export function WhatsAppSupportButton({
  courseTitle,
  lessonTitle,
  exerciseTitle,
  label = 'Müəllimdən WhatsApp-da soruş',
  size = 'sm',
  variant = 'outline',
  className,
  testId,
}: WhatsAppSupportButtonProps) {
  const pathname = useOptionalPathname();
  const auth = useOptionalAuth();
  const { settings } = usePlatformSettings();

  if (!shouldShowContextualTeacherSupport(pathname, auth?.user)) {
    return null;
  }

  const context: TeacherSupportContext = { courseTitle, lessonTitle, exerciseTitle };
  const { url } = buildTeacherSupportWhatsAppUrl(context, settings.whatsapp_phone);

  const variantClasses: Record<'solid' | 'outline' | 'subtle', string> = {
    solid:
      'bg-[#16A34A] text-white shadow-xs hover:bg-[#15803D] focus-visible:ring-[#16A34A]/50',
    outline:
      'border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50 focus-visible:ring-[#16A34A]/40',
    subtle:
      'border border-emerald-200/80 bg-emerald-50/80 text-emerald-900 hover:bg-emerald-100/80 focus-visible:ring-[#16A34A]/40',
  };

  const sizeClasses: Record<'sm' | 'md', string> = {
    sm: 'min-h-9 px-3 py-1.5 text-xs',
    md: 'min-h-10 px-4 py-2 text-sm',
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={testId}
      aria-label={`${label} (${TEACHER_SUPPORT_WHATSAPP_DISPLAY})`}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    >
      <WhatsAppIcon className={size === 'sm' ? 'h-4 w-4 shrink-0' : 'h-4.5 w-4.5 shrink-0'} />
      <span>{label}</span>
      <ExternalLink className="h-3 w-3 shrink-0 opacity-75" aria-hidden="true" />
    </a>
  );
}

interface LessonTeacherSupportCardProps {
  courseTitle: string;
  lessonTitle: string;
  className?: string;
}

/**
 * Dedicated teacher-support strip placed on lesson pages so students can contact
 * their teacher via WhatsApp with pre-filled course and lesson details.
 */
export function LessonTeacherSupportCard({
  courseTitle,
  lessonTitle,
  className,
}: LessonTeacherSupportCardProps) {
  const pathname = useOptionalPathname();
  const auth = useOptionalAuth();

  if (!shouldShowContextualTeacherSupport(pathname, auth?.user)) {
    return null;
  }

  return (
    <div
      data-testid="lesson-whatsapp-support-card"
      className={cn(
        'flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200/90 bg-emerald-50/65 p-5 sm:flex-row sm:items-center',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#16A34A] text-white shadow-xs">
          <WhatsAppIcon className="h-5 w-5" />
        </div>
        <div className="space-y-0.5">
          <p className="font-display text-sm font-bold text-emerald-950">
            Bu dərsdə sualınız yarandı?
          </p>
          <p className="text-xs leading-relaxed text-emerald-900/85">
            Müəllimə birbaşa WhatsApp ({TEACHER_SUPPORT_WHATSAPP_DISPLAY}) üzərindən yaza
            bilərsiniz. Kurs və dərs adı mesaja avtomatik əlavə olunur.
          </p>
        </div>
      </div>

      <WhatsAppSupportButton
        courseTitle={courseTitle}
        lessonTitle={lessonTitle}
        label="Müəllimə yaz"
        variant="solid"
        size="md"
        className="shrink-0"
        testId="lesson-whatsapp-support-link"
      />
    </div>
  );
}
