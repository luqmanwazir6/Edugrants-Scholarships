import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  FileSearch,
  GraduationCap,
  Layers,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { ClassLevel } from '@/types/scholarship';

const bentoClasses: Array<{
  title: string;
  sub: string;
  classLevel: ClassLevel;
  icon: typeof BookOpen;
}> = [
  {
    title: 'Class 9 (Matric I)',
    sub: 'Books & Fee Support',
    classLevel: 'Class 9',
    icon: BookOpen,
  },
  {
    title: 'Class 10 (Matric II)',
    sub: 'Board Exam Grants',
    classLevel: 'Class 10',
    icon: Layers,
  },
  {
    title: '1st Year (Class 11)',
    sub: 'FSc, ICS, FA Merit',
    classLevel: 'Class 11',
    icon: GraduationCap,
  },
  {
    title: '2nd Year (Class 12)',
    sub: 'Intermediate Support',
    classLevel: 'Class 12',
    icon: Award,
  },
];

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="bg-[#FFFFFF] px-3 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-[#DCE7F9] bg-gradient-to-br from-[#F8FBFF] via-[#FFFFFF] to-[#ECF3FF] p-6 shadow-[0_20px_60px_-24px_rgba(11,31,86,0.12)] sm:p-10 lg:p-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Left Copy */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1D4ED8] sm:text-xs"
            >
              SCHOLAR MOTIVE · DERA ISMAIL KHAN
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="mt-4 font-[var(--font-heading)] text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-5xl lg:text-[54px]"
            >
              Empowering bright students from{' '}
              <span className="text-[#1D4ED8]">Class 9 to 2nd Year.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.12 }}
              className="mt-5 max-w-lg text-base leading-relaxed text-[#475569] sm:text-[17px]"
            >
              Apply for verified merit and need-based educational scholarships through a
              fast, mobile-first application built specifically for Class 9, Class 10,
              1st Year, and 2nd Year students.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.18 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <button
                type="button"
                onClick={() => navigate('/apply')}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] sm:w-auto"
              >
                <span>Start Scholarship Application</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/status')}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-[#FFFFFF] px-6 py-3.5 text-sm font-semibold text-[#0B1F56] transition-all hover:border-[#1D4ED8] hover:bg-[#F8FAFC] sm:w-auto"
              >
                <span>Check Application Status</span>
                <ArrowUpRight className="h-4 w-4 text-[#1D4ED8]" />
              </button>
            </motion.div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                Auto-saves progress on mobile
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                Sign in once · Progress auto-saved
              </span>
            </div>
          </div>

          {/* Right Bento Grid (Trivox-inspired) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {bentoClasses.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.classLevel}
                  type="button"
                  onClick={() =>
                    navigate(`/apply?class=${encodeURIComponent(card.classLevel)}`)
                  }
                  className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF]/95 p-4 text-left shadow-[0_4px_20px_-10px_rgba(11,31,86,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/50 hover:shadow-[0_12px_28px_-12px_rgba(29,78,216,0.18)]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8] transition-colors group-hover:bg-[#1D4ED8] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-[var(--font-heading)] text-sm font-bold text-[#0F172A]">
                        {card.title}
                      </p>
                      <p className="text-xs text-[#64748B]">{card.sub}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94A3B8] transition-colors group-hover:text-[#1D4ED8]" />
                </button>
              );
            })}

            {/* Full-width bottom Bento Card */}
            <button
              type="button"
              onClick={() => navigate('/status')}
              className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF]/95 p-4 text-left shadow-[0_4px_20px_-10px_rgba(11,31,86,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/50 hover:shadow-[0_12px_28px_-12px_rgba(29,78,216,0.18)] sm:col-span-2"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#854D0E] transition-colors group-hover:bg-[#FFC928] group-hover:text-[#0B1F56]">
                  <FileSearch className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-[var(--font-heading)] text-sm font-bold text-[#0F172A]">
                    Track Application &amp; Payment Approval
                  </p>
                  <p className="text-xs text-[#64748B]">
                    Check whether your submitted form &amp; fee proof are approved
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94A3B8] transition-colors group-hover:text-[#1D4ED8]" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
