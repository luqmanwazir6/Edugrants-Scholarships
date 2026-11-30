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
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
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
                    ? 'bg-[#1D4ED8]/10 font-semibold text-[#1D4ED8]'
                    : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#102A43]',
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#102A43] transition hover:bg-[#F8FAFC] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-md md:hidden"
          >
            <nav className="mx-auto flex max-w-6xl flex-col gap-1" aria-label="Mobile Navigation">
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
                        ? 'bg-[#1D4ED8]/10 text-[#1D4ED8]'
                        : 'text-[#102A43] hover:bg-[#F8FAFC]',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-2 border-t border-[#E2E8F0] pt-3">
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
