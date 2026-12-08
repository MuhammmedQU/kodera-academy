import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import type { AuthSessionUser } from '@shared/types/domain';
import * as AuthContextModule from '@/app/AuthContext';
import * as SupabaseModule from '@/lib/supabase';
import { clientEnv } from '@/lib/env';
import { AuthCallbackPage } from '@/features/auth/AuthCallbackPage';

function makeSessionUser(overrides: Partial<AuthSessionUser> = {}): AuthSessionUser {
  return {
    profile: {
      id: '11111111-1111-4111-8111-111111111111',
      email: 'google.student@gmail.com',
      full_name: 'Google Tələbə',
      phone: null,
      learning_goals: null,
      avatar_url: 'https://lh3.googleusercontent.com/a/example',
      preferred_locale: 'az',
      account_status: 'pending',
      archived_at: null,
      created_at: '2026-12-08T10:00:00.000Z',
      updated_at: '2026-12-08T10:00:00.000Z',
    },
    roles: ['student'],
    isAdmin: false,
    isActiveStudent: false,
    application: {
      id: '22222222-2222-4222-8222-222222222222',
      user_id: '11111111-1111-4111-8111-111111111111',
      reference_code: 'KDR-2026-GGL001',
      status: 'pending',
      submitted_at: '2026-12-08T10:00:00.000Z',
      reviewed_by: null,
      reviewed_at: null,
      rejection_reason: null,
      created_at: '2026-12-08T10:00:00.000Z',
      updated_at: '2026-12-08T10:00:00.000Z',
    },
    application_history: [],
    ...overrides,
  };
}

function GoogleTriggerHarness({ onError }: { onError: (msg: string) => void }) {
  const { loginWithGoogle } = AuthContextModule.useAuth();
  return (
    <button
      type="button"
      onClick={() => {
        void loginWithGoogle().catch((err) => {
          onError(err instanceof Error ? err.message : String(err));
        });
      }}
    >
      Trigger Google OAuth
    </button>
  );
}

