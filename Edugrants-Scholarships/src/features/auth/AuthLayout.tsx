import type { ReactNode } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { FloatingParticles } from '@/components/shared/FloatingParticles';

const CURRENT_YEAR = new Date().getFullYear();

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#2F80ED] via-[#5EA6F0] to-[#75B8F0] p-12 text-white lg:flex">
        <FloatingParticles />
        <div className="relative z-10">
          <BrandLogo light />
        </div>

        <div className="relative z-10 max-w-md space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3.5 py-1 text-xs font-semibold backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4 text-[#FFC928]" />
            Dera Ismail Khan · Classes 9–12 Portal (Demo)
          </span>
          <h2 className="text-4xl font-extrabold leading-tight">
            Scholarships built for D.I. Khan schools &amp; colleges.
          </h2>
          <p className="text-base text-white/90">
            Enter your Class 9–12 marks, upload required documents, and track
            scholarship verification in one organized workspace.
          </p>
          <ul className="space-y-3 text-sm text-white/95">
            {[
              'Automatic marks percentage & eligibility check',
              'D.I. Khan schools & colleges directory selection',
              'Transparent 8-step application & award tracking',
            ].map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFC928]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-xs text-white/80">
          © {CURRENT_YEAR} Scholar Motive · Dera Ismail Khan, Pakistan
        </p>
      </div>

      <div className="flex flex-col justify-center bg-[#F5F9FF] px-4 py-12 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <BrandLogo />
            <Link
              to="/"
              className="text-xs font-semibold text-[#2F80ED] hover:underline"
            >
              Back Home
            </Link>
          </div>

          <div className="rounded-3xl border border-[#E5EAF2] bg-white p-7 shadow-[0_20px_50px_-15px_rgba(20,33,61,0.1)] sm:p-9">
            <div className="mb-6">
              <h1 className="text-2xl font-extrabold text-[#14213D]">{title}</h1>
              <p className="mt-1.5 text-sm text-[#64748B]">{subtitle}</p>
            </div>
            {children}
          </div>

          <p className="mt-6 text-center text-xs text-[#64748B]">
            <Link to="/" className="font-semibold text-[#2F80ED] hover:underline">
              ← Return to Scholar Motive Homepage
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
