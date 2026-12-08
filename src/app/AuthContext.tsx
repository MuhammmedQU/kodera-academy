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
import {
  ApiError,
  apiRequest,
  getBrokeredSessionToken,
  getSandboxToken,
  setBrokeredSessionToken,
  setSandboxToken,
} from '@/lib/apiClient';
import { clientEnv } from '@/lib/env';
import { getSupabaseClient } from '@/lib/supabase';

interface RegisterResult {
  user: AuthSessionUser | null;
  requiresEmailVerification: boolean;
  referenceCode?: string;
  message?: string;
  messageAz?: string;
}

interface AuthContextValue {
  user: AuthSessionUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  justLoggedOut: boolean;
  acknowledgeLogout: () => void;
  refreshUser: (force?: boolean) => Promise<AuthSessionUser | null>;
  login: (input: LoginInput) => Promise<AuthSessionUser>;
  loginAdmin: (input: LoginInput) => Promise<AuthSessionUser>;
  loginWithGoogle: (sandboxInput?: {
    email?: string;
    full_name?: string;
    first_name?: string;
    last_name?: string;
    phone?: string;
  }) => Promise<AuthSessionUser | void>;
  register: (
    input: Omit<RegisterInput, 'full_name'> & { full_name?: string },
  ) => Promise<RegisterResult>;
  reapply: (input?: {
    phone?: string;
    learning_goals?: string;
  }) => Promise<{ referenceCode: string; user: AuthSessionUser }>;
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
  const authEpochRef = useRef(0);

  const acknowledgeLogout = useCallback(() => {
    setJustLoggedOut(false);
  }, []);

