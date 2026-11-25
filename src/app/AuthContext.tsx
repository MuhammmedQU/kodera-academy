import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { AuthSessionUser } from '@shared/types/domain';
import type { LoginInput, RegisterInput } from '@shared/validation/schemas';
import { ApiError, apiRequest, getSandboxToken, setSandboxToken } from '@/lib/apiClient';
import { clientEnv } from '@/lib/env';
import { getSupabaseClient } from '@/lib/supabase';

interface RegisterResult {
  user: AuthSessionUser | null;
  requiresEmailVerification: boolean;
  referenceCode?: string;
}

interface AuthContextValue {
  user: AuthSessionUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  justLoggedOut: boolean;
  acknowledgeLogout: () => void;
  refreshUser: () => Promise<AuthSessionUser | null>;
  login: (input: LoginInput) => Promise<AuthSessionUser>;
  loginAdmin: (input: LoginInput) => Promise<AuthSessionUser>;
  register: (input: RegisterInput) => Promise<RegisterResult>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function isPasswordRecoveryUrl(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname === '/reset-password' &&
    (window.location.hash.includes('type=recovery') ||
      window.location.search.includes('type=recovery') ||
      window.location.search.includes('code='))
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function mapSupabaseSignInError(
  error: { message?: string; code?: string; name?: string; status?: number },
  portal: 'student' | 'admin',
): Error {
  const msg = (error.message ?? '').toLowerCase();
  const code = (error.code ?? '').toLowerCase();
  const name = (error.name ?? '').toLowerCase();

  if (
    name.includes('retryablefetch') ||
    error.status === 0 ||
    msg.includes('failed to fetch') ||
    msg.includes('fetch failed') ||
    msg.includes('networkerror') ||
    msg.includes('load failed')
  ) {
    return new Error(
      'Supabase Auth servisinə qoşulmaq mümkün olmadı (şəbəkə və ya DNS xətası). .env.local faylındakı VITE_SUPABASE_URL ünvanının dəqiqliyini və layihənin aktiv olduğunu yoxlayın.',
    );
  }

  if (code === 'email_not_confirmed' || msg.includes('email not confirmed')) {
    return new Error(
      portal === 'admin'
        ? 'Administrator email ünvanı hələ təsdiqlənməyib. Supabase Authentication bölməsində email təsdiqini tamamlayın.'
        : 'Email ünvanınız hələ təsdiqlənməyib. Zəhmət olmasa email qutunuzdakı təsdiq linkinə klikləyin.',
    );
  }

  if (
    code === 'over_request_rate_limit' ||
    error.status === 429 ||
    msg.includes('too many requests') ||
    msg.includes('rate limit')
  ) {
    return new Error(
      portal === 'admin'
        ? 'Çox sayda administrator giriş cəhdi edildi. Bir az sonra yenidən yoxlayın.'
        : 'Çox sayda giriş cəhdi edildi. Bir az sonra yenidən yoxlayın.',
    );
  }

  if (msg.includes('invalid api key') || msg.includes('apikey')) {
    return new Error(
      'Supabase API açarı (VITE_SUPABASE_ANON_KEY) etibarsızdır. .env.local faylını yoxlayın.',
    );
  }

  if (code === 'user_banned' || msg.includes('banned')) {
    return new Error('Bu hesabın girişi müvəqqəti məhdudlaşdırılıb.');
  }

  return new Error('Email və ya şifrə yanlışdır.');
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [justLoggedOut, setJustLoggedOut] = useState(false);
  const inFlightRefresh = useRef<Promise<AuthSessionUser | null> | null>(null);

  const acknowledgeLogout = useCallback(() => {
    setJustLoggedOut(false);
  }, []);

  const refreshUser = useCallback(async (): Promise<AuthSessionUser | null> => {
    if (inFlightRefresh.current) {
      return inFlightRefresh.current;
    }

    const promise = (async () => {
      if (isPasswordRecoveryUrl()) {
        setUser(null);
        setIsLoading(false);
        return null;
      }

      const supabase = getSupabaseClient();
      const hasToken = supabase
        ? Boolean((await supabase.auth.getSession()).data.session?.access_token)
        : Boolean(getSandboxToken());

      if (!hasToken) {
        setUser(null);
        setIsLoading(false);
        return null;
      }

      try {
        const me = await apiRequest<AuthSessionUser>('/api/auth/me', { auth: true });
        setUser(me);
        return me;
      } catch {
        setUser(null);
        if (clientEnv.isLocalSandbox) {
          setSandboxToken(null);
        }
        return null;
      } finally {
        setIsLoading(false);
      }
    })();

    inFlightRefresh.current = promise;
    try {
      return await promise;
    } finally {
      inFlightRefresh.current = null;
    }
  }, []);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      void refreshUser();
      return;
    }

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      // Never promote a PASSWORD_RECOVERY link session into normal authenticated navigation
      if (event === 'PASSWORD_RECOVERY') {
        setUser(null);
        setIsLoading(false);
        return;
      }
      if (!session) {
        setUser(null);
        setIsLoading(false);
      } else {
        void refreshUser();
      }
    });

    return () => {
      sub.subscription.unsubscribe();
    };
  }, [refreshUser]);

  const login = useCallback(
    async (input: LoginInput): Promise<AuthSessionUser> => {
      setJustLoggedOut(false);
      const supabase = getSupabaseClient();
      if (supabase) {
        let signInData: Awaited<ReturnType<typeof supabase.auth.signInWithPassword>>['data'];
        try {
          const res = await supabase.auth.signInWithPassword({
            email: input.email,
            password: input.password,
          });
          if (res.error) {
            throw mapSupabaseSignInError(res.error, 'student');
          }
          signInData = res.data;
        } catch (err) {
          if (err instanceof Error && err.message !== 'Failed to fetch') {
            throw err;
          }
          throw mapSupabaseSignInError(
            { message: err instanceof Error ? err.message : 'Failed to fetch', status: 0 },
            'student',
          );
        }

        const accessToken = signInData.session?.access_token;
        let me: AuthSessionUser | null = null;
        try {
          me = await apiRequest<AuthSessionUser>('/api/auth/me', {
            auth: true,
            tokenOverride: accessToken,
          });
          setUser(me);
        } catch (err) {
          await supabase.auth.signOut().catch(() => {});
          setUser(null);
          if (err instanceof ApiError && err.status >= 500) {
            throw new Error(err.message);
          }
          throw new Error(
            'Hesab profili yüklənə bilmədi. Server konfiqurasiyasını (.env.local) və verilənlər bazası miqrasiyalarını yoxlayın.',
          );
        }

        // Student login (/login) is exclusively for students; reject admin accounts here
        if (me.isAdmin) {
          await supabase.auth.signOut().catch(() => {});
          setUser(null);
          throw new Error('Email və ya şifrə yanlışdır.');
        }
        return me;
      }

      if (clientEnv.isLocalSandbox) {
        const res = await apiRequest<{ access_token: string; user: AuthSessionUser }>(
          '/api/auth/login',
          { method: 'POST', body: input, auth: false },
        );
        setSandboxToken(res.access_token);
        setUser(res.user);
        return res.user;
      }

      throw new Error(
        'Autentifikasiya servisi (Supabase) hələ konfiqurasiya edilməyib. .env.local faylını yoxlayın.',
      );
    },
    [],
  );

  const loginAdmin = useCallback(
    async (input: LoginInput): Promise<AuthSessionUser> => {
      setJustLoggedOut(false);
      const supabase = getSupabaseClient();
      if (supabase) {
        let signInData: Awaited<ReturnType<typeof supabase.auth.signInWithPassword>>['data'];
        try {
          const res = await supabase.auth.signInWithPassword({
            email: input.email,
            password: input.password,
          });
          if (res.error) {
            throw mapSupabaseSignInError(res.error, 'admin');
          }
          signInData = res.data;
        } catch (err) {
          if (err instanceof Error && err.message !== 'Failed to fetch') {
            throw err;
          }
          throw mapSupabaseSignInError(
            { message: err instanceof Error ? err.message : 'Failed to fetch', status: 0 },
            'admin',
          );
        }

        const accessToken = signInData.session?.access_token;
        let verifiedAdmin: AuthSessionUser;
        try {
          verifiedAdmin = await apiRequest<AuthSessionUser>('/api/auth/admin-verify', {
            method: 'POST',
            auth: true,
            tokenOverride: accessToken,
          });
        } catch (err) {
          await supabase.auth.signOut().catch(() => {});
          setUser(null);
          if (err instanceof ApiError) {
            if (err.status === 403) {
              throw new Error(
                'Hesab doğrulandı, lakin bu hesaba aktiv administrator rolu (user_roles: admin) təyin edilməyib.',
              );
            }
            if (err.status === 401) {
              throw new Error(
                'Supabase Auth girişi keçdi, lakin server sessiyanı və ya profil qeydini doğrulaya bilmədi (public.profiles sətrini və server .env.local konfiqurasiyasını yoxlayın).',
              );
            }
            if (err.status === 429 || err.status >= 500) {
              throw new Error(err.message);
            }
          }
          throw new Error('Administrator səlahiyyəti doğrulanmadı.');
        }

        if (!verifiedAdmin || !verifiedAdmin.isAdmin) {
          await supabase.auth.signOut().catch(() => {});
          setUser(null);
          throw new Error(
            'Hesab doğrulandı, lakin bu hesaba aktiv administrator rolu (user_roles: admin) təyin edilməyib.',
          );
        }

        setUser(verifiedAdmin);
        setIsLoading(false);
        return verifiedAdmin;
      }

      if (clientEnv.isLocalSandbox) {
        const res = await apiRequest<{ access_token: string; user: AuthSessionUser }>(
          '/api/auth/admin-login',
          { method: 'POST', body: input, auth: false },
        );
        setSandboxToken(res.access_token);
        setUser(res.user);
        return res.user;
      }

      throw new Error(
        'Autentifikasiya servisi (Supabase) hələ konfiqurasiya edilməyib. .env.local faylını yoxlayın.',
      );
    },
    [],
  );

  const register = useCallback(
    async (input: RegisterInput): Promise<RegisterResult> => {
      const res = await apiRequest<{
        access_token?: string;
        requires_email_verification: boolean;
        reference_code?: string;
        user?: AuthSessionUser;
      }>('/api/auth/register', {
        method: 'POST',
        body: input,
        auth: false,
      });

      const supabase = getSupabaseClient();
      if (supabase && !res.requires_email_verification) {
        await supabase.auth.signInWithPassword({
          email: input.email,
          password: input.password,
        });
        const me = await refreshUser();
        return {
          user: me,
          requiresEmailVerification: false,
          referenceCode: res.reference_code,
        };
      }

      if (clientEnv.isLocalSandbox && res.access_token && res.user) {
        setSandboxToken(res.access_token);
        setUser(res.user);
        return {
          user: res.user,
          requiresEmailVerification: false,
          referenceCode: res.reference_code ?? res.user.application?.reference_code,
        };
      }

      return {
        user: res.user ?? null,
        requiresEmailVerification: res.requires_email_verification,
        referenceCode: res.reference_code,
      };
    },
    [refreshUser],
  );

  const logout = useCallback(async () => {
    const token = clientEnv.isLocalSandbox ? getSandboxToken() : null;
    setJustLoggedOut(true);
    setUser(null);
    if (clientEnv.isLocalSandbox) {
      setSandboxToken(null);
    }
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut().catch(() => {});
    }
    if (token) {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
  }, []);

  const contextValue = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      justLoggedOut,
      acknowledgeLogout,
      refreshUser,
      login,
      loginAdmin,
      register,
      logout,
    }),
    [
      user,
      isLoading,
      justLoggedOut,
      acknowledgeLogout,
      refreshUser,
      login,
      loginAdmin,
      register,
      logout,
    ],
  );

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
