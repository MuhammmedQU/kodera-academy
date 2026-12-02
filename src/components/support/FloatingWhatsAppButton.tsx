import { useOptionalAuth } from '@/app/AuthContext';
import { usePlatformSettings } from '@/app/SettingsContext';
import { useWhatsAppSupportContext } from '@/app/WhatsAppSupportContext';
import {
  shouldShowFloatingWhatsAppSupport,
  useOptionalPathname,
} from '@/lib/portalVisibility';
import {
  buildTeacherSupportWhatsAppUrl,
  TEACHER_SUPPORT_WHATSAPP_DISPLAY,
} from '@/lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Permanent floating WhatsApp teacher-support button available on desktop and mobile.
 * Uses a direct https://wa.me/994702045610 link (no paid API, no fake AI chat, no auto-reply claims)
 * and automatically includes active course/lesson context whenever the user is viewing a lesson.
 *
 * Visibility is centrally governed by `shouldShowFloatingWhatsAppSupport`:
 * - NEVER rendered on any /admin or /admin/* route (including /admin/login & /admin/forgot-password).
 * - NEVER rendered for authenticated administrators/teachers on any route.
 */
export function FloatingWhatsAppButton() {
  const pathname = useOptionalPathname();
  const auth = useOptionalAuth();
  const { settings } = usePlatformSettings();
  const supportContext = useWhatsAppSupportContext();

  if (!shouldShowFloatingWhatsAppSupport(pathname, auth?.user)) {
    return null;
  }

  const { url } = buildTeacherSupportWhatsAppUrl(supportContext, settings.whatsapp_phone);

  const ariaLabel = supportContext.lessonTitle
    ? `WhatsApp ilə müəllim dəstəyi — ${supportContext.lessonTitle} (${TEACHER_SUPPORT_WHATSAPP_DISPLAY})`
    : `WhatsApp ilə müəllim dəstəyi (${TEACHER_SUPPORT_WHATSAPP_DISPLAY})`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="floating-whatsapp-support-btn"
      aria-label={ariaLabel}
      title={`Müəllim dəstəyi — WhatsApp (${TEACHER_SUPPORT_WHATSAPP_DISPLAY})`}
      className="fixed right-4 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#16A34A] text-white shadow-lg ring-2 ring-white/90 transition-colors hover:bg-[#15803D] focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 focus-visible:outline-none sm:right-6 sm:bottom-6 sm:h-12 sm:w-auto sm:px-4"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden text-sm font-semibold whitespace-nowrap sm:inline">
        Müəllim dəstəyi
      </span>
    </a>
  );
}
