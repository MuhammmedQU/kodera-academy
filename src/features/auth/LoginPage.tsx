import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { GraduationCap, LogIn } from 'lucide-react';
import { loginSchema, type LoginInput } from '@shared/validation/schemas';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
} from '@/components/ui';
import { useAuth } from '@/app/AuthContext';
import { usePlatformSettings } from '@/app/SettingsContext';
import { ApiError } from '@/lib/apiClient';

function parseAuthRedirectNotice(search: string, hash: string): {
  type: 'success' | 'error';
  message: string;
} | null {
  const searchParams = new URLSearchParams(search);
  const hashParams = new URLSearchParams(hash.replace(/^#/, ''));
  const errorCode = hashParams.get('error_code') || searchParams.get('error_code');
  const error = hashParams.get('error') || searchParams.get('error');

  if (errorCode === 'otp_expired' || error === 'access_denied') {
    return {
      type: 'error',
      message:
        'Email təsdiq linkinin vaxtı bitib və ya etibarsızdır. Yenidən giriş və ya təsdiq linki istəyin.',
    };
  }
  if (error) {
    return {
      type: 'error',
      message: 'Autentifikasiya bağlantısı emal olunmadı. Zəhmət olmasa yenidən cəhd edin.',
    };
  }
  if (searchParams.get('verified') === '1' || hashParams.get('type') === 'signup') {
    return {
      type: 'success',
      message: 'Email ünvanınız uğurla təsdiqləndi! Hesabınıza daxil ola bilərsiniz.',
    };
  }
  return null;
}

export function LoginPage() {
  const { user, isLoading, login, loginWithGoogle, logout, refreshUser } = useAuth();
  const { settings } = usePlatformSettings();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const from = (location.state as { from?: string } | null)?.from;
  const redirectNotice = parseAuthRedirectNotice(location.search, location.hash);

  useEffect(() => {
    if (isLoading || !user) return;
    let active = true;

    async function verifyAndRedirect() {
      if (!user) return;
      if (user.isAdmin) {
        navigate('/admin', { replace: true });
        return;
      }
      if (user.isActiveStudent && user.application?.status === 'approved') {
        navigate(from?.startsWith('/dashboard') ? from : '/dashboard', { replace: true });
        return;
      }
      // Force a fresh server check before bouncing a cached PENDING session to /application-status
      const fresh = await refreshUser(true);
      if (!active || !fresh) return;
      if (fresh.isAdmin) {
        navigate('/admin', { replace: true });
      } else if (fresh.isActiveStudent && fresh.application?.status === 'approved') {
        navigate(from?.startsWith('/dashboard') ? from : '/dashboard', { replace: true });
      } else {
        navigate('/application-status', { replace: true });
      }
    }

    void verifyAndRedirect();
    return () => {
      active = false;
    };
  }, [user, isLoading, from, navigate, refreshUser]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: LoginInput) => {
    setServerError(null);
    try {
      const signedIn = await login(values);
      if (signedIn.isActiveStudent && signedIn.application?.status === 'approved') {
        navigate(from?.startsWith('/dashboard') ? from : '/dashboard', { replace: true });
      } else {
        navigate('/application-status', { replace: true });
      }
    } catch (err) {
      if (err instanceof ApiError || err instanceof Error) {
        setServerError(err.message);
      } else {
        setServerError('Giriş zamanı xəta baş verdi.');
      }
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
        } else if (googleUser.isActiveStudent && googleUser.application?.status === 'approved') {
          navigate(from?.startsWith('/dashboard') ? from : '/dashboard', { replace: true });
        } else {
          navigate('/application-status', { replace: true });
        }
      }
    } catch (err) {
      if (err instanceof ApiError || err instanceof Error) {
        setServerError(err.message);
      } else {
        setServerError('Google ilə giriş zamanı xəta baş verdi.');
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:py-20">
      <div className="mb-6 text-center">
        <Badge variant="brand" className="mb-3">
          <GraduationCap className="h-3.5 w-3.5" />
          Tələbə Portalı
        </Badge>
        <h1 className="font-display text-3xl font-extrabold text-[#18181B]">Tələbə Girişi</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Kurslarınıza və ya müraciət statusunuza baxmaq üçün tələbə hesabınıza daxil olun.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle as="h2" className="flex items-center gap-2">
            <LogIn className="h-5 w-5 text-[#4338CA]" />
            Daxil ol
          </CardTitle>
          <CardDescription>Qeydiyyatdan keçdiyiniz email və şifrəni daxil edin.</CardDescription>
        </CardHeader>
        <CardContent>
          {redirectNotice && (
            <Alert variant={redirectNotice.type} className="mb-4">
              {redirectNotice.message}
            </Alert>
          )}
          {serverError && (
            <Alert variant="error" className="mb-4">
              {serverError}
            </Alert>
          )}

          <div className="mb-4">
            <Button
              type="button"
              variant="secondary"
              className="w-full justify-center"
              onClick={handleGoogleSignIn}
              isLoading={isGoogleLoading}
              data-testid="google-login-btn"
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
          </div>

          <div className="relative mb-4 flex items-center justify-center">
            <div className="w-full border-t border-zinc-200" />
            <span className="bg-white px-3 text-xs text-zinc-500">
              və ya email ilə daxil olun
            </span>
            <div className="w-full border-t border-zinc-200" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Input
              label="Email ünvanı"
              type="email"
              placeholder="adiniz@gmail.com"
              required
              autoComplete="email"
              error={errors.email?.message}
              {...register('email')}
            />

            <div className="space-y-1.5">
              <Input
                label="Şifrə"
                type="password"
                placeholder="••••••••"
                required
                autoComplete="current-password"
                error={errors.password?.message}
                {...register('password')}
              />
              <div className="text-right">
                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-[#4338CA] hover:underline"
                >
                  Şifrəni unutmusunuz?
                </Link>
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isSubmitting}>
              Daxil ol
            </Button>
          </form>

          {settings.registration_enabled && (
            <p className="mt-6 text-center text-sm text-zinc-600">
              Hesabınız yoxdur?{' '}
              <Link to="/register" className="font-semibold text-[#4338CA] hover:underline">
                Qeydiyyat müraciəti et
              </Link>
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
