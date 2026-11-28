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
        'rounded-2xl border border-[#E5EAF2] bg-white shadow-[0_10px_30px_-14px_rgba(20,33,61,0.08)]',
        hoverable &&
          'transition-all duration-300 hover:-translate-y-1 hover:border-[#69B3F0]/60 hover:shadow-[0_18px_40px_-14px_rgba(47,128,237,0.18)]',
        padMap[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
