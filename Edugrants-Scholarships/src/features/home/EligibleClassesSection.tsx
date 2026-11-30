import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SectionHeader } from '@/components/shared/SectionHeader';
import type { ClassLevel } from '@/types/scholarship';

const classCards: Array<{
  level: ClassLevel;
  subtitle: string;
  badge: string;
}> = [
  {
    level: 'Class 9',
    subtitle: 'Matric Part I students in D.I. Khan',
    badge: '9th Grade',
  },
  {
    level: 'Class 10',
    subtitle: 'Matric Part II board examination students',
    badge: '10th Grade',
  },
  {
    level: 'Class 11',
    subtitle: '1st Year FSc, ICS, FA & Intermediate students',
    badge: '11th / 1st Year',
  },
  {
    level: 'Class 12',
    subtitle: '2nd Year Intermediate students',
    badge: '12th / 2nd Year',
  },
];

export function EligibleClassesSection() {
  const navigate = useNavigate();

  return (
    <section className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Eligible Classes"
          title="Who can apply?"
          subtitle="Tap your current class to begin your scholarship application immediately."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {classCards.map((item, idx) => (
            <motion.button
              key={item.level}
              type="button"
              onClick={() =>
                navigate(`/apply?class=${encodeURIComponent(item.level)}`)
              }
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 text-left shadow-[0_6px_20px_-8px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1D4ED8] hover:shadow-[0_14px_28px_-12px_rgba(29,78,216,0.16)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] text-[#1D4ED8] transition group-hover:bg-[#1D4ED8] group-hover:text-white">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-bold text-[#102A43]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-[#102A43] group-hover:text-[#1D4ED8]">
                  {item.level}
                </h3>
                <p className="mt-1.5 text-sm text-[#334155]">{item.subtitle}</p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                <span>Start {item.level} Application</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
