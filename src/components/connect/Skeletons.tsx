import { Skeleton } from "@/components/ui/skeleton";

export const KpiSkeleton = ({ count = 4 }: { count?: number }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    {Array.from({ length: count }).map((_, i) => (
      <Skeleton key={i} className="h-28" />
    ))}
  </div>
);

export const RowsSkeleton = ({ rows = 6 }: { rows?: number }) => (
  <div className="flex flex-col gap-2">
    {Array.from({ length: rows }).map((_, i) => (
      <Skeleton key={i} className="h-14 w-full" />
    ))}
  </div>
);

export const CardsSkeleton = ({ count = 6 }: { count?: number }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <Skeleton key={i} className="h-40" />
    ))}
  </div>
);
