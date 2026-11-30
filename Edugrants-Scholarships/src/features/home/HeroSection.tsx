import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, CheckCircle2, FileCheck2, GraduationCap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FloatingParticles } from '@/components/shared/FloatingParticles';
import { Button } from '@/components/ui/Button';

export function HeroSection() {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/about');
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#2F80ED] via-[#69B3F0] to-[#75B8F0] pb-20 pt-12 text-white sm:pb-24 sm:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-white/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-[420px] w-[420px] rounded-full bg-[#FFC928]/20 blur-3xl"
      />

      <FloatingParticles />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.9fr]">
        {/* Left Copy */}
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-4 py-1.5 text-xs font-semibold backdrop-blur-md"
          >
            <GraduationCap className="h-4 w-4 text-[#FFC928]" />
            Dera Ismail Khan · Classes 9, 10, 11 &amp; 12
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[54px]"
          >
            Educational Support for{' '}
            <span className="relative inline-block text-[#FFC928]">
              Students
              <motion.svg
                viewBox="0 0 220 16"
                fill="none"
                className="absolute -bottom-2 left-0 w-full"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <motion.path
                  d="M4 12C64 4 152 3 216 11"
                  stroke="#FFC928"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/95 sm:text-lg lg:mx-0"
          >
            Apply for educational scholarship support through a simple and
            transparent application process.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <Button
              variant="accent"
              size="lg"
              onClick={() => navigate('/apply')}
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Start Application
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleLearnMore}
              className="border-white/60 bg-white/95 text-[#14213D] hover:bg-white"
            >
              Learn More
            </Button>
          </motion.div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-white/90 lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#FFC928]" />
              Simple Mobile-Friendly Wizard
            </span>
            <button
              type="button"
              onClick={() => navigate('/status')}
              className="cursor-pointer underline decoration-[#FFC928]/80 underline-offset-4 hover:text-[#FFC928]"
            >
              Already applied? Check Status →
            </button>
          </div>
        </div>

        {/* Right Student-Focused Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="mx-auto w-full max-w-md rounded-3xl border border-white/40 bg-white/95 p-6 text-[#14213D] shadow-[0_24px_60px_-15px_rgba(20,33,61,0.3)] backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-[#E5EAF2] pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2F80ED]">
                Quick Application Flow
              </p>
              <p className="mt-0.5 text-base font-extrabold text-[#14213D]">
                Classes 9 to 12 · D.I. Khan
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFC928]/25 text-[#9A6B00]">
              <BookOpen className="h-5 w-5" />
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {[
              { step: '1', label: 'Personal & Guardian Details', state: '2 mins' },
              { step: '2', label: 'School / College & Marks %', state: 'Auto %' },
              { step: '3', label: 'Upload Required Documents', state: 'Dynamic' },
              { step: '4', label: 'Review & Fee Step (If Applicable)', state: 'Reference #' },
            ].map((row) => (
              <div
                key={row.step}
                className="flex items-center justify-between rounded-2xl border border-[#E5EAF2] bg-[#F5F9FF]/70 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2F80ED] text-xs font-bold text-white">
                    {row.step}
                  </span>
                  <span className="text-xs font-bold text-[#14213D] sm:text-sm">
                    {row.label}
                  </span>
                </div>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#2F80ED] shadow-2xs">
                  {row.state}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#14213D] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5 text-xs">
              <FileCheck2 className="h-4 w-4 text-[#FFC928]" />
              <span>No student account login required to apply</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
