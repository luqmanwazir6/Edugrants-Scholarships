import type { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

type BadgeVariant = 'blue' | 'sky' | 'yellow' | 'navy' | 'success' | 'neutral' | 'danger' | 'purple';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantMap: Record<BadgeVariant, string> = {
  blue: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  sky: 'bg-[#F8FAFC] text-[#102A43] border-[#CBD5E1]',
  yellow: 'bg-[#FEF9C3] text-[#854D0E] border-[#FDE047]',
  navy: 'bg-[#F1F5F9] text-[#102A43] border-[#CBD5E1]',
  success: 'bg-emerald-50 text-[#15803D] border-emerald-200',
  neutral: 'bg-[#FFFFFF] text-[#334155] border-[#E2E8F0]',
  danger: 'bg-red-50 text-red-700 border-red-200',
  purple: 'bg-indigo-50 text-indigo-700 border-indigo-200',
};

export function Badge({ variant = 'blue', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        variantMap[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
