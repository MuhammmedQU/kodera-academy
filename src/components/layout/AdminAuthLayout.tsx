import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Badge, BrandLogo } from '@/components/ui';
import { usePlatformSettings } from '@/app/SettingsContext';
import { clientEnv } from '@/lib/env';

/**
 * Dedicated minimal shell for administrator authentication routes
 * (/admin/login, /admin/forgot-password).
 *
 * Intentionally separated from PublicLayout so student navigation, registration CTAs,
 * and student WhatsApp teacher-support widgets NEVER appear on administrator auth screens.
 */
export function AdminAuthLayout() {
  const { settings } = usePlatformSettings();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF9] text-[#18181B]">
      {clientEnv.isLocalSandbox && (
        <div
          data-testid="sandbox-mode-banner"
          className="border-b border-amber-200 bg-amber-50 px-4 py-1.5 text-center text-xs font-medium text-amber-950"
        >
          Lokal Sandbox Rejimi — Yalnız lokal test mühiti (Canlı Supabase verilənlər bazası və e-poçt xidməti qoşulmayıb)
        </div>
      )}

      <header className="border-b border-zinc-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link to="/" className="shrink-0 focus-visible:rounded-xl">
              <BrandLogo name={settings.academy_name} logoUrl={settings.logo_storage_path} size="sm" />
            </Link>
            <Badge variant="amber" className="hidden sm:inline-flex">
              <ShieldCheck className="h-3 w-3" />
              İnzibati Portal
            </Badge>
          </div>

          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-[#18181B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            İctimai sayta qayıt
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {settings.academy_name}. Bütün hüquqlar qorunur.
          </p>
          <p>İnzibati İdarəetmə Portalı</p>
        </div>
      </footer>
    </div>
  );
}
