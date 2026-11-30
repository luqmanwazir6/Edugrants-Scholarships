import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, rightSlot, className, id, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[#102A43]"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <span className="pointer-events-none absolute left-3.5 text-[#64748B]">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'h-11 w-full rounded-xl border bg-[#FFFFFF] px-3.5 text-sm text-[#0F172A] placeholder:text-[#64748B]/70',
              'transition-all duration-150 focus:outline-none focus:ring-4',
              leftIcon ? 'pl-10' : '',
              rightSlot ? 'pr-10' : '',
              error
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15'
                : 'border-[#E2E8F0] hover:border-[#CBD5E1] focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15',
              className,
            )}
            {...props}
          />
          {rightSlot && (
            <span className="absolute right-3 flex items-center">{rightSlot}</span>
          )}
        </div>
        {error && <p className="text-xs font-medium text-red-600">{error}</p>}
        {!error && hint && <p className="text-xs text-[#64748B]">{hint}</p>}
      </div>
    );
  },
);

Input.displayName = 'Input';
