import { ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface TrustBadgeProps {
  text?: string;
}

export function TrustBadge({
  text = 'Dera Ismail Khan · Classes 9, 10, 1st Year & 2nd Year Scholarship Portal',
}: TrustBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/95 px-4 py-1.5 text-xs font-semibold text-[#14213D] shadow-[0_8px_24px_-6px_rgba(20,33,61,0.16)] backdrop-blur-md sm:text-sm"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#16A34A]/15 text-[#16A34A]">
        <ShieldCheck className="h-3.5 w-3.5" />
      </span>
      <span>{text}</span>
    </motion.div>
  );
}
