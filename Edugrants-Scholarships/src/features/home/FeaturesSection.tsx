import { motion } from 'framer-motion';
import {
  Award,
  Calculator,
  ClipboardCheck,
  FileCheck2,
  School,
  ShieldCheck,
} from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const features = [
  {
    title: 'Class 9–12 Marks & % Engine',
    description:
      'Automatic percentage calculation from obtained and total marks across BISE D.I. Khan and school exams.',
    icon: Calculator,
  },
  {
    title: 'D.I. Khan School & College Directory',
    description:
      'Curated city & tehsil institutions with admin management and student institution request support.',
    icon: School,
  },
  {
    title: 'Configurable Eligibility Rules',
    description:
      'Every scholarship defines its own classes, minimum marks %, financial criteria, and clearly explains why you qualify or not.',
    icon: ShieldCheck,
  },
  {
    title: 'Dynamic Document Verification',
    description:
      'Per-scholarship Required/Optional checklists with Uploaded, Pending, Verified, Missing, and Rejected statuses.',
    icon: FileCheck2,
  },
  {
    title: '8-Step Guided Application',
    description:
      'Step-by-step student workflow from eligibility check to review, demo submission, and status tracking.',
    icon: ClipboardCheck,
  },
  {
    title: 'Award & Benefit Distribution',
    description:
      'Supports cash stipends, fee waivers, books & materials, and exam fee vouchers tracked in Admin Console.',
    icon: Award,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-white/75 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Platform Capabilities"
          title="Built for students, schools, and administrators"
          subtitle="A clean, transparent workflow connecting Dera Ismail Khan students with verified scholarship review and distribution."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: idx * 0.05 }}
                className="rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-[0_10px_28px_-14px_rgba(20,33,61,0.07)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#69B3F0]/60"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#2F80ED] to-[#69B3F0] text-white shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#14213D]">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