  const refreshUser = useCallback(async (force = false): Promise<AuthSessionUser | null> => {
    if (!force && inFlightRefresh.current) {
      return inFlightRefresh.current;
    }

    const requestEpoch = authEpochRef.current;

    const promise = (async () => {
      if (isPasswordRecoveryUrl()) {
        if (authEpochRef.current === requestEpoch) {
          setUser(null);
          setIsLoading(false);
        }
        return null;
      }

      const supabase = getSupabaseClient();
      const sessionToken = supabase
        ? (await supabase.auth.getSession()).data.session?.access_token
        : clientEnv.isLocalSandbox
          ? getSandboxToken()
          : getBrokeredSessionToken();

      if (authEpochRef.current !== requestEpoch) {
        return null;
      }

      if (!sessionToken) {
        setUser(null);
        setIsLoading(false);
        return null;
      }

      try {
        const me = await apiRequest<AuthSessionUser>('/api/auth/me', {
          auth: true,
          tokenOverride: sessionToken,
        });
        if (authEpochRef.current !== requestEpoch) {
          return null;
        }
        setUser(me);
        return me;
      } catch (err) {
        if (authEpochRef.current !== requestEpoch) {
          return null;
        }
        // Only invalidate stored credentials on an explicit HTTP 401 response from the server.
        // Never wipe tokens or existing session state when a page navigation/reload aborts fetch!
        if (err instanceof ApiError && err.status === 401) {
          setUser(null);
          if (clientEnv.isLocalSandbox) {
            setSandboxToken(null);
          } else {
            setBrokeredSessionToken(null);
          }
        }
        return null;
      } finally {
        if (authEpochRef.current === requestEpoch) {
          setIsLoading(false);
        }
      }
    })();

    inFlightRefresh.current = promise;
    try {
      return await promise;
    } finally {
      if (inFlightRefresh.current === promise) {
        inFlightRefresh.current = null;
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !user || user.isAdmin || user.isActiveStudent) {
      return;
    }
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        void refreshUser(true);
      }
    };
    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    return () => {
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, [user, refreshUser]);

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
        void refreshUser(true);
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
          let res = await supabase.auth.signInWithPassword({
            email: input.email,
            password: input.password,
          });

          // If Supabase Auth blocked login with `email_not_confirmed` (e.g. a student registered
          // before email_confirm sync and was approved by Admin), reconcile server-side and retry once.
          if (
            res.error &&
            ((res.error.code ?? '').toLowerCase() === 'email_not_confirmed' ||
              (res.error.message ?? '').toLowerCase().includes('email not confirmed'))
          ) {
            await apiRequest('/api/auth/reconcile-login', {
              method: 'POST',
              body: input,
              auth: false,
            });
            res = await supabase.auth.signInWithPassword({
              email: input.email,
              password: input.password,
            });
          }

          if (res.error) {
            throw mapSupabaseSignInError(res.error, 'student');
          }
          signInData = res.data;
        } catch (err) {
          if (err instanceof ApiError) {
            throw new Error(err.message);
          }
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
          setIsLoading(false);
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

      const res = await apiRequest<{ access_token: string; user: AuthSessionUser }>(
        '/api/auth/login',
        { method: 'POST', body: input, auth: false },
      );
      if (clientEnv.isLocalSandbox) {
        setSandboxToken(res.access_token);
      } else {
        setBrokeredSessionToken(res.access_token);
      }
      setUser(res.user);
      setIsLoading(false);
      return res.user;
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

      const res = await apiRequest<{ access_token: string; user: AuthSessionUser }>(
        '/api/auth/admin-login',
        { method: 'POST', body: input, auth: false },
      );
      if (clientEnv.isLocalSandbox) {
        setSandboxToken(res.access_token);
      } else {
        setBrokeredSessionToken(res.access_token);
      }
      setUser(res.user);
      setIsLoading(false);
      return res.user;
    },
    [],
  );

  const register = useCallback(
    async (
      input: Omit<RegisterInput, 'full_name'> & { full_name?: string },
    ): Promise<RegisterResult> => {
      const composedFullName =
        input.full_name?.trim() ||
        [input.first_name?.trim(), input.last_name?.trim()].filter(Boolean).join(' ').trim();

      const res = await apiRequest<{
        access_token?: string;
        requires_email_verification: boolean;
        reference_code?: string;
        user?: AuthSessionUser;
        message?: string;
        message_az?: string;
      }>('/api/auth/register', {
        method: 'POST',
        body: {
          ...input,
          full_name: composedFullName,
        },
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
          user: me ?? res.user ?? null,
          requiresEmailVerification: false,
          referenceCode: res.reference_code ?? me?.application?.reference_code,
          message: res.message,
          messageAz: res.message_az,
        };
      }

      if (res.access_token && res.user) {
        if (clientEnv.isLocalSandbox) {
          setSandboxToken(res.access_token);
        } else {
          setBrokeredSessionToken(res.access_token);
        }
        setUser(res.user);
        return {
          user: res.user,
          requiresEmailVerification: false,
          referenceCode: res.reference_code ?? res.user.application?.reference_code,
          message: res.message,
          messageAz: res.message_az,
        };
      }

      return {
        user: res.user ?? null,
        requiresEmailVerification: false,
        referenceCode: res.reference_code,
        message: res.message,
        messageAz: res.message_az,
      };
    },
    [refreshUser],
  );

  const reapply = useCallback(
    async (input?: {
      phone?: string;
      learning_goals?: string;
    }): Promise<{ referenceCode: string; user: AuthSessionUser }> => {
      const res = await apiRequest<{
        reference_code: string;
        user: AuthSessionUser;
      }>('/api/auth/reapply', {
        method: 'POST',
        body: input ?? {},
        auth: true,
      });
      setUser(res.user);
      return {
        referenceCode: res.reference_code,
        user: res.user,
      };
    },
    [],
  );

  const loginWithGoogle = useCallback(
    async (sandboxInput?: {
      email?: string;
      full_name?: string;
      first_name?: string;
      last_name?: string;
      phone?: string;
    }): Promise<AuthSessionUser | void> => {
      setJustLoggedOut(false);
      const supabase = getSupabaseClient();
      if (supabase && !sandboxInput) {
        // Fresh uncached preflight check against Supabase Auth settings so users never hit a raw JSON
        // `400 - validation_failed - Unsupported provider: provider is not enabled` screen when Google
        // OAuth is disabled, while `cache: 'no-store'` prevents stale browser cache after enabling it.
        try {
          const settingsRes = await fetch(`${clientEnv.supabaseUrl}/auth/v1/settings`, {
            method: 'GET',
            cache: 'no-store',
            headers: { apikey: clientEnv.supabaseAnonKey },
          });
          if (settingsRes.ok) {
            const rawText = await settingsRes.text();
            if (rawText) {
              const parsed = JSON.parse(rawText) as {
                external?: { google?: boolean };
              };
              if (parsed?.external && parsed.external.google === false) {
                throw new Error(
                  'Google ilə giriş hazırda bu mühitin Supabase layihəsində aktivləşdirilməyib (Supabase Dashboard → Authentication → Providers → Google bölməsində aktiv edilməlidir). Zəhmət olmasa email və şifrə ilə davam edin.',
                );
              }
            }
          }
        } catch (preflightErr) {
          if (
            preflightErr instanceof Error &&
            preflightErr.message.includes('Google ilə giriş hazırda')
          ) {
            throw preflightErr;
          }
          // Network or non-JSON mock responses fall through to signInWithOAuth
        }

        const redirectTo =
          typeof window !== 'undefined'
            ? `${window.location.origin}/auth/callback`
            : '/auth/callback';
        const { error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo,
            queryParams: {
              prompt: 'select_account',
            },
          },
        });
        if (error) {
          throw new Error(
            error.message ||
              'Google ilə giriş zamanı xəta baş verdi. Supabase Google OAuth tənzimləmələrini yoxlayın.',
          );
        }
        return;
      }

      if (clientEnv.isLocalSandbox || sandboxInput) {
        const composedName =
          sandboxInput?.full_name?.trim() ||
          [sandboxInput?.first_name?.trim(), sandboxInput?.last_name?.trim()]
            .filter(Boolean)
            .join(' ')
            .trim() ||
          'Google İstifadəçisi';
        const res = await apiRequest<{
          access_token: string;
          user: AuthSessionUser;
        }>('/api/auth/oauth-sandbox', {
          method: 'POST',
          body: {
            provider: 'google',
            email: sandboxInput?.email?.trim() || 'google.student@gmail.com',
            full_name: composedName,
            first_name: sandboxInput?.first_name,
            last_name: sandboxInput?.last_name,
            phone: sandboxInput?.phone,
          },
          auth: false,
        });
        setSandboxToken(res.access_token);
        setUser(res.user);
        return res.user;
      }

      throw new Error(
        'Google OAuth üçün Supabase autentifikasiya servisi konfiqurasiya edilməyib.',
      );
    },
    [],
  );

  const logout = useCallback(async () => {
    authEpochRef.current += 1;
    inFlightRefresh.current = null;
    const token = clientEnv.isLocalSandbox ? getSandboxToken() : getBrokeredSessionToken();
    setJustLoggedOut(true);
    setUser(null);
    if (clientEnv.isLocalSandbox) {
      setSandboxToken(null);
    } else {
      setBrokeredSessionToken(null);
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
      loginWithGoogle,
      register,
      reapply,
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
      loginWithGoogle,
      register,
      reapply,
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

// eslint-disable-next-line react-refresh/only-export-components
export function useOptionalAuth(): AuthContextValue | null {
  return useContext(AuthContext);
}
