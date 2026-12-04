import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import type { AuthSessionUser, PublicExercise } from '@shared/types/domain';
import * as AuthContextModule from '@/app/AuthContext';
import { AuthProvider } from '@/app/AuthContext';
import { SettingsProvider } from '@/app/SettingsContext';
import { WhatsAppSupportProvider } from '@/app/WhatsAppSupportContext';
import { App } from '@/App';
import { FloatingWhatsAppButton } from '@/components/support/FloatingWhatsAppButton';
import {
  LessonTeacherSupportCard,
  WhatsAppSupportButton,
} from '@/components/support/WhatsAppSupportButton';
import { ExerciseBlock } from '@/features/lessons/ExerciseBlock';
import { AboutPage } from '@/features/public/AboutPage';
import { HomePage } from '@/features/public/HomePage';
import { NotFoundPage } from '@/features/public/NotFoundPage';
import {
  getDocumentTitle,
  getPortalZone,
  getViewerUiRole,
  shouldShowContextualTeacherSupport,
  shouldShowFloatingWhatsAppSupport,
  shouldShowPublicRegistrationCta,
} from '@/lib/portalVisibility';

const ADMIN_USER: AuthSessionUser = {
  profile: {
    id: 'admin-1',
    email: 'koderaaz@gmail.com',
    full_name: 'Kodera Admin',
    phone: null,
    learning_goals: null,
    avatar_url: null,
    preferred_locale: 'az',
    account_status: 'active',
    archived_at: null,
    created_at: '2026-11-23T12:00:00.000Z',
    updated_at: '2026-11-23T12:00:00.000Z',
  },
  roles: ['admin'],
  isAdmin: true,
  isActiveStudent: false,
  application: null,
};

const ACTIVE_STUDENT_USER: AuthSessionUser = {
  profile: {
    id: 'stu-1',
    email: 'student@kodera.local',
    full_name: 'Aysel Məmmədova',
    phone: '+994702045610',
    learning_goals: 'Python öyrənmək',
    avatar_url: null,
    preferred_locale: 'az',
    account_status: 'active',
    archived_at: null,
    created_at: '2026-11-23T12:00:00.000Z',
    updated_at: '2026-11-23T12:00:00.000Z',
  },
  roles: ['student'],
  isAdmin: false,
  isActiveStudent: true,
  application: {
    id: 'app-1',
    user_id: 'stu-1',
    reference_code: 'KDR-2026-STU001',
    status: 'approved',
    submitted_at: '2026-11-23T12:00:00.000Z',
    reviewed_by: 'admin-1',
    reviewed_at: '2026-11-23T12:05:00.000Z',
    rejection_reason: null,
    created_at: '2026-11-23T12:00:00.000Z',
    updated_at: '2026-11-23T12:05:00.000Z',
  },
};

const PENDING_APPLICANT_USER: AuthSessionUser = {
  ...ACTIVE_STUDENT_USER,
  profile: { ...ACTIVE_STUDENT_USER.profile, id: 'app-user', account_status: 'pending' },
  isActiveStudent: false,
  application: { ...ACTIVE_STUDENT_USER.application!, status: 'pending' },
};

const SAMPLE_EXERCISE: PublicExercise = {
  id: 'ex-vis-1',
  lesson_id: 'les-1',
  locale: 'az',
  title: 'İlk print məşqi',
  instructions: 'Ekrana Salam yazın.',
  programming_language: 'python',
  starter_code: 'print("Salam")',
  hints: [],
  execution_mode: 'pyodide_worker',
  time_limit_ms: 3000,
  max_output_chars: 5000,
  test_cases: [],
};

