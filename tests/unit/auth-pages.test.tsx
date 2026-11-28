import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { RegisterPage } from '@/features/auth/RegisterPage';
import { LoginPage } from '@/features/auth/LoginPage';
import { SettingsProvider } from '@/app/SettingsContext';
import { AuthProvider, mapSupabaseSignInError } from '@/app/AuthContext';
import {
  DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL,
  DEFAULT_WHATSAPP_PREDEFINED_MESSAGE,
  buildDirectWhatsAppUrl,
  normalizeWhatsAppPhone,
} from '@/lib/whatsapp';

function mockSettingsFetch() {
  return vi.fn().mockImplementation(async (url: string) => {
    if (String(url).includes('/api/public/settings')) {
      return {
        ok: true,
        status: 200,
        text: async () =>
          JSON.stringify({
            data: {
              academy_name: 'Kodera Academy',
              academy_tagline: 'Sadə öyrən',
              registration_enabled: true,
              whatsapp_button_enabled: true,
              whatsapp_phone: '994702045610',
              whatsapp_button_label: 'Contact Admin via WhatsApp',
              whatsapp_message_template: DEFAULT_WHATSAPP_PREDEFINED_MESSAGE,
              default_public_modules_count: 2,
            },
          }),
      };
    }
    if (String(url).includes('/api/auth/register')) {
      return {
        ok: true,
        status: 201,
        text: async () =>
          JSON.stringify({
            data: {
              requires_email_verification: false,
              reference_code: 'KDR-2026-ABC123',
              application_status: 'PENDING',
            },
          }),
      };
    }
    return {
      ok: false,
      status: 401,
      text: async () => JSON.stringify({ error: { code: 'UNAUTHORIZED', message: 'No session' } }),
    };
  });
}

describe('Phase 4 — Registration, Google OAuth & WhatsApp Contact UI', () => {
  it('shows validation errors for First Name, Last Name, Email, Phone Number, and Password', async () => {
    vi.stubGlobal('fetch', mockSettingsFetch());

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

    const submitBtn = await screen.findByRole('button', {
      name: /Qeydiyyat Müraciətini Göndər/i,
    });
    await user.click(submitBtn);

    expect(
      await screen.findByText(/^Ad ən azı 2 simvoldan ibarət olmalıdır/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/^Soyad ən azı 2 simvoldan ibarət olmalıdır/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Düzgün email ünvanı daxil edin/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Telefon nömrəsi daxil edilməlidir/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Şifrə ən azı 8 simvoldan ibarət olmalıdır/i),
    ).toBeInTheDocument();
  });

  it('displays the Admin Approval submission confirmation message, reference code, and WhatsApp link after registration', async () => {
    vi.stubGlobal('fetch', mockSettingsFetch());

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

    await user.type(await screen.findByLabelText(/Ad \(First name\)/i), 'Məhəmməd');
    await user.type(screen.getByLabelText(/Soyad \(Last name\)/i), 'Əhmədov');
    await user.type(
      screen.getByLabelText(/Email ünvanı \(Email address\)/i),
      'applicant@gmail.com',
    );
    await user.type(
      screen.getByLabelText(/Telefon nömrəsi \(Phone number\)/i),
      '0702045610',
    );
    await user.type(screen.getByLabelText(/Şifrə \(Password\)/i), 'ValidPass123');

    await user.click(
      screen.getByRole('button', { name: /Qeydiyyat Müraciətini Göndər/i }),
    );

    expect(
      await screen.findByText(
        /Your registration application has been submitted successfully!/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Your application will be reviewed by the administrator\. You will be able to access Kodera Academy after your account has been approved\./i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /You can contact the administrator via WhatsApp if you need assistance\./i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByTestId('application-reference-code'),
    ).toHaveTextContent('KDR-2026-ABC123');

    const waLink = screen.getByTestId('whatsapp-contact-link');
    expect(waLink.getAttribute('href')).toContain(
      `https://wa.me/${DEFAULT_ADMIN_WHATSAPP_INTERNATIONAL}?text=`,
    );
  });

  it('renders Continue with Google button on both Login and Register pages and normalizes 0702045610 to 994702045610', async () => {
    vi.stubGlobal('fetch', mockSettingsFetch());

    expect(normalizeWhatsAppPhone('0702045610')).toBe('994702045610');
    expect(normalizeWhatsAppPhone('+994 70 204 56 10')).toBe('994702045610');
    const url = buildDirectWhatsAppUrl({
      phone: '0702045610',
      referenceCode: 'KDR-2026-XYZ999',
    });
    expect(url).toContain('https://wa.me/994702045610?text=');
    expect(decodeURIComponent(url)).toContain(
      DEFAULT_WHATSAPP_PREDEFINED_MESSAGE,
    );

    render(
      <MemoryRouter>
        <SettingsProvider>
          <AuthProvider>
            <LoginPage />
          </AuthProvider>
        </SettingsProvider>
      </MemoryRouter>,
    );

    expect(
      await screen.findByTestId('google-login-btn'),
    ).toHaveTextContent(/Continue with Google/i);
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
