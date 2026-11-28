import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Search, Sparkles, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FloatingParticles } from '@/components/shared/FloatingParticles';
import { TrustBadge } from '@/components/shared/TrustBadge';
import { Button } from '@/components/ui/Button';

export function HeroSection() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleQuickSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/scholarships?search=${encodeURIComponent(trimmed)}` : '/scholarships');
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#2F80ED] via-[#69B3F0] to-[#75B8F0] pb-24 pt-12 text-white sm:pb-28 sm:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-white/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-[420px] w-[420px] rounded-full bg-[#FFC928]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-[#14213D]/10 blur-3xl"
      />

      <FloatingParticles />

      <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6">
        <TrustBadge />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Find Real, Verified{' '}
          <span className="relative inline-block text-[#FFC928]">
            Scholarships
            <motion.svg
              viewBox="0 0 280 18"
              fill="none"
              className="absolute -bottom-2 left-0 w-full"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.45, ease: 'easeOut' }}
            >
              <motion.path
                d="M4 13C74 4 198 3 276 12"
                stroke="#FFC928"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, delay: 0.45, ease: 'easeOut' }}
              />
            </motion.svg>
          </span>{' '}
          in D.I. Khan
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg"
        >
          A dedicated scholarship discovery, marks verification, and application
          tracking platform for Class 9, 10, 11, and 12 students across Dera Ismail
          Khan schools and colleges.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            variant="accent"
            size="lg"
            onClick={() => navigate('/scholarships')}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Browse Scholarships
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => navigate('/signup')}
            leftIcon={<Users className="h-4 w-4 text-[#2F80ED]" />}
            className="border-white/60 bg-white/95 text-[#14213D] hover:bg-white"
          >
            Student Registration
          </Button>
        </motion.div>

        {/* Quick Scholarship Search Bar */}
        <motion.form
          onSubmit={handleQuickSearch}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="mx-auto mt-10 flex max-w-2xl flex-col gap-2 rounded-3xl border border-white/40 bg-white/95 p-2 shadow-[0_24px_60px_-15px_rgba(20,33,61,0.28)] backdrop-blur-md sm:flex-row sm:items-center sm:rounded-full"
        >
          <div className="relative flex flex-1 items-center">
            <Search className="ml-4 h-5 w-5 shrink-0 text-[#64748B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by class (Class 9–12), school/college, merit or need-based..."
              aria-label="Quick scholarship search"
              className="h-11 w-full bg-transparent px-3 text-sm text-[#14213D] placeholder:text-[#94A3B8] focus:outline-none"
            />
          </div>
          <Button type="submit" size="md" className="w-full sm:w-auto">
            Search Grants
          </Button>
        </motion.form>

        {/* Class Quick Filter Pills */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {(['Class 9', 'Class 10', 'Class 11', 'Class 12'] as const).map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => navigate(`/scholarships?classLevel=${encodeURIComponent(cls)}`)}
              className="cursor-pointer rounded-full border border-white/35 bg-white/15 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-white hover:text-[#14213D]"
            >
              {cls} Scholarships
            </button>
          ))}
        </div>

        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-4 rounded-2xl border border-white/25 bg-white/15 px-6 py-4 backdrop-blur-md sm:grid-cols-4"
        >
          {[
            { value: 'Classes 9–12', label: 'Matric & Inter Focus' },
            { value: 'D.I. Khan', label: 'City & Tehsil Campuses' },
            { value: 'Marks %', label: 'Auto Percentage Check' },
            { value: '8-Step', label: 'Transparent Review' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-lg font-extrabold text-white sm:text-xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-white/85">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-white/90">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#FFC928]" />
            Configurable Marks &amp; Eligibility Rules
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-[#FFC928]" />
            Per-Scholarship Document Checklists
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#FFC928]" />
            Admin Verification &amp; Award Tracking
          </span>
        </div>
      </div>
    </section>
  );
}
