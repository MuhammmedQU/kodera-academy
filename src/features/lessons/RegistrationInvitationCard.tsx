import { ArrowRight, CheckCircle2, LayoutDashboard, Lock, MessageCircle, Sparkles } from 'lucide-react';
import { ButtonLink, Card, CardContent } from '@/components/ui';
import { useOptionalAuth } from '@/app/AuthContext';
import { usePlatformSettings } from '@/app/SettingsContext';
import {
  DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL,
  buildDirectWhatsAppUrl,
} from '@/lib/whatsapp';

interface RegistrationInvitationCardProps {
  courseTitle?: string;
  restrictedModuleTitle?: string;
}

export function RegistrationInvitationCard({
  courseTitle,
  restrictedModuleTitle,
}: RegistrationInvitationCardProps) {
  const auth = useOptionalAuth();
  const viewer = auth?.user ?? null;
  const { settings } = usePlatformSettings();

  if (viewer?.isAdmin) {
    return null;
  }

  // Approved active student who does not yet have an active enrollment in this course
  if (viewer?.isActiveStudent) {
    const waUrl = buildDirectWhatsAppUrl({
      phone: settings.whatsapp_phone ?? DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL,
      template: `Salam! Hesabım təsdiqlənib ({{full_name}}, {{email}}). "${courseTitle || 'Python'}" kursunun hesabıma təyin edilməsini xahiş edirəm.`,
      fullName: viewer.profile.full_name,
      email: viewer.profile.email,
    });

    return (
      <Card className="overflow-hidden border-[#4338CA]/30 bg-gradient-to-br from-[#18181B] via-[#1E1B4B] to-[#312E81] text-white shadow-lg">
        <CardContent className="p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/20 px-3 py-1 text-xs font-semibold text-[#FCD34D]">
            <Lock className="h-3.5 w-3.5" />
            Kurs təyinatı tələb olunur
          </div>

          <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
            {restrictedModuleTitle
              ? `"${restrictedModuleTitle}" modulu yalnız kurs təyinatından sonra açılır`
              : 'Tam kurs proqramına keçmək üçün kurs təyinatı lazımdır'}
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-indigo-100">
            Hesabınız artıq təsdiqlənib və aktivdir.{' '}
            {courseTitle ? `"${courseTitle}"` : 'Bu'} kursunun bütün modullarına, quiz
            qiymətləndirməsinə və irəliləyiş izləməsinə giriş administrator tərəfindən kurs
            hesabınıza təyin edildikdən sonra aktivləşir.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ButtonLink to="/dashboard" variant="accent" size="lg">
              <LayoutDashboard className="h-4 w-4" />
              Tələbə Panelinə keç
            </ButtonLink>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4" />
              Kurs təyinatı üçün administratora yaz
            </a>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Logged-in PENDING or REJECTED applicant
  if (viewer) {
    return (
      <Card className="overflow-hidden border-[#4338CA]/30 bg-gradient-to-br from-[#18181B] via-[#1E1B4B] to-[#312E81] text-white shadow-lg">
        <CardContent className="p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/20 px-3 py-1 text-xs font-semibold text-[#FCD34D]">
            <Lock className="h-3.5 w-3.5" />
            Müraciətiniz nəzərdən keçirilir
          </div>

          <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Tam modullar administrator təsdiqindən sonra açılır
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-indigo-100">
            Qeydiyyat müraciətiniz sistemdədir. Müraciətiniz təsdiqləndikdən və kurs hesabınıza
            təyin edildikdən sonra bütün məhdud modullar və quiz yoxlamaları açılacaq.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ButtonLink to="/application-status" variant="accent" size="lg">
              Müraciət statusuna bax
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden border-[#4338CA]/30 bg-gradient-to-br from-[#18181B] via-[#1E1B4B] to-[#312E81] text-white shadow-lg">
      <CardContent className="p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/20 px-3 py-1 text-xs font-semibold text-[#FCD34D]">
          {restrictedModuleTitle ? (
            <>
              <Lock className="h-3.5 w-3.5" />
              Qeydiyyat tələb olunan modul
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              Pulsuz giriş modullarını tamamladınız!
            </>
          )}
        </div>

        <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
          {restrictedModuleTitle
            ? `"${restrictedModuleTitle}" modulunu açmaq üçün ${settings.academy_name} akademiyasına qoşulun`
            : 'Öyrənməyə tam proqramla davam etməyə hazırsınız?'}
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-indigo-100">
          {courseTitle
            ? `"${courseTitle}" kursunun ilk iki pulsuz modulu sizə tədris keyfiyyətimizi göstərmək üçün açıqdır.`
            : 'İlk iki pulsuz modul tədris üslubumuzu və sadə izah yanaşmamızı görməyiniz üçün açıqdır.'}{' '}
          Növbəti modullara keçmək üçün qeydiyyat müraciəti göndərin.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            'Bütün əlavə modullar, dövrlər, funksiyalar və praktiki mini-layihələr',
            'İnteraktiv məşqlər və server tərəfindən qiymətləndirilən bilik testləri (quiz)',
            'Şəxsi Tələbə Panelində tamamlanmış dərslər və irəliləyiş faizinin izlənilməsi',
            'Onlayn ödəniş tələb olunmur — müraciətiniz administrator tərəfindən yoxlanılır və təsdiqdən sonra kurs hesabınıza təyin olunur',
          ].map((point) => (
            <div
              key={point}
              className="flex items-start gap-2.5 rounded-xl bg-white/8 p-3.5 text-xs leading-relaxed text-indigo-50"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
              <span>{point}</span>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {settings.registration_enabled && (
            <ButtonLink to="/register" variant="accent" size="lg">
              Qeydiyyat müraciəti et
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          )}
          <ButtonLink to="/login" variant="outlineLight" size="lg">
            Artıq hesabım var — Daxil ol
          </ButtonLink>
        </div>
      </CardContent>
    </Card>
  );
}
