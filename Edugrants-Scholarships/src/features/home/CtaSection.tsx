import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export function CtaSection() {
  const navigate = useNavigate();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2F80ED] via-[#4C98F2] to-[#69B3F0] px-6 py-14 text-center text-white shadow-[0_24px_60px_-15px_rgba(47,128,237,0.45)] sm:px-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#FFC928]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-white/20 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1 text-xs font-semibold backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#FFC928]" />
            Dera Ismail Khan · Classes 9, 10, 11 &amp; 12
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready to apply for your Class 9–12 scholarship?
          </h2>
          <p className="mt-3 text-base text-white/90">
            Create your demo student profile, calculate your marks percentage, and
            track document verification in one calm workspace.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="accent"
              size="lg"
              onClick={() => navigate('/signup')}
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Join Edugrants
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/scholarships')}
              className="border-white/70 bg-white/95 text-[#14213D] hover:bg-white"
            >
              Explore Grants First
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
