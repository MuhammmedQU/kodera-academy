import { cn } from '@/lib/cn';

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-xl bg-zinc-200/80', className)}
    />
  );
}

export function SkeletonCardGrid({ count = 8 }: { count?: number }) {
  return (
    <div
      role="status"
      aria-label="Məlumatlar yüklənir..."
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-2xs space-y-3"
        >
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-3 w-40" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonListRows({ rows = 4 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Siyahı yüklənir..." className="space-y-3">
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-white p-5 sm:flex-row sm:items-center"
        >
          <div className="space-y-2 flex-1">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-3.5 w-64" />
            <Skeleton className="h-3 w-36" />
          </div>
          <Skeleton className="h-9 w-28" />
        </div>
      ))}
    </div>
  );
}
