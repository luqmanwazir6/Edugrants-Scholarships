import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { TESTIMONIALS_DATA } from '@/data/testimonials';

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader
        eyebrow="Student Stories (Demo Content)"
        title="Helping Class 9–12 students in D.I. Khan stay organized"
        subtitle="Fictional demo student stories illustrating how marks verification and dynamic document checklists streamline applications."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {TESTIMONIALS_DATA.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="flex flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-[0_12px_32px_-16px_rgba(20,33,61,0.09)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFC928]/20 text-[#9A6B00]">
                  <Quote className="h-4 w-4" />
                </span>
                <span className="truncate rounded-full bg-[#16A34A]/10 px-2.5 py-1 text-[11px] font-semibold text-[#16A34A]">
                  {item.scholarshipWon}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#14213D]">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-[#E5EAF2] pt-4">
              <img
                src={item.avatarUrl}
                alt={item.studentName}
                className="h-11 w-11 rounded-full object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#14213D]">
                  {item.studentName}
                </p>
                <p className="truncate text-xs font-medium text-[#2F80ED]">
                  {item.classAndGroup}
                </p>
                <p className="truncate text-[11px] text-[#64748B]">
                  {item.institution}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
