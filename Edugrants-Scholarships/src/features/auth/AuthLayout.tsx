import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/shared/BrandLogo';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFFFFF] px-4 py-12 text-[#0F172A]">
      <div className="w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <BrandLogo />
          <Link
            to="/"
            className="text-xs font-semibold text-[#1D4ED8] hover:underline"
          >
            Back Home
          </Link>
        </div>

        <div className="rounded-3xl border border-[#E2E8F0] bg-[#FFFFFF] p-7 shadow-[0_12px_36px_-12px_rgba(15,23,42,0.08)] sm:p-9">
          <div className="mb-6">
            <h1 className="text-2xl font-extrabold text-[#102A43]">{title}</h1>
            <p className="mt-1.5 text-sm text-[#334155]">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
