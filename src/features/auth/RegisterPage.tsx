import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  Clock,
  Lock,
  MessageCircle,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import {
  registerFormSchema,
  type RegisterFormInput,
} from '@shared/validation/schemas';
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
  Textarea,
} from '@/components/ui';
import { useAuth } from '@/app/AuthContext';
import { usePlatformSettings } from '@/app/SettingsContext';
import {
  DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL,
  DEFAULT_WHATSAPP_BUTTON_LABEL,
  DEFAULT_WHATSAPP_PREDEFINED_MESSAGE,
  buildDirectWhatsAppUrl,
} from '@/lib/whatsapp';

export function RegisterPage() {
  const { user, register: registerAccount, loginWithGoogle, logout } = useAuth();
  const { settings } = usePlatformSettings();
  const navigate = useNavigate();

  const [serverError, setServerError] = useState<string | null>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [submittedApplication, setSubmittedApplication] = useState<{
    referenceCode: string;
    fullName: string;
    email: string;
    submittedAt: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormInput>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      password: '',
      learning_goals: '',
    },
  });

  if (user && !submittedApplication) {
    if (user.isAdmin) return <Navigate to="/admin" replace />;
    if (user.isActiveStudent && user.application?.status === 'approved') {
      return <Navigate to="/dashboard" replace />;
    }
    return <Navigate to="/application-status" replace />;
  }

  const registrationOpen = settings?.registration_enabled ?? true;
  const whatsappUrl = buildDirectWhatsAppUrl({
    phone: settings?.whatsapp_phone ?? DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL,
    template: DEFAULT_WHATSAPP_PREDEFINED_MESSAGE,
    fullName: submittedApplication?.fullName,
    email: submittedApplication?.email,
    referenceCode: submittedApplication?.referenceCode,
  });

  const onSubmit = async (data: RegisterFormInput) => {
    setServerError(null);
    const fullName = `${data.first_name.trim()} ${data.last_name.trim()}`.trim();
    try {
      const res = await registerAccount({
        first_name: data.first_name.trim(),
        last_name: data.last_name.trim(),
        full_name: fullName,
        email: data.email.trim().toLowerCase(),
        phone: data.phone.trim(),
        password: data.password,
        learning_goals: data.learning_goals,
      });

      setSubmittedApplication({
        referenceCode:
          res.referenceCode ||
          res.user?.application?.reference_code ||
          'PENDING',
        fullName,
        email: data.email.trim().toLowerCase(),
        submittedAt:
          res.user?.application?.submitted_at || new Date().toISOString(),
      });
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'Qeydiyyat zamanı gözlənilməz xəta baş verdi.',
      );
    }
  };

  const handleGoogleSignIn = async () => {
    setServerError(null);
    setIsGoogleLoading(true);
    try {
      const googleUser = await loginWithGoogle();
      if (googleUser) {
        if (googleUser.isAdmin) {
          await logout();
          setServerError(
            'Administrator hesabları Google ilə deyil, yalnız /admin/login səhifəsindən email və şifrə ilə daxil ola bilər.',
          );
        } else if (
          googleUser.isActiveStudent &&
          googleUser.application?.status === 'approved'
        ) {
          navigate('/dashboard', { replace: true });
        } else {
          navigate('/application-status', { replace: true });
        }
      }
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'Google ilə qeydiyyat zamanı xəta baş verdi.',
      );
    } finally {
      setIsGoogleLoading(false);
    }
  };

  if (submittedApplication) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14">
        <Card className="p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <Badge variant="amber">STATUS: PENDING</Badge>
          </div>

          <h1 className="font-display text-2xl font-extrabold text-[#18181B]">
            Your registration application has been submitted successfully!
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700">
            Your application will be reviewed by the administrator. You will be
            able to access Kodera Academy after your account has been approved.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            You can contact the administrator via WhatsApp if you need
            assistance.
          </p>

          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-900">
            <p className="font-bold">
              Qeydiyyat müraciətiniz uğurla göndərildi!
            </p>
            <p className="mt-1">
              Müraciətiniz administrator tərəfindən nəzərdən keçiriləcək.
              Hesabınız təsdiqləndikdən sonra Kodera Academy tələbə panelinə və
              kurslara giriş əldə edəcəksiniz.
            </p>
          </div>

          <div className="mt-5 grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs sm:grid-cols-2">
            <div>
              <span className="text-zinc-500">
                Müraciət nömrəsi (Reference Code):
              </span>
              <p
                className="mt-1 font-mono text-sm font-bold text-[#4338CA]"
                data-testid="application-reference-code"
              >
                {submittedApplication.referenceCode}
              </p>
            </div>
            <div>
              <span className="text-zinc-500">Göndərilmə tarixi:</span>
              <p className="mt-1 text-sm font-medium text-zinc-800">
                {new Date(submittedApplication.submittedAt).toLocaleString(
                  'az-AZ',
                )}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700"
              data-testid="whatsapp-contact-link"
            >
              <MessageCircle className="h-4 w-4" />
              {DEFAULT_WHATSAPP_BUTTON_LABEL}
            </a>
            <ButtonLink to="/application-status" variant="secondary" className="flex-1">
              <Clock className="h-4 w-4" />
              Müraciət statusuna bax (Pending Approval)
            </ButtonLink>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:py-16">
      <div className="mb-6 text-center">
        <Badge variant="brand" className="mb-3">
          <UserPlus className="h-3.5 w-3.5" />
          Tələbə Qeydiyyatı
        </Badge>
        <h1 className="font-display text-3xl font-extrabold text-[#18181B]">
          Kodera Academy — Qeydiyyat Müraciəti
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Məlumatlarınızı dolduraraq qeydiyyat müraciəti göndərin. Müraciətiniz
          administrator tərəfindən təsdiqləndikdən sonra tələbə panelinə giriş
          aktivləşəcək.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle as="h2">Müraciət Forması</CardTitle>
          <CardDescription>
            Bütün vacib sahələri düzgün məlumatlarla doldurun.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!registrationOpen ? (
            <Alert variant="warning" title="Yeni qeydiyyat müvəqqəti bağlıdır">
              Hazırda yeni tələbə müraciətləri qəbul edilmir. Əlavə məlumat üçün
              WhatsApp vasitəsilə administratorla əlaqə saxlayın.
            </Alert>
          ) : (
            <>
              {serverError && (
                <Alert variant="error" className="mb-5">
                  {serverError}
                </Alert>
              )}

              <div className="mb-5">
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full justify-center"
                  onClick={handleGoogleSignIn}
                  isLoading={isGoogleLoading}
                  data-testid="google-register-btn"
                >
                  <svg
                    className="h-4 w-4 shrink-0"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="#EA4335"
                      d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.8-5.5 3.8-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.1 14.6 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12S6.6 21.8 12 21.8c5.7 0 9.4-4 9.4-9.6 0-.6-.1-1.1-.2-1.6H12z"
                    />
                  </svg>
                  Continue with Google
                </Button>
                <p className="mt-1.5 text-center text-xs text-zinc-500">
                  Google ilə qeydiyyatdan keçən yeni hesablar da administrator
                  təsdiqi (PENDING) mərhələsindən keçir.
                </p>
              </div>

              <div className="relative mb-5 flex items-center justify-center">
                <div className="w-full border-t border-zinc-200" />
                <span className="bg-white px-3 text-xs text-zinc-500">
                  və ya formanı doldurun
                </span>
                <div className="w-full border-t border-zinc-200" />
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4"
                noValidate
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Ad (First name)"
                    placeholder="Məs: Əli"
                    required
                    autoComplete="given-name"
                    error={errors.first_name?.message}
                    {...register('first_name')}
                  />
                  <Input
                    label="Soyad (Last name)"
                    placeholder="Məs: Məmmədov"
                    required
                    autoComplete="family-name"
                    error={errors.last_name?.message}
                    {...register('last_name')}
                  />
                </div>

                <Input
                  label="Email ünvanı (Email address)"
                  type="email"
                  placeholder="numune@gmail.com"
                  required
                  autoComplete="email"
                  error={errors.email?.message}
                  {...register('email')}
                />

                <Input
                  label="Telefon nömrəsi (Phone number)"
                  type="tel"
                  placeholder="+994 70 123 45 67 və ya 070 123 45 67"
                  required
                  autoComplete="tel"
                  error={errors.phone?.message}
                  {...register('phone')}
                />

                <Input
                  label="Şifrə (Password)"
                  type="password"
                  placeholder="Ən azı 8 simvol (hərf və rəqəm)"
                  required
                  autoComplete="new-password"
                  hint="Minimum 8 simvol, ən azı 1 hərf və 1 rəqəm daxil edin."
                  error={errors.password?.message}
                  {...register('password')}
                />

                <Textarea
                  label="Öyrənmə məqsədiniz (İstəyə bağlı)"
                  placeholder="Hansı sahə və ya proqramlaşdırma dili üzrə təhsil almaq istəyirsiniz?"
                  error={errors.learning_goals?.message}
                  {...register('learning_goals')}
                />

                <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-3.5 text-xs text-zinc-700">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#4338CA]" />
                    <span>
                      Qeydiyyatdan sonra müraciətiniz{' '}
                      <strong className="text-amber-700">PENDING</strong> statusu
                      alır. Administrator müraciəti təsdiqlədikdən (
                      <strong className="text-emerald-700">APPROVED</strong>)
                      sonra tələbə panelinə giriş açılır.
                    </span>
                  </div>
                </div>

                <Button
                  type="submit"
                  isLoading={isSubmitting}
                  className="w-full"
                  size="lg"
                >
                  <Lock className="h-4 w-4" />
                  Qeydiyyat Müraciətini Göndər
                </Button>
              </form>
            </>
          )}

          <div className="mt-6 border-t border-zinc-200 pt-5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100"
              data-testid="whatsapp-contact-link"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              {DEFAULT_WHATSAPP_BUTTON_LABEL} (070 204 56 10)
            </a>
          </div>

          <p className="mt-4 text-center text-sm text-zinc-600">
            Artıq müraciət etmisiniz?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#4338CA] hover:underline"
            >
              Daxil olun
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
