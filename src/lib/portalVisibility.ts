import { useContext } from 'react';
import { UNSAFE_LocationContext } from 'react-router-dom';
import type { AuthSessionUser } from '@shared/types/domain';

export type PortalZone = 'admin' | 'student' | 'public';
export type ViewerUiRole = 'guest' | 'applicant' | 'student' | 'admin';

function normalizePathname(pathname?: string | null): string {
  const raw = (pathname ?? '/').trim().toLowerCase();
  if (!raw) return '/';
  return raw.length > 1 ? raw.replace(/\/+$/, '') : raw;
}

/**
 * Classifies any route path into its portal zone:
 * - 'admin': /admin and all /admin/* routes (including /admin/login, /admin/forgot-password, dashboard & CMS)
 * - 'student': /dashboard and all /dashboard/* routes
 * - 'public': public website & prospective-student routes
 */
export function getPortalZone(pathname: string): PortalZone {
  const normalized = normalizePathname(pathname);
  if (normalized === '/admin' || normalized.startsWith('/admin/')) {
    return 'admin';
  }
  if (normalized === '/dashboard' || normalized.startsWith('/dashboard/')) {
    return 'student';
  }
  return 'public';
}

export function isAdminRoute(pathname: string): boolean {
  return getPortalZone(pathname) === 'admin';
}

export function isStudentRoute(pathname: string): boolean {
  return getPortalZone(pathname) === 'student';
}

/**
 * Maps an authenticated session user to a UI presentation role.
 *
 * SECURITY NOTE:
 * Frontend UI visibility rules are strictly for user experience and portal clarity.
 * They NEVER replace server-side JWT verification, role checks, or Supabase RLS policies.
 */
export function getViewerUiRole(user: AuthSessionUser | null | undefined): ViewerUiRole {
  if (!user) return 'guest';
  if (user.isAdmin) return 'admin';
  if (
    user.isActiveStudent &&
    user.profile.account_status === 'active' &&
    user.application?.status === 'approved'
  ) {
    return 'student';
  }
  return 'applicant';
}

/**
 * Centralized visibility rule for the floating WhatsApp teacher-support widget
 * and public footer teacher-support contact line.
 *
 * Rules:
 * 1. NEVER shown on any /admin or /admin/* route (including /admin/login & /admin/forgot-password).
 * 2. NEVER shown to authenticated administrators/teachers on any route.
 * 3. Hidden on transient auth token callback/recovery views (/auth/callback, /reset-password).
 * 4. Shown on public pages (homepage, courses, public lessons, registration, login, status)
 *    and throughout the student portal (/dashboard/*) for students, applicants, and visitors.
 */
export function shouldShowFloatingWhatsAppSupport(
  pathname: string,
  user: AuthSessionUser | null | undefined,
): boolean {
  const normalized = normalizePathname(pathname);
  if (isAdminRoute(normalized)) return false;
  if (getViewerUiRole(user) === 'admin') return false;
  if (normalized === '/auth/callback' || normalized === '/reset-password') {
    return false;
  }
  return true;
}

/**
 * Centralized visibility rule for contextual lesson & exercise WhatsApp teacher-support buttons.
 *
 * Rules:
 * 1. NEVER shown on any /admin/* route (including Admin Lesson Editor live preview).
 * 2. NEVER shown to authenticated administrators/teachers (even when previewing public lessons).
 * 3. Shown beside lessons and exercises for public visitors, applicants, and students.
 */
export function shouldShowContextualTeacherSupport(
  pathname: string,
  user: AuthSessionUser | null | undefined,
): boolean {
  if (isAdminRoute(pathname)) return false;
  if (getViewerUiRole(user) === 'admin') return false;
  return true;
}

/**
 * Centralized visibility rule for student registration CTAs ("Müraciət et" / "Qeydiyyat").
 * Only shown to unauthenticated public visitors when registration is enabled,
 * and never on /admin/* routes or to already signed-in students/admins.
 */
export function shouldShowPublicRegistrationCta(
  pathname: string,
  user: AuthSessionUser | null | undefined,
  registrationEnabled: boolean,
): boolean {
  if (!registrationEnabled) return false;
  if (isAdminRoute(pathname)) return false;
  return getViewerUiRole(user) === 'guest';
}

/**
 * Computes a clean, portal-accurate browser document title for the current route.
 */
export function getDocumentTitle(pathname: string, academyName = 'Kodera Academy'): string {
  const normalized = normalizePathname(pathname);
  const brand = academyName.trim() || 'Kodera Academy';

  if (normalized === '/admin/login') return `Administrator Girişi — ${brand}`;
  if (normalized === '/admin/forgot-password') return `Administrator Şifrə Bərpası — ${brand}`;
  if (normalized === '/admin' || normalized.startsWith('/admin/')) {
    return `Admin Paneli — ${brand}`;
  }
  if (normalized === '/dashboard/lab' || normalized.startsWith('/dashboard/lab/')) {
    return `Praktika Laboratoriyası — ${brand}`;
  }
  if (normalized === '/dashboard/projects' || normalized.startsWith('/dashboard/projects/')) {
    return `Layihələr və Praktika — ${brand}`;
  }
  if (normalized === '/dashboard' || normalized.startsWith('/dashboard/')) {
    return `Tələbə Paneli — ${brand}`;
  }
  if (normalized === '/login') return `Tələbə Girişi — ${brand}`;
  if (normalized === '/register') return `Qeydiyyat Müraciəti — ${brand}`;
  if (normalized === '/application-status' || normalized === '/pending-approval') {
    return `Müraciət Statusu — ${brand}`;
  }
  if (normalized === '/courses' || normalized.startsWith('/courses/')) {
    return `Kurslar — ${brand}`;
  }
  if (normalized === '/about') return `Akademiya Haqqında — ${brand}`;
  return `${brand} — Proqramlaşdırma Təhsil Platforması`;
}

/**
 * Safely resolves the active route pathname inside React Router (reacting to navigation)
 * while degrading gracefully in isolated component tests rendered outside a Router.
 */
export function useOptionalPathname(): string {
  const routerLocationCtx = useContext(UNSAFE_LocationContext);
  if (routerLocationCtx?.location?.pathname) {
    return routerLocationCtx.location.pathname;
  }
  if (typeof window !== 'undefined' && window.location?.pathname) {
    return window.location.pathname;
  }
  return '/';
}
