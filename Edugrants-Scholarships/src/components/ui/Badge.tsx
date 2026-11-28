import type { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

type BadgeVariant = 'blue' | 'sky' | 'yellow' | 'navy' | 'success' | 'neutral' | 'danger' | 'purple';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantMap: Record<BadgeVariant, string> = {
  blue: 'bg-[#2F80ED]/10 text-[#2F80ED] border-[#2F80ED]/20',
  sky: 'bg-[#69B3F0]/15 text-[#1B6EC2] border-[#69B3F0]/30',
  yellow: 'bg-[#FFC928]/20 text-[#9A6B00] border-[#FFC928]/40',
  navy: 'bg-[#14213D]/10 text-[#14213D] border-[#14213D]/15',
  success: 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20',
  neutral: 'bg-[#F5F9FF] text-[#64748B] border-[#E5EAF2]',
  danger: 'bg-red-50 text-red-600 border-red-200',
  purple: 'bg-purple-50 text-purple-700 border-purple-200',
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
