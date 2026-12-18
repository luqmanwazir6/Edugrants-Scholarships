import { motion } from 'framer-motion';
import { Calculator, CheckCircle2, FileUp, User } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const steps = [
  {
    step: '01',
    title: 'Personal & Guardian Info',
    description: 'Enter student contact details, area in D.I. Khan, and guardian information.',
    icon: User,
  },
  {
    step: '02',
    title: 'Class & Marks Percentage',
    description: 'Select Class 9, 10, 1st Year or 2nd Year and enter marks for auto percentage.',
    icon: Calculator,
  },
  {
    step: '03',
    title: 'Upload Documents',
    description: 'Attach marksheet, photograph, and required certificates directly from your phone.',
    icon: FileUp,
  },
  {
    step: '04',
    title: 'Fee Proof & Tracking',
    description: 'Submit TID, sender number, account title & screenshot, then track approval online.',
    icon: CheckCircle2,
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#FFFFFF] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Simple Process"
          title="Four steps built for mobile"
          subtitle="Your progress saves automatically at every step — even if you leave and come back later."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_6px_24px_-12px_rgba(11,31,86,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-[var(--font-heading)] text-2xl font-bold text-[#CBD5E1]">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-[var(--font-heading)] text-base font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
