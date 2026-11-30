import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

interface BrandLogoProps {
  to?: string;
  size?: 'sm' | 'md';
}

export function BrandLogo({ to = '/', size = 'md' }: BrandLogoProps) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 focus:outline-none group"
    >
      <span
        className={cn(
          'flex items-center justify-center rounded-xl bg-[#1D4ED8] text-white shadow-sm transition-transform duration-200 group-hover:scale-105',
          size === 'sm' ? 'h-8 w-8' : 'h-9 w-9',
        )}
      >
        <GraduationCap className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />
      </span>
      <span
        className={cn(
          'font-bold tracking-tight font-[var(--font-heading)] text-[#102A43]',
          size === 'sm' ? 'text-lg' : 'text-xl',
        )}
      >
        Scholar <span className="text-[#1D4ED8]">Motive</span>
      </span>
    </Link>
  );
}
