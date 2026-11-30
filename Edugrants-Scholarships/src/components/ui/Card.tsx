import type { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const padMap = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export function Card({
  hoverable = false,
  padding = 'md',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-[0_6px_20px_-8px_rgba(15,23,42,0.06)]',
        hoverable &&
          'transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/40 hover:shadow-[0_12px_28px_-10px_rgba(29,78,216,0.12)]',
        padMap[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
