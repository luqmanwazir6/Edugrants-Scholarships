import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Building2,
  ClipboardCheck,
  CreditCard,
  FileCheck2,
  GraduationCap,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { Badge } from '@/components/ui/Badge';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/utils/cn';

interface AdminLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

const adminNav = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Applications', to: '/admin/applications', icon: ClipboardCheck, end: false },
  { label: 'Students', to: '/admin/students', icon: Users, end: false },
  { label: 'Schools & Colleges', to: '/admin/institutions', icon: Building2, end: false },
  { label: 'Scholarships', to: '/admin/scholarships', icon: GraduationCap, end: false },
  { label: 'Documents', to: '/admin/documents', icon: FileCheck2, end: false },
  { label: 'Payments', to: '/admin/payments', icon: CreditCard, end: false },
  { label: 'Reports', to: '/admin/reports', icon: BarChart3, end: false },
  { label: 'Settings', to: '/admin/settings', icon: Settings, end: false },
];

export function AdminLayout({ title, subtitle, children }: AdminLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const adminAuthenticated = useAppStore((s) => s.adminAuthenticated);
  const setAdminAuthenticated = useAppStore((s) => s.setAdminAuthenticated);

  useEffect(() => {
    if (!adminAuthenticated) {
      navigate('/admin/login', { replace: true });
    }
  }, [adminAuthenticated, navigate]);

  if (!adminAuthenticated) return null;

  const renderLinks = (onClick?: () => void) => (
    <nav className="space-y-1" aria-label="Admin Navigation">
      {adminNav.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.end}
            onClick={onClick}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all',
                isActive
                  ? 'bg-[#2F80ED] text-white shadow-md'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white',
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );

  const handleLogout = () => {
    setAdminAuthenticated(false);
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#F5F9FF]">
      <div className="mx-auto flex max-w-[1440px]">
        <aside className="sticky top-0 hidden h-screen w-68 shrink-0 flex-col justify-between overflow-y-auto bg-[#14213D] p-5 text-white lg:flex">
          <div className="space-y-6">
            <div className="space-y-2">
              <BrandLogo to="/admin" light />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#FFC928]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin Dashboard
              </span>
            </div>
            {renderLinks()}
          </div>

          <div className="space-y-2 border-t border-white/10 pt-4">
            <Link
              to="/"
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <Home className="h-4 w-4" />
              <span>Public Website</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-red-500/20 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex min-h-18 items-center justify-between gap-4 border-b border-[#E5EAF2] bg-white/95 px-4 py-3 backdrop-blur-md sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open admin menu"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5EAF2] text-[#14213D] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-base font-extrabold leading-tight text-[#14213D] sm:text-xl">
                  {title}
                </h1>
                {subtitle && (
                  <p className="hidden text-xs text-[#64748B] sm:block">{subtitle}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Badge variant="yellow">Admin Demo</Badge>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-8">{children}</main>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#14213D]/55 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-10 flex w-72 flex-col justify-between overflow-y-auto bg-[#14213D] p-5 text-white shadow-2xl"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <BrandLogo to="/admin" light />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close admin menu"
                    className="rounded-lg p-1.5 text-slate-300"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                {renderLinks(() => setMobileOpen(false))}
              </div>
              <div className="space-y-2 border-t border-white/10 pt-4">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-300"
                >
                  <Home className="h-4 w-4" />
                  <span>Public Website</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-300"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
