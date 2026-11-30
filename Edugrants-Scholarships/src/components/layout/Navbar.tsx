import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Apply', to: '/apply' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-white/80 bg-white/95 px-4 shadow-[0_14px_40px_-12px_rgba(20,33,61,0.16)] backdrop-blur-md sm:px-6"
      >
        <BrandLogo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[#2F80ED]/10 font-semibold text-[#2F80ED]'
                    : 'text-[#64748B] hover:bg-[#F5F9FF] hover:text-[#14213D]',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex">
          <Button
            size="sm"
            onClick={() => navigate('/apply')}
            rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
          >
            Apply Now
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EAF2] bg-white text-[#14213D] transition hover:bg-[#F5F9FF] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2.5 max-w-6xl overflow-hidden rounded-3xl border border-[#E5EAF2] bg-white p-4 shadow-xl md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {navLinks.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-4 py-3 text-sm font-semibold transition',
                      isActive
                        ? 'bg-[#2F80ED]/10 text-[#2F80ED]'
                        : 'text-[#14213D] hover:bg-[#F5F9FF]',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-2 border-t border-[#E5EAF2] pt-3">
                <Button
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/apply');
                  }}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Apply Now
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
