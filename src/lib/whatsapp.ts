export const DEFAULT_ADMIN_WHATSAPP_RAW = '0702045610';
export const DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL = '994702045610';
export const TEACHER_SUPPORT_WHATSAPP_DISPLAY = '+994702045610';
export const TEACHER_SUPPORT_WHATSAPP_BASE_URL = `https://wa.me/${DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL}`;
export const DEFAULT_WHATSAPP_BUTTON_LABEL = 'Contact Admin via WhatsApp';
export const DEFAULT_WHATSAPP_PREDEFINED_MESSAGE =
  'Hello, I would like to get information about my Kodera Academy registration application.';

export interface TeacherSupportContext {
  courseTitle?: string | null;
  lessonTitle?: string | null;
  exerciseTitle?: string | null;
}

export interface WhatsAppSettingsLike {
  academy_name?: string;
  whatsapp_button_enabled: boolean;
  whatsapp_phone: string | null;
  whatsapp_button_label?: string;
  whatsapp_message_template: string;
}

export interface WhatsAppContactResult {
  url: string;
  label: string;
  message: string;
}

/**
 * Converts a local Azerbaijani phone number (e.g. 0702045610) or formatted international
 * phone number (+994 70 204 56 10) into WhatsApp international digits (994702045610).
 */
export function normalizeWhatsAppPhone(phone?: string | null): string {
  const digits = (phone ?? DEFAULT_ADMIN_WHATSAPP_RAW).replace(/[^0-9]/g, '');
  if (/^0\d{9}$/.test(digits)) {
    return `994${digits.slice(1)}`;
  }
  if (digits.length < 8) {
    return DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL;
  }
  return digits;
}

/**
 * Always returns a direct https://wa.me/994702045610?text=... URL using the centralized
 * administrator WhatsApp number and predefined registration inquiry message.
 */
export function buildDirectWhatsAppUrl(params?: {
  phone?: string | null;
  template?: string | null;
  fullName?: string;
  email?: string;
  referenceCode?: string;
}): string {
  const cleanPhone = normalizeWhatsAppPhone(params?.phone);
  const safeName = (params?.fullName ?? '').trim().slice(0, 120);
  const safeEmail = (params?.email ?? '').trim().slice(0, 254);
  const safeRef = (params?.referenceCode ?? '').trim().slice(0, 32);

  const baseTemplate =
    params?.template && params.template.trim().length > 0
      ? params.template
      : DEFAULT_WHATSAPP_PREDEFINED_MESSAGE;

  let message = baseTemplate
    .replace(/\{\{\s*full_name\s*\}\}/g, safeName)
    .replace(/\{\{\s*email\s*\}\}/g, safeEmail)
    .replace(/\{\{\s*reference_code\s*\}\}/g, safeRef);

  if (
    baseTemplate === DEFAULT_WHATSAPP_PREDEFINED_MESSAGE &&
    safeRef &&
    !message.includes(safeRef)
  ) {
    message = `${message} (Reference: ${safeRef})`;
  }

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppContactUrl(
  settings: WhatsAppSettingsLike,
  vars: {
    fullName: string;
    email: string;
    referenceCode: string;
    academyName?: string;
  },
): WhatsAppContactResult | null {
  if (!settings.whatsapp_button_enabled || !settings.whatsapp_phone) {
    return null;
  }
  const cleanPhone = normalizeWhatsAppPhone(settings.whatsapp_phone);
  const template =
    settings.whatsapp_message_template?.trim() ||
    DEFAULT_WHATSAPP_PREDEFINED_MESSAGE;
  const message = template
    .replace(/\{\{\s*full_name\s*\}\}/g, vars.fullName.trim().slice(0, 120))
    .replace(/\{\{\s*email\s*\}\}/g, vars.email.trim().slice(0, 254))
    .replace(/\{\{\s*reference_code\s*\}\}/g, vars.referenceCode.trim().slice(0, 32))
    .replace(
      /\{\{\s*academy_name\s*\}\}/g,
      (vars.academyName || settings.academy_name || 'Kodera Academy').trim(),
    );

  return {
    url: `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`,
    label: settings.whatsapp_button_label?.trim() || DEFAULT_WHATSAPP_BUTTON_LABEL,
    message,
  };
}

function sanitizeContextFragment(value?: string | null, maxLen = 140): string {
  return (value ?? '').replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

/**
 * Builds a clear, teacher-convenient pre-filled WhatsApp message containing
 * the course name, lesson name, optional exercise name, and a question placeholder.
 */
export function buildTeacherSupportMessage(context?: TeacherSupportContext): string {
  const courseTitle = sanitizeContextFragment(context?.courseTitle, 140);
  const lessonTitle = sanitizeContextFragment(context?.lessonTitle, 160);
  const exerciseTitle = sanitizeContextFragment(context?.exerciseTitle, 160);

  if (courseTitle && lessonTitle && exerciseTitle) {
    return (
      `Salam! Kodera Academy-də "${courseTitle}" kursunun "${lessonTitle}" dərsindəki "${exerciseTitle}" məşqi üzrə köməyə ehtiyacım var.\n` +
      'Sualım: '
    );
  }

  if (courseTitle && lessonTitle) {
    return (
      `Salam! Kodera Academy-də "${courseTitle}" kursunun "${lessonTitle}" dərsini öyrənirəm. Bu mövzunu başa düşməkdə köməyə ehtiyacım var.\n` +
      'Sualım: '
    );
  }

  if (lessonTitle && exerciseTitle) {
    return (
      `Salam! Kodera Academy-də "${lessonTitle}" dərsindəki "${exerciseTitle}" məşqi üzrə köməyə ehtiyacım var.\n` +
      'Sualım: '
    );
  }

  if (exerciseTitle) {
    return (
      `Salam! Kodera Academy-də "${exerciseTitle}" praktik məşqi üzrə köməyə ehtiyacım var.\n` +
      'Sualım: '
    );
  }

  if (lessonTitle) {
    return (
      `Salam! Kodera Academy-də "${lessonTitle}" dərsini öyrənirəm. Bu mövzunu başa düşməkdə köməyə ehtiyacım var.\n` +
      'Sualım: '
    );
  }

  if (courseTitle) {
    return (
      `Salam! Kodera Academy-də "${courseTitle}" kursu üzrə müəllimdən köməyə ehtiyacım var.\n` +
      'Sualım: '
    );
  }

  return 'Salam! Kodera Academy platformasında öyrənmə ilə bağlı müəllimdən köməyə ehtiyacım var.\nSualım: ';
}

/**
 * Permanent direct WhatsApp teacher-support link (wa.me/994702045610) —
 * requires zero paid APIs, zero tokens, and zero WhatsApp Business API setup.
 */
export function buildTeacherSupportWhatsAppUrl(
  context?: TeacherSupportContext,
  phone?: string | null,
): { url: string; message: string; phone: string } {
  const cleanPhone = normalizeWhatsAppPhone(phone ?? DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL);
  const message = buildTeacherSupportMessage(context);
  return {
    url: `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`,
    message,
    phone: cleanPhone,
  };
}
