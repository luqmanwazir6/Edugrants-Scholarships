import { motion } from 'framer-motion';
import {
  Calculator,
  CheckSquare,
  Compass,
  FileUp,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const steps = [
  {
    step: '01',
    title: 'Select Scholarship & Class',
    description:
      'Pick a Class 9, 10, 11, or 12 grant in D.I. Khan and inspect its rules.',
    icon: Compass,
  },
  {
    step: '02',
    title: 'Check Marks & Eligibility',
    description:
      'Enter Obtained / Total Marks to auto-calculate % and view exact eligibility reasons.',
    icon: Calculator,
  },
  {
    step: '03',
    title: 'Attach Required Documents',
    description:
      'Submit only the documents requested by that scholarship (DMC, B-Form, Bonafide, etc.).',
    icon: FileUp,
  },
  {
    step: '04',
    title: 'Submit & Admin Review',
    description:
      'Submit your demo application, track committee verification, and view award status.',
    icon: Send,
  },
];

const statusFlow = [
  'Draft',
  'Submitted',
  'Under Review',
  'Documents Required',
  'Verified',
  'Approved',
  'Awarded',
];

export function HowItWorksSection() {
  return (
    <section id="process" className="bg-white/80 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Transparent Process"
          title="How the scholarship & review process works"
          subtitle="Structured 8-step student application flow paired with committee verification — no blind rejections or guesswork."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2F80ED]/10 text-[#2F80ED]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-2xl font-extrabold text-[#E5EAF2]">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#14213D]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Status Pipeline Strip */}
        <div className="mt-10 rounded-2xl border border-[#E5EAF2] bg-[#F5F9FF] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14213D]">
              <ShieldCheck className="h-4 w-4 text-[#2F80ED]" />
              <span>Application Lifecycle Statuses</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {statusFlow.map((st, idx) => (
                <span
                  key={st}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E5EAF2] bg-white px-3 py-1 text-xs font-semibold text-[#14213D]"
                >
                  <CheckSquare className="h-3 w-3 text-[#2F80ED]" />
                  <span>
                    {idx + 1}. {st}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
