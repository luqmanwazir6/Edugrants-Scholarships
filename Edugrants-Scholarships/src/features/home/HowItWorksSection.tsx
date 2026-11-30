import { motion } from 'framer-motion';
import { Calculator, CheckCircle2, FileUp, User } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const steps = [
  {
    step: '01',
    title: 'Fill in your information',
    description: 'Enter your personal details, area in D.I. Khan, and guardian contact.',
    icon: User,
  },
  {
    step: '02',
    title: 'Add your academic details',
    description: 'Enter Class 9–12, Matric completed-from name, and marks for auto percentage.',
    icon: Calculator,
  },
  {
    step: '03',
    title: 'Upload required documents',
    description: 'Attach only the required or optional files needed for your chosen scholarship.',
    icon: FileUp,
  },
  {
    step: '04',
    title: 'Complete application & payment',
    description: 'Review your summary, complete the payment step if applicable, and get a reference ID.',
    icon: CheckCircle2,
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#FFFFFF] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="How It Works"
          title="Four simple steps to apply"
          subtitle="Designed like a clean mobile app so students in Classes 9–12 can apply without confusion."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_6px_20px_-8px_rgba(15,23,42,0.06)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] text-[#1D4ED8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-2xl font-extrabold text-[#CBD5E1]">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold text-[#102A43]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">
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
