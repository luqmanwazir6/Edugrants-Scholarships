import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

interface BrandLogoProps {
  to?: string;
  light?: boolean;
  size?: 'sm' | 'md';
}

export function BrandLogo({ to = '/', light = false, size = 'md' }: BrandLogoProps) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 focus:outline-none group"
    >
      <span
        className={cn(
          'flex items-center justify-center rounded-xl bg-gradient-to-br from-[#2F80ED] to-[#69B3F0] text-white shadow-[0_6px_16px_-4px_rgba(47,128,237,0.45)] transition-transform duration-200 group-hover:scale-105',
          size === 'sm' ? 'h-8 w-8' : 'h-9 w-9',
        )}
      >
        <GraduationCap className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />
      </span>
      <span
        className={cn(
          'font-bold tracking-tight font-[var(--font-heading)]',
          size === 'sm' ? 'text-lg' : 'text-xl',
          light ? 'text-white' : 'text-[#14213D]',
        )}
      >
        Scholar{' '}
        <span className={light ? 'text-[#FFC928]' : 'text-[#2F80ED]'}>Motive</span>
      </span>
    </Link>
  );
}
