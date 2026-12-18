import { Link } from 'react-router-dom';
import smLogo from '@/assets/sm-logo.png';
import { cn } from '@/utils/cn';

interface BrandLogoProps {
  to?: string;
  size?: 'sm' | 'md';
}

export function BrandLogo({ to = '/', size = 'md' }: BrandLogoProps) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2.5 focus:outline-none"
    >
      <img
        src={smLogo}
        alt="Scholar Motive Logo"
        className={cn(
          'object-contain transition-transform duration-200 group-hover:scale-105',
          size === 'sm' ? 'h-8 w-auto' : 'h-10 w-auto',
        )}
      />
      <span
        className={cn(
          'inline-flex items-baseline gap-1 font-[var(--font-heading)] tracking-tight leading-none',
          size === 'sm' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl',
        )}
      >
        <span className="font-extrabold text-[#0B1F56]">SCHOLAR</span>
        <span className="font-medium tracking-wider text-[#1D4ED8]">MOTIVE</span>
      </span>
    </Link>
  );
}
