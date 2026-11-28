import { cn } from '@/utils/cn';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-xl bg-gradient-to-r from-[#E5EAF2]/70 via-[#F5F9FF] to-[#E5EAF2]/70',
        className,
      )}
    />
  );
}

export function ScholarshipCardSkeleton() {
  return (
    <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <Skeleton className="h-6 w-24 rounded-full" />
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
      <Skeleton className="mt-4 h-6 w-4/5" />
      <Skeleton className="mt-2 h-4 w-1/2" />
      <div className="mt-4 flex gap-2">
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-[#E5EAF2] pt-4">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-9 w-28 rounded-full" />
      </div>
    </div>
  );
}
