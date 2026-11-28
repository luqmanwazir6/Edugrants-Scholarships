import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { FAQ_ITEMS } from '@/data/faqs';
import { cn } from '@/utils/cn';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <SectionHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        subtitle="Quick answers about scholarship verification, saving opportunities, and how Edugrants works."
      />

      <div className="mt-10 space-y-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={cn(
                'overflow-hidden rounded-2xl border bg-white transition-colors',
                isOpen ? 'border-[#69B3F0] shadow-sm' : 'border-[#E5EAF2]',
              )}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left"
              >
                <span className="text-sm font-bold text-[#14213D] sm:text-base">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    'h-5 w-5 shrink-0 text-[#2F80ED] transition-transform duration-200',
                    isOpen && 'rotate-180',
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-[#E5EAF2] px-6 py-4 text-sm leading-relaxed text-[#64748B]">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
