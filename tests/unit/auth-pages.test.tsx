import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { RegisterPage } from '@/features/auth/RegisterPage';
import { SettingsProvider } from '@/app/SettingsContext';
import { AuthProvider, mapSupabaseSignInError } from '@/app/AuthContext';

describe('Phase 4 — Registration Form Validation UI', () => {
  it('shows Azerbaijani validation errors when submitting invalid registration inputs', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        text: async () =>
          JSON.stringify({
            data: {
              academy_name: 'Kodera',
              academy_tagline: 'Sadə öyrən',
              registration_enabled: true,
              whatsapp_button_enabled: false,
              whatsapp_phone: null,
              whatsapp_button_label: 'WhatsApp ilə administratora yaz',
              whatsapp_message_template: 'Salam {{full_name}}',
              default_public_modules_count: 2,
            },
          }),
      }),
    );

    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <SettingsProvider>
          <AuthProvider>
            <RegisterPage />
          </AuthProvider>
        </SettingsProvider>
      </MemoryRouter>,
    );

    const submitBtn = await screen.findByRole('button', { name: /Müraciəti göndər/i });
    await user.click(submitBtn);

    expect(
      await screen.findByText(/Ad və soyad ən azı 2 simvoldan ibarət olmalıdır/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Düzgün email ünvanı daxil edin/i)).toBeInTheDocument();
    expect(screen.getByText(/Şifrə ən azı 8 simvoldan ibarət olmalıdır/i)).toBeInTheDocument();
  });

  it('distinguishes network/DNS, unconfirmed email, invalid API key, rate limit, and invalid credentials in Supabase login error mapping', () => {
    const netErr = mapSupabaseSignInError(
      { name: 'AuthRetryableFetchError', message: 'Failed to fetch', status: 0 },
      'admin',
    );
    expect(netErr.message).toMatch(/qoşulmaq mümkün olmadı.*VITE_SUPABASE_URL/i);

    const unconfirmedErr = mapSupabaseSignInError(
      { code: 'email_not_confirmed', message: 'Email not confirmed', status: 400 },
      'admin',
    );
    expect(unconfirmedErr.message).toMatch(/təsdiqlənməyib/i);

    const apiKeyErr = mapSupabaseSignInError(
      { message: 'Invalid API key', status: 401 },
      'admin',
    );
    expect(apiKeyErr.message).toMatch(/VITE_SUPABASE_ANON_KEY/i);

    const rateErr = mapSupabaseSignInError(
      { code: 'over_request_rate_limit', message: 'Too many requests', status: 429 },
      'admin',
    );
    expect(rateErr.message).toMatch(/Çox sayda administrator giriş cəhdi/i);

    const badCreds = mapSupabaseSignInError(
      { code: 'invalid_credentials', message: 'Invalid login credentials', status: 400 },
      'admin',
    );
    expect(badCreds.message).toBe('Email və ya şifrə yanlışdır.');
  });
});
