import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, LogIn, LogOut, Menu, UserCheck, X } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/utils/cn';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Apply', to: '/apply' },
  { label: 'Check Status', to: '/status' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const studentUser = useAppStore((s) => s.studentUser);
  const logoutStudent = useAppStore((s) => s.logoutStudent);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0]/80 bg-[#FFFFFF]/95 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <BrandLogo />

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative py-1.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'font-semibold text-[#0B1F56] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[#1D4ED8]'
                    : 'text-[#475569] hover:text-[#0B1F56]',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {studentUser ? (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7F9] bg-[#F8FBFF] px-3 py-1.5 text-xs font-semibold text-[#0B1F56]">
                <UserCheck className="h-3.5 w-3.5 text-[#16A34A]" />
                <span className="max-w-[110px] truncate">{studentUser.fullName}</span>
              </span>
              <button
                type="button"
                onClick={() => logoutStudent()}
                title="Sign Out"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/signin?redirect=/apply')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#0B1F56] transition hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Sign In</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => navigate('/apply')}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#CBD5E1] bg-[#FFFFFF] py-1.5 pl-4 pr-1.5 text-sm font-semibold text-[#0B1F56] shadow-2xs transition-all hover:border-[#1D4ED8] hover:shadow-sm"
          >
            <span>Apply Now</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B1F56] text-white transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#1D4ED8]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#0B1F56] transition hover:bg-[#F8FAFC] md:hidden"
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
            className="border-t border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-lg md:hidden"
          >
            <nav className="mx-auto flex max-w-6xl flex-col gap-1.5" aria-label="Mobile Navigation">
              {navLinks.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition',
                      isActive
                        ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'text-[#0B1F56] hover:bg-[#F8FAFC]',
                    )
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </NavLink>
              ))}
              <div className="mt-2 space-y-2 border-t border-[#E2E8F0] pt-3">
                {studentUser ? (
                  <div className="flex items-center justify-between rounded-xl border border-[#DCE7F9] bg-[#F8FBFF] px-3.5 py-2.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#0B1F56]">
                      <UserCheck className="h-4 w-4 text-[#16A34A]" />
                      {studentUser.fullName}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        logoutStudent();
                        setMobileOpen(false);
                      }}
                      className="font-semibold text-red-600"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      navigate('/signin?redirect=/apply');
                    }}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#0B1F56]"
                  >
                    <LogIn className="h-4 w-4 text-[#1D4ED8]" />
                    <span>Student Sign In / Create Account</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/apply');
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0B1F56] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
