import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Archive,
  Ban,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  History,
  LayoutDashboard,
  MessageCircle,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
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
  Input,
  Spinner,
  Textarea,
} from '@/components/ui';
import { useAuth } from '@/app/AuthContext';
import { usePlatformSettings } from '@/app/SettingsContext';
import { formatApplicationStatusAz, formatDateAz } from '@/lib/formatters';
import {
  DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL,
  DEFAULT_WHATSAPP_BUTTON_LABEL,
  DEFAULT_WHATSAPP_PREDEFINED_MESSAGE,
  buildDirectWhatsAppUrl,
  buildWhatsAppContactUrl,
} from '@/lib/whatsapp';

export function ApplicationStatusPage() {
  const { user, isLoading, refreshUser, reapply, logout } = useAuth();
  const { settings } = usePlatformSettings();
  const [copied, setCopied] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [isReapplying, setIsReapplying] = useState(false);
  const [showReapplyForm, setShowReapplyForm] = useState(false);
  const [reapplyPhone, setReapplyPhone] = useState('');
  const [reapplyGoals, setReapplyGoals] = useState('');
  const [reapplyError, setReapplyError] = useState<string | null>(null);
  const [reapplySuccessCode, setReapplySuccessCode] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const syncedOnMountRef = useRef(false);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Always sync fresh application & account status from server on mount
  useEffect(() => {
    if (isLoading || !user || syncedOnMountRef.current) return;
    syncedOnMountRef.current = true;
    void refreshUser(true);
  }, [isLoading, user, refreshUser]);

  useEffect(() => {
    if (user?.profile) {
      setReapplyPhone(user.profile.phone ?? '');
      setReapplyGoals(user.profile.learning_goals ?? '');
    }
  }, [user?.profile]);

  if (isLoading) {
    return <Spinner fullPage label="Müraciət statusu yüklənir..." />;
  }

  // SECURITY: Never allow unauthenticated email/reference-code lookup of other users' applications
  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <Card>
          <CardHeader>
            <CardTitle as="h1">Müraciət statusunu görmək üçün daxil olun</CardTitle>
            <CardDescription>
              Şəxsi məlumatlarınızın məxfiliyini qorumaq üçün müraciət statusu yalnız hesabınıza
              daxil olduqdan sonra göstərilir.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/login" variant="primary" className="flex-1">
              Hesaba daxil ol
            </ButtonLink>
            {settings.registration_enabled && (
              <ButtonLink to="/register" variant="outline" className="flex-1">
                Yeni müraciət et
              </ButtonLink>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  const { profile, application, application_history: appHistory } = user;
  const accountStatus = profile.account_status;
  const appStatus = application?.status ?? null;
  const isApprovedStudent =
    !user.isAdmin &&
    user.isActiveStudent &&
    accountStatus === 'active' &&
    appStatus === 'approved';
  const isRejectedStudent =
    !user.isAdmin &&
    (appStatus === 'rejected' || accountStatus === 'rejected') &&
    accountStatus !== 'suspended' &&
    accountStatus !== 'archived';
  const isPendingStudent =
    !user.isAdmin &&
    !isApprovedStudent &&
    !isRejectedStudent &&
    accountStatus !== 'suspended' &&
    accountStatus !== 'archived';

  const configuredWhatsapp =
    application && settings.whatsapp_button_enabled
      ? buildWhatsAppContactUrl(settings, {
          fullName: profile.full_name,
          email: profile.email,
          referenceCode: application.reference_code,
          academyName: settings.academy_name,
        })
      : null;

  const directWhatsappUrl = buildDirectWhatsAppUrl({
    phone: settings.whatsapp_phone ?? DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL,
    template: DEFAULT_WHATSAPP_PREDEFINED_MESSAGE,
    fullName: profile.full_name,
    email: profile.email,
    referenceCode: application?.reference_code,
  });

  const handleCopyCode = async () => {
    if (!application) return;
    try {
      await navigator.clipboard.writeText(application.reference_code);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshUser(true);
    setRefreshing(false);
  };

  const handleReapplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReapplyError(null);
    setIsReapplying(true);
    try {
      const res = await reapply({
        phone: reapplyPhone.trim() || undefined,
        learning_goals: reapplyGoals.trim() || undefined,
      });
      setReapplySuccessCode(res.referenceCode);
      setShowReapplyForm(false);
    } catch (err) {
      setReapplyError(
        err instanceof Error
          ? err.message
          : 'Yenidən müraciət göndərilərkən xəta baş verdi.',
      );
    } finally {
      setIsReapplying(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#18181B]">
            Müraciət Statusu
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Salam, <strong>{profile.full_name}</strong> ({profile.email})
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            isLoading={refreshing}
            data-testid="refresh-application-status-btn"
          >
            <RefreshCw className="h-4 w-4" />
            Statusu yenilə
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => void logout()}
            data-testid="status-page-logout-btn"
          >
            Hesabdan çıx
          </Button>
        </div>
      </div>

      {reapplySuccessCode && (
        <Alert
          variant="success"
          title="Yeni qeydiyyat müraciətiniz göndərildi!"
          className="mb-6"
        >
          Your registration application has been submitted successfully! Yeni referans nömrəniz:{' '}
          <strong className="font-mono">{reapplySuccessCode}</strong>. Müraciətiniz hazırda{' '}
          <strong>PENDING</strong> statusundadır və administrator tərəfindən nəzərdən keçiriləcək.
        </Alert>
      )}

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle as="h2">Cari vəziyyət</CardTitle>
            {user.isAdmin ? (
              <Badge variant="brand">
                <ShieldCheck className="h-3.5 w-3.5" />
                Administrator hesabı
              </Badge>
            ) : accountStatus === 'suspended' ? (
              <Badge variant="danger">
                <Ban className="h-3.5 w-3.5" />
                Hesab dondurulub
              </Badge>
            ) : accountStatus === 'archived' ? (
              <Badge variant="neutral">
                <Archive className="h-3.5 w-3.5" />
                Hesab arxivlənib
              </Badge>
            ) : isApprovedStudent ? (
              <Badge variant="success" data-testid="application-status-badge">
                <CheckCircle2 className="h-3.5 w-3.5" />
                APPROVED — {formatApplicationStatusAz('approved')}
              </Badge>
            ) : isRejectedStudent ? (
              <Badge variant="danger" data-testid="application-status-badge">
                <XCircle className="h-3.5 w-3.5" />
                REJECTED — {formatApplicationStatusAz('rejected')}
              </Badge>
            ) : (
              <Badge variant="amber" data-testid="application-status-badge">
                <Clock className="h-3.5 w-3.5" />
                PENDING — {formatApplicationStatusAz('pending')}
              </Badge>
            )}
          </div>
          {application && (
            <CardDescription>
              Göndərilmə tarixi: {formatDateAz(application.submitted_at)}
              {application.reviewed_at && (
                <> • Yoxlanılma tarixi: {formatDateAz(application.reviewed_at)}</>
              )}
            </CardDescription>
          )}
        </CardHeader>

        <CardContent className="space-y-6">
          {application && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-[#FAFAF9] p-4">
              <div>
                <p className="text-xs font-medium text-zinc-500 uppercase">
                  Müraciət Referans Nömrəsi
                </p>
                <p
                  data-testid="application-reference-code"
                  className="mt-0.5 font-mono text-lg font-bold text-[#18181B]"
                >
                  {application.reference_code}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={handleCopyCode}>
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? 'Kopyalandı' : 'Kopyala'}
              </Button>
            </div>
          )}

          {/* ADMIN */}
          {user.isAdmin && (
            <div className="space-y-4">
              <Alert variant="info" title="Administrator hesabı ilə daxil olmusunuz">
                Administrator hesabları üçün qeydiyyat müraciəti tələb olunmur. Tələbə
                müraciətlərini idarə etmək üçün Admin Panelinə keçə bilərsiniz.
              </Alert>
              <ButtonLink to="/admin" variant="secondary" size="lg" className="w-full">
                <ShieldCheck className="h-4 w-4" />
                Admin Panelinə keç
              </ButtonLink>
            </div>
          )}

          {/* SUSPENDED */}
          {!user.isAdmin && accountStatus === 'suspended' && (
            <Alert variant="error" title="Hesabınız müvəqqəti dondurulub">
              Hesabınıza giriş administrator tərəfindən dayandırılıb. Əlavə məlumat üçün rəsmi əlaqə
              kanalı ({settings.contact_email || 'akademiya rəhbərliyi'}) ilə əlaqə saxlayın.
            </Alert>
          )}

          {/* ARCHIVED */}
          {!user.isAdmin && accountStatus === 'archived' && (
            <Alert variant="warning" title="Hesabınız arxivlənib">
              Bu hesab arxiv statusundadır. Hesabın yenidən aktivləşdirilməsi üçün rəsmi əlaqə
              kanalı ({settings.contact_email || 'akademiya rəhbərliyi'}) ilə əlaqə saxlayın.
            </Alert>
          )}

          {/* PENDING */}
          {isPendingStudent && (
            <div className="space-y-4" data-testid="pending-approval-section">
              <Alert variant="warning" title="Müraciətiniz administrator təsdiqini gözləyir (PENDING)">
                <p>
                  Your registration application has been submitted successfully! Your application
                  will be reviewed by the administrator. You will be able to access Kodera Academy
                  after your account has been approved.
                </p>
                <p className="mt-2">
                  Hesabınız yaradıldı, lakin tələbə panelinə (Dashboard, İrəliləyiş, Profil) və
                  tam kurs materiallarına giriş yalnız administrator təsdiqindən (
                  <strong>APPROVED</strong>) sonra açılır.
                </p>
              </Alert>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                <h3 className="font-display text-base font-bold text-emerald-950">
                  Administratorla WhatsApp vasitəsilə əlaqə
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-emerald-900">
                  You can contact the administrator via WhatsApp if you need assistance. Müraciətinizin
                  nəzərdən keçirilməsi və ya suallarınız üçün aşağıdakı düymə ilə birbaşa WhatsApp
                  üzərindən (070 204 56 10) əlaqə saxlaya bilərsiniz.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={configuredWhatsapp?.url ?? directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="whatsapp-contact-link"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    {DEFAULT_WHATSAPP_BUTTON_LABEL}
                    {configuredWhatsapp?.label &&
                    configuredWhatsapp.label !== DEFAULT_WHATSAPP_BUTTON_LABEL
                      ? ` (${configuredWhatsapp.label})`
                      : ''}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
                <p className="mt-3 text-xs text-emerald-800">
                  Qeyd: WhatsApp mesajını açmaq müraciəti avtomatik təsdiqləmir; təsdiq və kurs
                  təyinatı administrator tərəfindən ayrıca icra olunur.
                </p>
              </div>
            </div>
          )}

          {/* APPROVED */}
          {isApprovedStudent && (
            <div className="space-y-4" data-testid="approved-application-section">
              <Alert variant="success" title="Təbrik edirik! Müraciətiniz təsdiqləndi (APPROVED)">
                <p>
                  Hesabınız administrator tərəfindən təsdiqlənib və aktivdir. Tələbə Panelinə daxil
                  olaraq sizə təyin edilmiş kursları, dərsləri və irəliləyişinizi görə bilərsiniz.
                </p>
                {application?.reviewed_at && (
                  <p className="mt-1.5 text-xs font-medium">
                    Təsdiqlənmə tarixi: {formatDateAz(application.reviewed_at)}
                  </p>
                )}
              </Alert>
              <ButtonLink to="/dashboard" variant="primary" size="lg" className="w-full">
                <LayoutDashboard className="h-4 w-4" />
                Tələbə Panelinə keç
              </ButtonLink>
            </div>
          )}

          {/* REJECTED */}
          {isRejectedStudent && (
            <div className="space-y-4" data-testid="rejected-application-section">
              <Alert variant="error" title="Müraciətiniz təsdiqlənmədi (REJECTED)">
                <p>Təəssüf ki, hazırkı qeydiyyat müraciətiniz administrator tərəfindən rədd edilib.</p>
                {application?.rejection_reason && (
                  <p className="mt-2 font-medium" data-testid="rejection-reason-text">
                    Səbəb: {application.rejection_reason}
                  </p>
                )}
                {application?.reviewed_at && (
                  <p className="mt-1.5 text-xs">
                    Qərar tarixi: {formatDateAz(application.reviewed_at)}
                  </p>
                )}
              </Alert>

              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                <h3 className="font-display text-base font-bold text-[#18181B]">
                  Yardım və ya Yenidən Müraciət (Reapply)
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                  Rədd edilmə səbəbi ilə bağlı sualınız varsa WhatsApp vasitəsilə administratorla
                  əlaqə saxlaya və ya məlumatlarınızı yeniləyərək yenidən müraciət göndərə
                  bilərsiniz.
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="whatsapp-contact-link"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    {DEFAULT_WHATSAPP_BUTTON_LABEL}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>

                  {!showReapplyForm && (
                    <Button
                      type="button"
                      variant="primary"
                      onClick={() => setShowReapplyForm(true)}
                      data-testid="open-reapply-form-btn"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Yenidən müraciət et (Reapply)
                    </Button>
                  )}
                </div>

                {showReapplyForm && (
                  <form
                    onSubmit={handleReapplySubmit}
                    className="mt-5 space-y-4 border-t border-zinc-200 pt-4"
                    data-testid="reapply-form"
                  >
                    {reapplyError && <Alert variant="error">{reapplyError}</Alert>}
                    <Input
                      label="Telefon nömrəsi"
                      type="tel"
                      value={reapplyPhone}
                      onChange={(e) => setReapplyPhone(e.target.value)}
                      placeholder="+994 70 123 45 67"
                    />
                    <Textarea
                      label="Yenilənmiş öyrənmə məqsədiniz və qeydiniz"
                      value={reapplyGoals}
                      onChange={(e) => setReapplyGoals(e.target.value)}
                      placeholder="Müraciətinizlə bağlı əlavə qeyd və ya öyrənmə hədəfinizi yazın..."
                    />
                    <div className="flex flex-wrap gap-3">
                      <Button
                        type="submit"
                        variant="primary"
                        isLoading={isReapplying}
                        data-testid="submit-reapply-btn"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Yeni Müraciəti Göndər
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => setShowReapplyForm(false)}
                      >
                        Ləğv et
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}

          {/* APPLICATION HISTORY */}
          {appHistory && appHistory.length > 1 && (
            <div className="rounded-xl border border-zinc-200 bg-white p-4">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-zinc-500 uppercase">
                <History className="h-4 w-4" />
                Müraciət Tarixçəsi ({appHistory.length})
              </div>
              <div className="divide-y divide-zinc-100 text-xs">
                {appHistory.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-2.5"
                  >
                    <div>
                      <span className="font-mono font-bold text-[#18181B]">
                        {item.reference_code}
                      </span>
                      <span className="ml-2 text-zinc-500">
                        Göndərilib: {formatDateAz(item.submitted_at)}
                      </span>
                      {item.rejection_reason && (
                        <p className="mt-0.5 text-rose-600">Səbəb: {item.rejection_reason}</p>
                      )}
                    </div>
                    <Badge
                      variant={
                        item.status === 'approved'
                          ? 'success'
                          : item.status === 'rejected'
                            ? 'danger'
                            : 'amber'
                      }
                    >
                      {item.status.toUpperCase()}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-between gap-3 border-t border-zinc-100 pt-4 text-sm">
            {!user.isAdmin ? (
              <Link to="/courses" className="font-semibold text-[#4338CA] hover:underline">
                ← Pulsuz dərslərə bax
              </Link>
            ) : (
              <span />
            )}
            {user.isAdmin && (
              <Link to="/admin" className="font-semibold text-[#18181B] hover:underline">
                Admin Panelinə keç →
              </Link>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
