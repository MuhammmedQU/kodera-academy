import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { useAuth } from '@/app/AuthContext';
import { getSupabaseClient } from '@/lib/supabase';
import { Alert, ButtonLink, Card, Spinner } from '@/components/ui';

export function AuthCallbackPage() {
  const { refreshUser, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function completeOAuthCallback() {
      const hashParams = new URLSearchParams(
        typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : '',
      );
      const rawError = [
        searchParams.get('error'),
        hashParams.get('error'),
        searchParams.get('error_code'),
        hashParams.get('error_code'),
        searchParams.get('error_description'),
        hashParams.get('error_description'),
      ]
        .filter(Boolean)
        .join(' ')
        .replace(/\+/g, ' ')
        .toLowerCase();

      if (rawError) {
        if (active) {
          if (rawError.includes('access_denied')) {
            setErrorMessage('Google ilə giriş ləğv edildi.');
          } else if (rawError.includes('provider is not enabled')) {
            setErrorMessage(
              'Google ilə giriş hazırda bu mühitin Supabase layihəsində aktivləşdirilməyib. Email və şifrə ilə daxil ola bilərsiniz.',
            );
          } else {
            setErrorMessage(
              'Google autentifikasiyası tamamlanmadı. Zəhmət olmasa yenidən cəhd edin və ya email ilə daxil olun.',
            );
          }
        }
        return;
      }

      try {
        const supabase = getSupabaseClient();
        if (supabase) {
          // Allow detectSessionInUrl to initialize first so PKCE code_verifier is not consumed twice
          const { data: initialSessionData } = await supabase.auth.getSession();
          const code = searchParams.get('code');
          if (!initialSessionData.session && code) {
            const { error } = await supabase.auth.exchangeCodeForSession(code);
            if (error) {
              const { data: retrySession } = await supabase.auth.getSession();
              if (!retrySession.session) {
                throw new Error(error.message);
              }
            }
          } else if (!initialSessionData.session) {
            // Wait briefly for detectSessionInUrl / onAuthStateChange (e.g. hash tokens)
            await new Promise<void>((resolve) => {
              let settled = false;
              let unsubscribe: (() => void) | null = null;
              const timer = window.setTimeout(() => done(), 2500);
              const done = () => {
                if (settled) return;
                settled = true;
                unsubscribe?.();
                clearTimeout(timer);
                resolve();
              };
              const { data: sub } = supabase.auth.onAuthStateChange((_evt, session) => {
                if (session) done();
              });
              unsubscribe = () => sub.subscription.unsubscribe();
              if (settled) {
                unsubscribe();
                return;
              }
              void supabase.auth.getSession().then(({ data }) => {
                if (data.session) done();
              });
            });
          }
        }

        // Scrub OAuth authorization code / hash tokens from browser URL bar & history
        if (typeof window !== 'undefined' && (window.location.search || window.location.hash)) {
          window.history.replaceState({}, document.title, '/auth/callback');
        }

        const me = await refreshUser(true);
        if (!active) return;

        if (!me) {
          setErrorMessage(
            'Google sessiyası təsdiqlənmədi. Zəhmət olmasa yenidən daxil olmağa cəhd edin.',
          );
          return;
        }

        // CRITICAL SECURITY INVARIANT: Admin accounts must NEVER enter /admin via student Google OAuth.
        if (me.isAdmin) {
          await logout();
          if (active) {
            setErrorMessage(
              'Administrator hesabları Google ilə deyil, yalnız /admin/login səhifəsindən email və şifrə ilə daxil ola bilər.',
            );
          }
          return;
        }

        if (me.isActiveStudent && me.application?.status === 'approved') {
          navigate('/dashboard', { replace: true });
        } else {
          // Strict Admin Approval enforcement: PENDING / REJECTED Google users go to Application Status
          navigate('/application-status', { replace: true });
        }
      } catch (err) {
        if (active) {
          setErrorMessage(
            err instanceof Error
              ? err.message
              : 'Google ilə giriş zamanı gözlənilməz xəta baş verdi.',
          );
        }
      }
    }

    void completeOAuthCallback();

    return () => {
      active = false;
    };
  }, [logout, navigate, refreshUser, searchParams]);

  if (errorMessage) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <Card className="p-8">
          <div className="mb-4 flex items-center gap-3 text-rose-600">
            <AlertCircle className="h-6 w-6 shrink-0" />
            <h1 className="text-xl font-bold text-[#18181B]">
              Google girişi tamamlanmadı
            </h1>
          </div>
          <Alert variant="error" className="mb-6">
            {errorMessage}
          </Alert>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/login" variant="primary" className="flex-1">
              Giriş səhifəsinə qayıt
            </ButtonLink>
            <ButtonLink to="/register" variant="secondary" className="flex-1">
              Qeydiyyat
            </ButtonLink>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-20">
      <Card className="p-8 text-center">
        <Spinner label="Google hesabı və müraciət statusu yoxlanılır..." />
      </Card>
    </div>
  );
}
