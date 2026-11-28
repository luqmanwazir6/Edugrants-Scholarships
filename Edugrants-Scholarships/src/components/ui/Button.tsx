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
    'bg-[#2F80ED] text-white hover:bg-[#256FD6] active:bg-[#1E5EC0] shadow-[0_10px_25px_-8px_rgba(47,128,237,0.45)] focus-visible:ring-[#2F80ED]/40',
  secondary:
    'bg-[#14213D] text-white hover:bg-[#1E2F54] active:bg-[#0F1930] shadow-sm focus-visible:ring-[#14213D]/30',
  accent:
    'bg-[#FFC928] text-[#14213D] font-semibold hover:bg-[#F2B912] active:bg-[#E4AC0A] shadow-[0_10px_25px_-8px_rgba(255,201,40,0.5)] focus-visible:ring-[#FFC928]/50',
  outline:
    'bg-white text-[#14213D] border border-[#E5EAF2] hover:border-[#2F80ED]/40 hover:bg-[#F5F9FF] focus-visible:ring-[#2F80ED]/30',
  ghost:
    'bg-transparent text-[#64748B] hover:text-[#14213D] hover:bg-[#F5F9FF] focus-visible:ring-[#2F80ED]/30',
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
