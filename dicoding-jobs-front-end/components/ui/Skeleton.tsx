type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse rounded-md bg-[#E8E8E8] ${className}`}
      aria-hidden
    />
  );
}

export function JobCardSkeleton() {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-[#E5E5E5] bg-white px-3 py-3 sm:gap-5 sm:px-5 sm:py-4">
      <Skeleton className="h-10 w-14 shrink-0 self-center sm:h-12 sm:w-16" />
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0 space-y-3">
          <Skeleton className="h-5 w-2/3 max-w-xs" />
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-3.5 w-20" />
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-3.5 w-32" />
          </div>
        </div>
        <div className="shrink-0 space-y-2 sm:pt-0.5">
          <Skeleton className="h-3 w-36 sm:ml-auto sm:w-28" />
          <Skeleton className="h-3 w-40 sm:ml-auto sm:w-32" />
        </div>
      </div>
    </div>
  );
}

export function JobCardSkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className="flex flex-col gap-3" role="status" aria-label="Memuat lowongan">
      {Array.from({ length: count }, (_, i) => (
        <JobCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function DashboardCardSkeleton() {
  return (
    <div className="rounded-lg border border-[#E5E5E5] bg-white px-3 py-4 sm:px-5 sm:py-5">
      <div className="flex gap-3 sm:gap-4">
        <Skeleton className="h-12 w-12 shrink-0 rounded sm:h-16 sm:w-16" />
        <div className="min-w-0 flex-1 space-y-3">
          <Skeleton className="h-5 w-3/4 max-w-sm sm:w-1/2" />
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <Skeleton className="h-3.5 w-28 sm:w-32" />
            <Skeleton className="h-3.5 w-32 sm:w-36" />
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Skeleton className="h-8 w-16 rounded" />
            <Skeleton className="h-8 w-16 rounded" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function DashboardCardSkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className="flex flex-col gap-3" role="status" aria-label="Memuat lowongan">
      {Array.from({ length: count }, (_, i) => (
        <DashboardCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function VacancyDetailSkeleton() {
  return (
    <div className="py-8 sm:py-10 md:py-12" role="status" aria-label="Memuat detail lowongan">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Skeleton className="h-14 w-14 shrink-0 rounded-md sm:h-18 sm:w-18" />
          <div className="min-w-0 space-y-3 pt-1">
            <Skeleton className="h-7 w-full max-w-md sm:h-9 sm:w-72" />
            <Skeleton className="h-4 w-40 sm:w-48" />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>

      <hr className="mt-5 border-border" />

      <div className="mx-auto mt-5 max-w-3xl px-4 md:px-6">
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-7 w-24 rounded-full" />
          <Skeleton className="h-7 w-20 rounded-full" />
        </div>

        <div className="mt-8 space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/5" />
        </div>

        <div className="mt-10 space-y-4">
          <Skeleton className="h-6 w-40 sm:w-48" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-4 w-28" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function VacancyFormSkeleton() {
  return (
    <div
      className="mx-auto max-w-3xl space-y-7 px-4 py-8 sm:py-10 md:px-6"
      role="status"
      aria-label="Memuat formulir"
    >
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="space-y-2">
          <Skeleton className="h-4 w-28 sm:w-32" />
          <Skeleton className="h-11 w-full rounded-lg" />
        </div>
      ))}
      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <Skeleton className="h-11 w-full rounded-lg sm:w-36" />
        <Skeleton className="h-11 w-full rounded-lg sm:w-24" />
      </div>
    </div>
  );
}
