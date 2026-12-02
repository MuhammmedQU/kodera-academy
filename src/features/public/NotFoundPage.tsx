import { ArrowLeft, BookOpen, Compass, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { ButtonLink } from '@/components/ui';
import { useOptionalAuth } from '@/app/AuthContext';
import { getPortalZone, useOptionalPathname } from '@/lib/portalVisibility';

export function NotFoundPage() {
  const pathname = useOptionalPathname();
  const auth = useOptionalAuth();
  const viewer = auth?.user ?? null;
  const zone = getPortalZone(pathname);

  const isAdminContext = zone === 'admin' || Boolean(viewer?.isAdmin && zone !== 'student');
  const isStudentContext = zone === 'student';

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4338CA]">
        <Compass className="h-7 w-7" />
      </div>
      <p className="text-sm font-bold tracking-wider text-[#4338CA] uppercase">404</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#18181B]">
        Səhifə tapılmadı
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-zinc-600">
        Axtardığınız səhifə mövcud deyil, köçürülüb və ya giriş icazəsi tələb edir.
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {isAdminContext ? (
          <>
            <ButtonLink to="/admin" variant="secondary">
              <ShieldCheck className="h-4 w-4" />
              Admin Panelinə qayıt
            </ButtonLink>
            <ButtonLink to="/admin/courses" variant="outline">
              <BookOpen className="h-4 w-4" />
              Kurslar və CMS
            </ButtonLink>
          </>
        ) : isStudentContext ? (
          <>
            <ButtonLink to="/dashboard" variant="primary">
              <LayoutDashboard className="h-4 w-4" />
              Tələbə Panelinə qayıt
            </ButtonLink>
            <ButtonLink to="/dashboard/courses" variant="outline">
              <BookOpen className="h-4 w-4" />
              Mənim kurslarım
            </ButtonLink>
          </>
        ) : (
          <>
            <ButtonLink to="/" variant="primary">
              <ArrowLeft className="h-4 w-4" />
              Ana səhifəyə qayıt
            </ButtonLink>
            <ButtonLink to="/courses" variant="outline">
              Kurslara bax
            </ButtonLink>
          </>
        )}
      </div>
    </div>
  );
}
