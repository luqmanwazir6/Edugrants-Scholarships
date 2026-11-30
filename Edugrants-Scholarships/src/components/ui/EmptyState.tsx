import type { ReactNode } from 'react';
import { SearchX } from 'lucide-react';
import { cn } from '@/utils/cn';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E2E8F0] bg-[#FFFFFF] px-6 py-14 text-center',
        className,
      )}
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] text-[#1D4ED8]">
        {icon ?? <SearchX className="h-7 w-7" />}
      </div>
      <h3 className="text-lg font-bold text-[#102A43]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#334155]">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
