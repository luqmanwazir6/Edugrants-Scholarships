import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pill?: boolean;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#1D4ED8] text-white hover:bg-[#1E40AF] active:bg-[#1E3A8A] shadow-sm focus-visible:ring-[#1D4ED8]/30',
  secondary:
    'bg-[#102A43] text-white hover:bg-[#0F172A] active:bg-[#0B1120] shadow-sm focus-visible:ring-[#102A43]/30',
  accent:
    'bg-[#FFC928] text-[#102A43] font-semibold hover:bg-[#F2B912] active:bg-[#E4AC0A] shadow-sm focus-visible:ring-[#FFC928]/40',
  outline:
    'bg-[#FFFFFF] text-[#102A43] border border-[#E2E8F0] hover:border-[#1D4ED8]/50 hover:bg-[#F8FAFC] focus-visible:ring-[#1D4ED8]/25',
  ghost:
    'bg-transparent text-[#334155] hover:text-[#102A43] hover:bg-[#F8FAFC] focus-visible:ring-[#1D4ED8]/25',
  danger:
    'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 focus-visible:ring-red-500/30',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-7 text-base gap-2.5',
};

export function Button({
  variant = 'primary',
  size = 'md',
  pill = true,
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  disabled,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer select-none',
        'focus-visible:outline-none focus-visible:ring-4',
        'disabled:opacity-55 disabled:pointer-events-none',
        'hover:-translate-y-0.5 active:translate-y-0',
        pill ? 'rounded-full' : 'rounded-xl',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
}