describe('Global Role-Based & Route-Aware UI Visibility Rules', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  describe('Pure centralized visibility helpers (portalVisibility.ts)', () => {
    it('classifies portal zones and viewer UI roles accurately', () => {
      expect(getPortalZone('/')).toBe('public');
      expect(getPortalZone('/courses/python-esaslari')).toBe('public');
      expect(getPortalZone('/dashboard')).toBe('student');
      expect(getPortalZone('/dashboard/lab')).toBe('student');
      expect(getPortalZone('/dashboard/projects')).toBe('student');
      expect(getPortalZone('/dashboard/projects/calculator')).toBe('student');
      expect(getPortalZone('/dashboard/courses/python-esaslari')).toBe('student');
      expect(getPortalZone('/admin')).toBe('admin');
      expect(getPortalZone('/admin/login')).toBe('admin');
      expect(getPortalZone('/admin/forgot-password')).toBe('admin');
      expect(getPortalZone('/admin/lessons/123/editor')).toBe('admin');

      expect(getViewerUiRole(null)).toBe('guest');
      expect(getViewerUiRole(PENDING_APPLICANT_USER)).toBe('applicant');
      expect(getViewerUiRole(ACTIVE_STUDENT_USER)).toBe('student');
      expect(getViewerUiRole(ADMIN_USER)).toBe('admin');
    });

    it('NEVER permits floating or contextual WhatsApp support on any /admin/* route or for admin users', () => {
      const adminPaths = [
        '/admin',
        '/admin/login',
        '/admin/forgot-password',
        '/admin/students',
        '/admin/courses',
        '/admin/lessons/abc/editor',
        '/admin/settings',
      ];
      for (const p of adminPaths) {
        for (const u of [null, PENDING_APPLICANT_USER, ACTIVE_STUDENT_USER, ADMIN_USER]) {
          expect(shouldShowFloatingWhatsAppSupport(p, u)).toBe(false);
          expect(shouldShowContextualTeacherSupport(p, u)).toBe(false);
        }
      }

      // Authenticated admin must NEVER see student teacher-support buttons even on public pages
      const publicAndStudentPaths = [
        '/',
        '/courses',
        '/courses/python-esaslari',
        '/courses/python-esaslari/lessons/proqramlasdirma-nedir',
        '/about',
        '/dashboard',
      ];
      for (const p of publicAndStudentPaths) {
        expect(shouldShowFloatingWhatsAppSupport(p, ADMIN_USER)).toBe(false);
        expect(shouldShowContextualTeacherSupport(p, ADMIN_USER)).toBe(false);
      }
    });

    it('permits floating and contextual WhatsApp support on public and student routes for visitors, applicants, and students', () => {
      const allowedPublic = [
        '/',
        '/courses',
        '/courses/python-esaslari',
        '/courses/python-esaslari/lessons/proqramlasdirma-nedir',
        '/register',
        '/login',
        '/application-status',
        '/about',
      ];
      for (const p of allowedPublic) {
        expect(shouldShowFloatingWhatsAppSupport(p, null)).toBe(true);
        expect(shouldShowFloatingWhatsAppSupport(p, PENDING_APPLICANT_USER)).toBe(true);
        expect(shouldShowFloatingWhatsAppSupport(p, ACTIVE_STUDENT_USER)).toBe(true);
        expect(shouldShowContextualTeacherSupport(p, null)).toBe(true);
        expect(shouldShowContextualTeacherSupport(p, ACTIVE_STUDENT_USER)).toBe(true);
      }

      expect(shouldShowFloatingWhatsAppSupport('/dashboard', ACTIVE_STUDENT_USER)).toBe(true);
      expect(shouldShowFloatingWhatsAppSupport('/dashboard/lab', ACTIVE_STUDENT_USER)).toBe(true);
      expect(shouldShowFloatingWhatsAppSupport('/dashboard/lab', ADMIN_USER)).toBe(false);
      expect(shouldShowFloatingWhatsAppSupport('/dashboard/projects', ACTIVE_STUDENT_USER)).toBe(
        true,
      );
      expect(shouldShowFloatingWhatsAppSupport('/dashboard/projects', ADMIN_USER)).toBe(false);
      expect(
        shouldShowFloatingWhatsAppSupport(
          '/dashboard/courses/python-esaslari/lessons/ilk-python-kodu-print',
          ACTIVE_STUDENT_USER,
        ),
      ).toBe(true);
      expect(shouldShowFloatingWhatsAppSupport('/auth/callback', null)).toBe(false);
      expect(shouldShowFloatingWhatsAppSupport('/reset-password', null)).toBe(false);
    });

    it('restricts public registration CTAs to guests on non-admin routes and sets accurate portal titles', () => {
      expect(shouldShowPublicRegistrationCta('/', null, true)).toBe(true);
      expect(shouldShowPublicRegistrationCta('/', null, false)).toBe(false);
      expect(shouldShowPublicRegistrationCta('/', ACTIVE_STUDENT_USER, true)).toBe(false);
      expect(shouldShowPublicRegistrationCta('/', PENDING_APPLICANT_USER, true)).toBe(false);
      expect(shouldShowPublicRegistrationCta('/', ADMIN_USER, true)).toBe(false);
      expect(shouldShowPublicRegistrationCta('/admin/login', null, true)).toBe(false);

      expect(getDocumentTitle('/admin/login')).toContain('Administrator Girişi');
      expect(getDocumentTitle('/admin/forgot-password')).toContain('Administrator Şifrə Bərpası');
      expect(getDocumentTitle('/admin/students')).toContain('Admin Paneli');
      expect(getDocumentTitle('/dashboard/lab')).toContain('Praktika Laboratoriyası');
      expect(getDocumentTitle('/dashboard/projects')).toContain('Layihələr və Praktika');
      expect(getDocumentTitle('/dashboard')).toContain('Tələbə Paneli');
      expect(getDocumentTitle('/')).toContain('Kodera Academy');
    });
  });

  describe('Component & route-level portal isolation', () => {
    function stubPublicApi() {
      vi.stubGlobal(
        'fetch',
        vi.fn().mockImplementation(async (url: string) => {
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
                    whatsapp_button_label: 'WhatsApp',
                    whatsapp_message_template: 'Salam',
                    default_public_modules_count: 2,
                  },
                }),
            };
          }
          if (String(url).includes('/api/public/courses')) {
            return { ok: true, status: 200, text: async () => JSON.stringify({ data: [] }) };
          }
          return {
            ok: false,
            status: 401,
            text: async () => JSON.stringify({ error: { code: 'UNAUTHORIZED', message: 'No session' } }),
          };
        }),
      );
    }

    it('omits floating WhatsApp button, footer WhatsApp link, and student nav on /admin/login and /admin/forgot-password', async () => {
      stubPublicApi();

      const { container, unmount } = render(
        <MemoryRouter initialEntries={['/admin/login']}>
          <SettingsProvider>
            <AuthProvider>
              <App />
            </AuthProvider>
          </SettingsProvider>
        </MemoryRouter>,
      );

      expect(
        await screen.findByRole('heading', { name: /Administrator Girişi/i }),
      ).toBeInTheDocument();
      expect(screen.queryByTestId('floating-whatsapp-support-btn')).not.toBeInTheDocument();
      expect(screen.queryByTestId('footer-whatsapp-support-link')).not.toBeInTheDocument();
      expect(container.querySelectorAll('a[href*="wa.me"]')).toHaveLength(0);
      expect(screen.getByRole('link', { name: /Şifrəni unutmusunuz/i })).toHaveAttribute(
        'href',
        '/admin/forgot-password',
      );
      unmount();

      const forgotRender = render(
        <MemoryRouter initialEntries={['/admin/forgot-password']}>
          <SettingsProvider>
            <AuthProvider>
              <App />
            </AuthProvider>
          </SettingsProvider>
        </MemoryRouter>,
      );

      expect(
        await screen.findByRole('heading', { name: /Administrator şifrəsinin bərpası/i }),
      ).toBeInTheDocument();
      expect(screen.queryByTestId('floating-whatsapp-support-btn')).not.toBeInTheDocument();
      expect(forgotRender.container.querySelectorAll('a[href*="wa.me"]')).toHaveLength(0);
      expect(screen.getByRole('link', { name: /Administrator girişinə qayıt/i })).toHaveAttribute(
        'href',
        '/admin/login',
      );
    });

    it('renders floating WhatsApp button on public homepage for visitors', async () => {
      stubPublicApi();

      render(
        <MemoryRouter initialEntries={['/']}>
          <SettingsProvider>
            <AuthProvider>
              <App />
            </AuthProvider>
          </SettingsProvider>
        </MemoryRouter>,
      );

      expect(
        await screen.findByRole('heading', { name: /Proqramlaşdırmanı sıfırdan/i }),
      ).toBeInTheDocument();
      const floating = screen.getByTestId('floating-whatsapp-support-btn');
      expect(floating).toHaveAttribute('href', expect.stringContaining('https://wa.me/994702045610?text='));
    });

    it('hides floating, lesson, and exercise WhatsApp support buttons inside Admin Lesson Editor preview and for signed-in Admins', () => {
      vi.spyOn(AuthContextModule, 'useOptionalAuth').mockReturnValue({
        user: ADMIN_USER,
      } as ReturnType<typeof AuthContextModule.useOptionalAuth>);

      const { container } = render(
        <MemoryRouter initialEntries={['/admin/lessons/les-1/editor']}>
          <WhatsAppSupportProvider>
            <FloatingWhatsAppButton />
            <WhatsAppSupportButton
              courseTitle="Python"
              lessonTitle="1.1 Giriş"
              testId="lesson-wa"
            />
            <LessonTeacherSupportCard courseTitle="Python" lessonTitle="1.1 Giriş" />
            <ExerciseBlock
              exercise={SAMPLE_EXERCISE}
              courseTitle="Python"
              lessonTitle="1.1 Giriş"
              canSaveAttempt={false}
            />
          </WhatsAppSupportProvider>
        </MemoryRouter>,
      );

      expect(screen.queryByTestId('floating-whatsapp-support-btn')).not.toBeInTheDocument();
      expect(screen.queryByTestId('lesson-wa')).not.toBeInTheDocument();
      expect(screen.queryByTestId('lesson-whatsapp-support-card')).not.toBeInTheDocument();
      expect(
        screen.queryByTestId(`exercise-whatsapp-support-${SAMPLE_EXERCISE.id}`),
      ).not.toBeInTheDocument();
      expect(container.querySelectorAll('a[href*="wa.me"]')).toHaveLength(0);
    });

    it('renders portal-appropriate 404 navigation links for Admin, Student, and Public routes', () => {
      vi.spyOn(AuthContextModule, 'useOptionalAuth').mockReturnValue({
        user: ADMIN_USER,
      } as ReturnType<typeof AuthContextModule.useOptionalAuth>);
      const admin404 = render(
        <MemoryRouter initialEntries={['/admin/unknown-tool']}>
          <NotFoundPage />
        </MemoryRouter>,
      );
      expect(screen.getByRole('link', { name: /Admin Panelinə qayıt/i })).toHaveAttribute(
        'href',
        '/admin',
      );
      expect(screen.queryByRole('link', { name: /Ana səhifəyə qayıt/i })).not.toBeInTheDocument();
      admin404.unmount();

      vi.spyOn(AuthContextModule, 'useOptionalAuth').mockReturnValue({
        user: ACTIVE_STUDENT_USER,
      } as ReturnType<typeof AuthContextModule.useOptionalAuth>);
      const student404 = render(
        <MemoryRouter initialEntries={['/dashboard/unknown-page']}>
          <NotFoundPage />
        </MemoryRouter>,
      );
      expect(screen.getByRole('link', { name: /Tələbə Panelinə qayıt/i })).toHaveAttribute(
        'href',
        '/dashboard',
      );
      expect(screen.queryByRole('link', { name: /Admin Panelinə qayıt/i })).not.toBeInTheDocument();
      student404.unmount();

      vi.spyOn(AuthContextModule, 'useOptionalAuth').mockReturnValue({
        user: null,
      } as ReturnType<typeof AuthContextModule.useOptionalAuth>);
      render(
        <MemoryRouter initialEntries={['/unknown-public']}>
          <NotFoundPage />
        </MemoryRouter>,
      );
      expect(screen.getByRole('link', { name: /Ana səhifəyə qayıt/i })).toHaveAttribute('href', '/');
    });

    it('hides student registration CTA on HomePage and AboutPage for signed-in Admins and Students', async () => {
      stubPublicApi();

      vi.spyOn(AuthContextModule, 'useOptionalAuth').mockReturnValue({
        user: ADMIN_USER,
      } as ReturnType<typeof AuthContextModule.useOptionalAuth>);
      const adminHome = render(
        <MemoryRouter initialEntries={['/']}>
          <SettingsProvider>
            <HomePage />
            <AboutPage />
          </SettingsProvider>
        </MemoryRouter>,
      );
      expect(await screen.findAllByRole('link', { name: /Admin Panelinə keç/i })).toHaveLength(2);
      expect(screen.queryByRole('link', { name: /Müraciət et/i })).not.toBeInTheDocument();
      adminHome.unmount();

      vi.spyOn(AuthContextModule, 'useOptionalAuth').mockReturnValue({
        user: ACTIVE_STUDENT_USER,
      } as ReturnType<typeof AuthContextModule.useOptionalAuth>);
      render(
        <MemoryRouter initialEntries={['/']}>
          <SettingsProvider>
            <HomePage />
            <AboutPage />
          </SettingsProvider>
        </MemoryRouter>,
      );
      expect(await screen.findAllByRole('link', { name: /Tələbə Panelinə keç/i })).toHaveLength(2);
      expect(screen.queryByRole('link', { name: /Müraciət et/i })).not.toBeInTheDocument();
    });
  });
});
