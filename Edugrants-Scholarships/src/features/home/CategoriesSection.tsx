import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SectionHeader } from '@/components/shared/SectionHeader';

const categories = [
  {
    title: 'Class 9',
    subtitle: 'Matric Part I students · Science & General groups',
    badge: '9th Grade',
    icon: BookOpen,
    query: 'classLevel=Class+9',
    color: 'bg-[#2F80ED]/10 text-[#2F80ED]',
  },
  {
    title: 'Class 10',
    subtitle: 'Matric Part II board candidates · Merit & fee aid',
    badge: '10th Grade',
    icon: Layers,
    query: 'classLevel=Class+10',
    color: 'bg-[#69B3F0]/20 text-[#1B6EC2]',
  },
  {
    title: 'Class 11',
    subtitle: '1st Year FSc, ICS, FA & I.Com · Based on 10th marks',
    badge: '11th / 1st Year',
    icon: GraduationCap,
    query: 'classLevel=Class+11',
    color: 'bg-[#14213D]/10 text-[#14213D]',
  },
  {
    title: 'Class 12',
    subtitle: '2nd Year Intermediate · Based on 11th board DMC',
    badge: '12th / 2nd Year',
    icon: Sparkles,
    query: 'classLevel=Class+12',
    color: 'bg-[#16A34A]/10 text-[#16A34A]',
  },
  {
    title: 'Merit-based',
    subtitle: 'High board percentage & top position scholarships',
    badge: 'High Marks',
    icon: Award,
    query: 'scholarshipType=Merit-based',
    color: 'bg-[#FFC928]/25 text-[#9A6B00]',
  },
  {
    title: 'Need-based',
    subtitle: 'Fee waivers, stipends & books for deserving families',
    badge: 'Financial Aid',
    icon: HeartHandshake,
    query: 'scholarshipType=Need-based',
    color: 'bg-[#2F80ED]/10 text-[#2F80ED]',
  },
];

export function CategoriesSection() {
  const navigate = useNavigate();

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader
        eyebrow="Classes 9–12 & Support Tracks"
        title="Scholarships built for school & intermediate students"
        subtitle="Select your current class or support category to view matching opportunities in Dera Ismail Khan."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.button
              key={cat.title}
              type="button"
              onClick={() => navigate(`/scholarships?${cat.query}`)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group flex cursor-pointer items-start gap-4 rounded-2xl border border-[#E5EAF2] bg-white p-6 text-left shadow-[0_10px_28px_-14px_rgba(20,33,61,0.07)] transition-all duration-200 hover:-translate-y-1 hover:border-[#69B3F0] hover:shadow-[0_18px_36px_-14px_rgba(47,128,237,0.2)]"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 ${cat.color}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#14213D] group-hover:text-[#2F80ED]">
                    {cat.title}
                  </h3>
                  <span className="rounded-full bg-[#F5F9FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#64748B]">
                    {cat.badge}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#64748B]">{cat.subtitle}</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
