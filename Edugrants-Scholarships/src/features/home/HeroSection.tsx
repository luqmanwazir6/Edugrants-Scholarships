import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, CheckCircle2, FileCheck2, GraduationCap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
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
    <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left Copy */}
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-1.5 text-xs font-semibold text-[#102A43] shadow-2xs"
          >
            <GraduationCap className="h-4 w-4 text-[#1D4ED8]" />
            Dera Ismail Khan · Classes 9, 10, 11 &amp; 12
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-6 text-4xl font-extrabold leading-[1.14] tracking-tight text-[#102A43] sm:text-5xl lg:text-[52px]"
          >
            Educational Support for{' '}
            <span className="relative inline-block text-[#1D4ED8]">
              Students
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 h-1.5 w-full rounded-full bg-[#FFC928]"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.14 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg lg:mx-0"
          >
            Apply for educational scholarship support through a simple and
            transparent application process.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <Button
              variant="primary"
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
            >
              Learn More
            </Button>
          </motion.div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[#64748B] lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
              Simple Mobile-Friendly Wizard
            </span>
            <button
              type="button"
              onClick={() => navigate('/status')}
              className="cursor-pointer font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#102A43]"
            >
              Already applied? Check Status →
            </button>
          </div>
        </div>

        {/* Right Clean White Visual Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="mx-auto w-full max-w-md rounded-3xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_12px_36px_-12px_rgba(15,23,42,0.08)]"
        >
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                Quick Application Flow
              </p>
              <p className="mt-0.5 text-base font-extrabold text-[#102A43]">
                Classes 9 to 12 · D.I. Khan
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] text-[#1D4ED8]">
              <BookOpen className="h-5 w-5" />
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {[
              { step: '1', label: 'Personal & Guardian Details', state: '2 mins' },
              { step: '2', label: 'Class & Matric History + Marks %', state: 'Auto %' },
              { step: '3', label: 'Upload Required Documents', state: 'Dynamic' },
              { step: '4', label: 'Review & Fee Step (If Applicable)', state: 'Reference #' },
            ].map((row) => (
              <div
                key={row.step}
                className="flex items-center justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1D4ED8] text-xs font-bold text-white">
                    {row.step}
                  </span>
                  <span className="text-xs font-bold text-[#102A43] sm:text-sm">
                    {row.label}
                  </span>
                </div>
                <span className="rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">
                  {row.state}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 text-xs font-medium text-[#334155]">
            <FileCheck2 className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
            <span>No student account login required to apply</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
