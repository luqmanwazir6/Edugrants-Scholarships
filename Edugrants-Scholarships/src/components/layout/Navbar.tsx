import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, LayoutDashboard, Menu, Shield, X } from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/utils/cn';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Scholarships', to: '/scholarships' },
  { label: 'Schools & Colleges', to: '/institutions' },
  { label: 'About', to: '/about' },
  { label: 'How It Works', to: '/#process' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const savedCount = useAppStore((s) => s.savedIds.length);
  const authUser = useAppStore((s) => s.authUser);

  const handleAnchorOrRoute = (to: string) => {
    setMobileOpen(false);
    if (to.startsWith('/#')) {
      const id = to.slice(2);
      if (location.pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate(to);
      }
      return;
    }
    navigate(to);
  };

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border border-white/80 bg-white/95 px-4 shadow-[0_14px_40px_-12px_rgba(20,33,61,0.16)] backdrop-blur-md sm:px-6"
      >
        <BrandLogo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {navLinks.map((item) => {
            if (item.to.includes('#')) {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleAnchorOrRoute(item.to)}
                  className="cursor-pointer rounded-full px-3.5 py-2 text-sm font-medium text-[#64748B] transition-colors hover:bg-[#F5F9FF] hover:text-[#14213D]"
                >
                  {item.label}
                </button>
              );
            }
            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[#2F80ED]/10 text-[#2F80ED] font-semibold'
                      : 'text-[#64748B] hover:bg-[#F5F9FF] hover:text-[#14213D]',
                  )
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-[#14213D] transition hover:bg-[#F5F9FF]"
            title="Student Dashboard"
          >
            <LayoutDashboard className="h-4 w-4 text-[#2F80ED]" />
            <span>Student Hub</span>
            {savedCount > 0 && (
              <span className="rounded-full bg-[#FFC928] px-1.5 py-0.5 text-[10px] font-bold text-[#14213D]">
                {savedCount}
              </span>
            )}
          </Link>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-xs font-medium text-[#64748B] transition hover:bg-[#F5F9FF] hover:text-[#14213D]"
            title="Admin Console"
          >
            <Shield className="h-3.5 w-3.5" />
            <span>Admin</span>
          </Link>
          <Link
            to="/login"
            className="rounded-full px-3 py-2 text-sm font-semibold text-[#14213D] transition hover:bg-[#F5F9FF]"
          >
            {authUser ? 'Account' : 'Login'}
          </Link>
          <Button
            size="sm"
            onClick={() => navigate('/scholarships')}
            rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
          >
            Browse Scholarships
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EAF2] bg-white text-[#14213D] transition hover:bg-[#F5F9FF] lg:hidden"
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
            className="mx-auto mt-2.5 max-w-7xl overflow-hidden rounded-3xl border border-[#E5EAF2] bg-white p-4 shadow-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {navLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleAnchorOrRoute(item.to)}
                  className="flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium text-[#14213D] transition hover:bg-[#F5F9FF]"
                >
                  <span>{item.label}</span>
                </button>
              ))}
              <div className="my-2 border-t border-[#E5EAF2]" />
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#E5EAF2] px-3 py-2.5 text-xs font-semibold text-[#14213D] hover:bg-[#F5F9FF]"
                >
                  <LayoutDashboard className="h-4 w-4 text-[#2F80ED]" />
                  <span>Student Hub ({savedCount})</span>
                </Link>
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#E5EAF2] px-3 py-2.5 text-xs font-semibold text-[#14213D] hover:bg-[#F5F9FF]"
                >
                  <Shield className="h-4 w-4 text-[#64748B]" />
                  <span>Admin Console</span>
                </Link>
              </div>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/login');
                  }}
                >
                  Login / Register
                </Button>
                <Button
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/scholarships');
                  }}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Browse Scholarships
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