describe('Google OAuth Integration — Provider Preflight, PKCE Callback & Admin Isolation', () => {
  const origEnv = { ...clientEnv };

  beforeEach(() => {
    vi.restoreAllMocks();
    Object.assign(clientEnv, {
      supabaseUrl: 'https://dvweztlcosxpickghhoi.supabase.co',
      supabaseAnonKey: 'sb_publishable_test_key_for_oauth_unit_suite',
      isSupabaseConfigured: true,
      isLocalSandbox: false,
    });
  });

  afterEach(() => {
    Object.assign(clientEnv, origEnv);
  });

  it('fetches /auth/v1/settings with cache: no-store and starts PKCE Google OAuth when enabled', async () => {
    const user = userEvent.setup({ delay: null });
    const signInWithOAuth = vi.fn().mockResolvedValue({ data: { url: 'https://accounts.google.com/o/oauth2/v2/auth' }, error: null });
    const mockSupabase = {
      auth: {
        getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
        onAuthStateChange: vi.fn().mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } }),
        signInWithOAuth,
      },
    };
    vi.spyOn(SupabaseModule, 'getSupabaseClient').mockReturnValue(
      mockSupabase as unknown as ReturnType<typeof SupabaseModule.getSupabaseClient>,
    );

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ external: { google: true, email: true } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const onError = vi.fn();
    render(
      <AuthContextModule.AuthProvider>
        <GoogleTriggerHarness onError={onError} />
      </AuthContextModule.AuthProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Trigger Google OAuth' }));

    await waitFor(() => expect(signInWithOAuth).toHaveBeenCalledTimes(1));
    expect(onError).not.toHaveBeenCalled();
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://dvweztlcosxpickghhoi.supabase.co/auth/v1/settings',
      expect.objectContaining({
        method: 'GET',
        cache: 'no-store',
        headers: { apikey: 'sb_publishable_test_key_for_oauth_unit_suite' },
      }),
    );
    expect(signInWithOAuth).toHaveBeenCalledWith({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        queryParams: {
          prompt: 'select_account',
        },
      },
    });
  });

  it('blocks signInWithOAuth with a clear message when fresh /auth/v1/settings reports google=false', async () => {
    const user = userEvent.setup({ delay: null });
    const signInWithOAuth = vi.fn();
    const mockSupabase = {
      auth: {
        getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
        onAuthStateChange: vi.fn().mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } }),
        signInWithOAuth,
      },
    };
    vi.spyOn(SupabaseModule, 'getSupabaseClient').mockReturnValue(
      mockSupabase as unknown as ReturnType<typeof SupabaseModule.getSupabaseClient>,
    );

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ external: { google: false, email: true } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const onError = vi.fn();
    render(
      <AuthContextModule.AuthProvider>
        <GoogleTriggerHarness onError={onError} />
      </AuthContextModule.AuthProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Trigger Google OAuth' }));

    await waitFor(() => expect(onError).toHaveBeenCalledTimes(1));
    expect(onError.mock.calls[0]?.[0]).toMatch(/Google ilə giriş hazırda/i);
    expect(signInWithOAuth).not.toHaveBeenCalled();
  });

  it('falls through to signInWithOAuth if preflight /auth/v1/settings hits a transient network error', async () => {
    const user = userEvent.setup({ delay: null });
    const signInWithOAuth = vi.fn().mockResolvedValue({ data: {}, error: null });
    const mockSupabase = {
      auth: {
        getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
        onAuthStateChange: vi.fn().mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } }),
        signInWithOAuth,
      },
    };
    vi.spyOn(SupabaseModule, 'getSupabaseClient').mockReturnValue(
      mockSupabase as unknown as ReturnType<typeof SupabaseModule.getSupabaseClient>,
    );
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));

    const onError = vi.fn();
    render(
      <AuthContextModule.AuthProvider>
        <GoogleTriggerHarness onError={onError} />
      </AuthContextModule.AuthProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Trigger Google OAuth' }));

    await waitFor(() => expect(signInWithOAuth).toHaveBeenCalledTimes(1));
    expect(onError).not.toHaveBeenCalled();
  });

  it('AuthCallbackPage exchanges PKCE code and routes first-time PENDING Google users to /application-status', async () => {
    const exchangeCodeForSession = vi.fn().mockResolvedValue({ data: { session: { access_token: 'tok' } }, error: null });
    vi.spyOn(SupabaseModule, 'getSupabaseClient').mockReturnValue({
      auth: {
        getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
        exchangeCodeForSession,
        onAuthStateChange: vi.fn().mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } }),
      },
    } as unknown as ReturnType<typeof SupabaseModule.getSupabaseClient>);

    const refreshUser = vi.fn().mockResolvedValue(makeSessionUser());
    const logout = vi.fn().mockResolvedValue(undefined);
    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      refreshUser,
      logout,
    } as unknown as ReturnType<typeof AuthContextModule.useAuth>);

    render(
      <MemoryRouter initialEntries={['/auth/callback?code=pkce-code-123']}>
        <Routes>
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
          <Route path="/application-status" element={<div>PENDING_STATUS_VIEW</div>} />
          <Route path="/dashboard" element={<div>DASHBOARD_VIEW</div>} />
          <Route path="/admin" element={<div>ADMIN_VIEW</div>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByText('PENDING_STATUS_VIEW')).toBeInTheDocument();
    expect(exchangeCodeForSession).toHaveBeenCalledWith('pkce-code-123');
    expect(logout).not.toHaveBeenCalled();
  });

  it('AuthCallbackPage routes existing APPROVED Google students directly to /dashboard', async () => {
    vi.spyOn(SupabaseModule, 'getSupabaseClient').mockReturnValue({
      auth: {
        getSession: vi.fn().mockResolvedValue({ data: { session: { access_token: 'tok' } } }),
        exchangeCodeForSession: vi.fn(),
        onAuthStateChange: vi.fn().mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } }),
      },
    } as unknown as ReturnType<typeof SupabaseModule.getSupabaseClient>);

    const approvedStudent = makeSessionUser({
      isActiveStudent: true,
      profile: {
        ...makeSessionUser().profile,
        account_status: 'active',
      },
      application: {
        ...makeSessionUser().application!,
        status: 'approved',
      },
    });
    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      refreshUser: vi.fn().mockResolvedValue(approvedStudent),
      logout: vi.fn().mockResolvedValue(undefined),
    } as unknown as ReturnType<typeof AuthContextModule.useAuth>);

    render(
      <MemoryRouter initialEntries={['/auth/callback?code=pkce-approved']}>
        <Routes>
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
          <Route path="/dashboard" element={<div>DASHBOARD_VIEW</div>} />
          <Route path="/application-status" element={<div>PENDING_STATUS_VIEW</div>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByText('DASHBOARD_VIEW')).toBeInTheDocument();
  });

  it('AuthCallbackPage strictly blocks admin accounts from entering /admin via Google OAuth and logs them out', async () => {
    vi.spyOn(SupabaseModule, 'getSupabaseClient').mockReturnValue({
      auth: {
        getSession: vi.fn().mockResolvedValue({ data: { session: { access_token: 'tok' } } }),
        exchangeCodeForSession: vi.fn(),
        onAuthStateChange: vi.fn().mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } }),
      },
    } as unknown as ReturnType<typeof SupabaseModule.getSupabaseClient>);

    const adminUser = makeSessionUser({
      roles: ['admin'],
      isAdmin: true,
      isActiveStudent: false,
      profile: {
        ...makeSessionUser().profile,
        email: 'koderaaz@gmail.com',
        account_status: 'active',
      },
      application: null,
    });
    const logout = vi.fn().mockResolvedValue(undefined);
    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      refreshUser: vi.fn().mockResolvedValue(adminUser),
      logout,
    } as unknown as ReturnType<typeof AuthContextModule.useAuth>);

    render(
      <MemoryRouter initialEntries={['/auth/callback?code=pkce-admin-attempt']}>
        <Routes>
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
          <Route path="/admin" element={<div>ADMIN_VIEW</div>} />
          <Route path="/dashboard" element={<div>DASHBOARD_VIEW</div>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByText(/Administrator hesabları Google ilə deyil/i),
    ).toBeInTheDocument();
    expect(logout).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('ADMIN_VIEW')).not.toBeInTheDocument();
  });

  it('AuthCallbackPage renders clear Azerbaijani messages for provider_disabled and access_denied errors', async () => {
    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      refreshUser: vi.fn(),
      logout: vi.fn(),
    } as unknown as ReturnType<typeof AuthContextModule.useAuth>);

    const first = render(
      <MemoryRouter
        initialEntries={[
          '/auth/callback?error=server_error&error_description=Unsupported+provider%3A+provider+is+not+enabled',
        ]}
      >
        <Routes>
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(
      await screen.findByText(/Google ilə giriş hazırda bu mühitin Supabase layihəsində aktivləşdirilməyib/i),
    ).toBeInTheDocument();
    first.unmount();

    render(
      <MemoryRouter initialEntries={['/auth/callback?error=access_denied']}>
        <Routes>
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(await screen.findByText(/Google ilə giriş ləğv edildi/i)).toBeInTheDocument();
  });
});
