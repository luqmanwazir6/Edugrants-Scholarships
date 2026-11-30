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
    subtitle: 'Matric Part I students in D.I. Khan schools',
    badge: '9th Grade',
  },
  {
    level: 'Class 10',
    subtitle: 'Matric Part II board examination students',
    badge: '10th Grade',
  },
  {
    level: 'Class 11',
    subtitle: '1st Year FSc, ICS, FA, I.Com & DAE students',
    badge: '11th / 1st Year',
  },
  {
    level: 'Class 12',
    subtitle: '2nd Year Intermediate college students',
    badge: '12th / 2nd Year',
  },
];

export function EligibleClassesSection() {
  const navigate = useNavigate();

  return (
    <section className="bg-white/80 py-20">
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
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-white p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#69B3F0] hover:shadow-[0_18px_36px_-14px_rgba(47,128,237,0.2)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2F80ED]/10 text-[#2F80ED] transition group-hover:bg-[#2F80ED] group-hover:text-white">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-[#FFC928]/25 px-2.5 py-0.5 text-[11px] font-bold text-[#9A6B00]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-[#14213D] group-hover:text-[#2F80ED]">
                  {item.level}
                </h3>
                <p className="mt-1.5 text-sm text-[#64748B]">{item.subtitle}</p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#2F80ED]">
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
