import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { useAppStore } from '@/store/useAppStore';
import type { ClassLevel } from '@/types/scholarship';

const classCards: Array<{
  level: ClassLevel;
  displayTitle: string;
  subtitle: string;
  badge: string;
}> = [
  {
    level: 'Class 9',
    displayTitle: 'Class 9',
    subtitle: 'Matric Part I students across Dera Ismail Khan',
    badge: '9th Class',
  },
  {
    level: 'Class 10',
    displayTitle: 'Class 10',
    subtitle: 'Matric Part II board examination candidates',
    badge: '10th Class',
  },
  {
    level: 'Class 11',
    displayTitle: '1st Year (Class 11)',
    subtitle: 'FSc, ICS, FA & I.Com Intermediate students',
    badge: '1st Year',
  },
  {
    level: 'Class 12',
    displayTitle: '2nd Year (Class 12)',
    subtitle: '2nd Year Intermediate board students',
    badge: '2nd Year',
  },
];

export function EligibleClassesSection() {
  const navigate = useNavigate();
  const scholarships = useAppStore((s) => s.scholarships);
  const updateDraft = useAppStore((s) => s.updateDraft);
  const setDraftStep = useAppStore((s) => s.setDraftStep);

  const openPrograms = scholarships.filter((s) => s.status !== 'Closed');

  return (
    <section className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
        <div>
          <SectionHeader
            eyebrow="Eligible Classes Only"
            title="Scholarships exclusively for Classes 9–12"
            subtitle="Only Class 9, Class 10, 1st Year, and 2nd Year students are eligible. Tap your class to start."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 text-left shadow-[0_6px_20px_-8px_rgba(11,31,86,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1D4ED8] hover:shadow-[0_14px_28px_-12px_rgba(29,78,216,0.16)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8] transition group-hover:bg-[#1D4ED8] group-hover:text-white">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-bold text-[#0B1F56]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 font-[var(--font-heading)] text-lg font-bold text-[#0F172A] group-hover:text-[#1D4ED8]">
                    {item.displayTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569]">{item.subtitle}</p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                  <span>Apply for {item.badge}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Active Scholarship Programs */}
        <div>
          <SectionHeader
            eyebrow="Open Programs"
            title="Active Scholarship Programs"
            subtitle="Choose a scholarship program that matches your class and academic standing."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {openPrograms.map((sch) => (
              <div
                key={sch.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_6px_24px_-12px_rgba(11,31,86,0.06)] transition hover:border-[#1D4ED8]/40"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="blue">{sch.scholarshipType}</Badge>
                    <Badge variant={sch.status === 'Closing Soon' ? 'yellow' : 'success'}>
                      {sch.status}
                    </Badge>
                  </div>
                  <h3 className="mt-3 font-[var(--font-heading)] text-lg font-bold text-[#0F172A]">
                    {sch.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {sch.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-lg bg-[#F8FAFC] px-2.5 py-1 font-semibold text-[#0B1F56]">
                      Award: {sch.awardAmount}
                    </span>
                    <span className="rounded-lg bg-[#EFF6FF] px-2.5 py-1 font-semibold text-[#1D4ED8]">
                      Min {sch.minPercentage}% Marks
                    </span>
                    {sch.paymentRequired && sch.applicationFeePkr > 0 && (
                      <span className="rounded-lg bg-[#FEF9C3] px-2.5 py-1 font-semibold text-[#854D0E]">
                        Processing Fee: PKR {sch.applicationFeePkr}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                  <span className="text-xs font-medium text-[#64748B]">
                    Deadline: <strong className="text-[#0F172A]">{sch.deadline}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      updateDraft({ scholarshipId: sch.id });
                      setDraftStep(1);
                      navigate('/apply');
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
