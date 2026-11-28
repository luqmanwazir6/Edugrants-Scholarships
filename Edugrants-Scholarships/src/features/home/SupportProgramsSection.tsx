import { motion } from 'framer-motion';
import { BookMarked, GraduationCap, ShieldAlert, Wallet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SectionHeader } from '@/components/shared/SectionHeader';

const programs = [
  {
    title: 'Merit-based Awards',
    desc: 'Rewards for Class 9–12 students achieving 75%–85%+ in BISE D.I. Khan or school exams.',
    query: 'scholarshipType=Merit-based',
    icon: GraduationCap,
  },
  {
    title: 'Educational Fee Support',
    desc: 'Tuition and annual exam fee coverage for deserving students across city & tehsil colleges.',
    query: 'scholarshipType=Need-based',
    icon: Wallet,
  },
  {
    title: 'Books & Educational Materials',
    desc: 'Non-cash course books, practical guides, and board exam voucher distribution.',
    query: 'scholarshipType=Books+and+educational+materials',
    icon: BookMarked,
  },
  {
    title: 'Orphan & Girls Support',
    desc: 'Dedicated stipends for orphan students and female learners in D.I. Khan institutions.',
    query: 'eligibility=Girls+Education+Support',
    icon: ShieldAlert,
  },
];

export function SupportProgramsSection() {
  const navigate = useNavigate();

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader
        eyebrow="Student Support Programs"
        title="Support tailored to every student need"
        subtitle="Explore merit stipends, need-based fee relief, and non-cash books & exam support programs."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {programs.map((prog, idx) => {
          const Icon = prog.icon;
          return (
            <motion.button
              key={prog.title}
              type="button"
              onClick={() => navigate(`/scholarships?${prog.query}`)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group cursor-pointer rounded-2xl border border-[#E5EAF2] bg-white p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#69B3F0] hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2F80ED]/10 text-[#2F80ED] transition group-hover:bg-[#2F80ED] group-hover:text-white">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#14213D]">
                {prog.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                {prog.desc}
              </p>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
