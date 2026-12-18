import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  ClipboardCheck,
  CreditCard,
  FileCheck2,
  GraduationCap,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  RefreshCw,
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
  { label: 'Payments', to: '/admin/payments', icon: CreditCard, end: false },
  { label: 'Documents', to: '/admin/documents', icon: FileCheck2, end: false },
  { label: 'Students', to: '/admin/students', icon: Users, end: false },
  { label: 'Scholarships', to: '/admin/scholarships', icon: GraduationCap, end: false },
  { label: 'Reports', to: '/admin/reports', icon: BarChart3, end: false },
  { label: 'Settings', to: '/admin/settings', icon: Settings, end: false },
];

export function AdminLayout({ title, subtitle, children }: AdminLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();
  const adminAuthenticated = useAppStore((s) => s.adminAuthenticated);
  const setAdminAuthenticated = useAppStore((s) => s.setAdminAuthenticated);
  const syncAdminData = useAppStore((s) => s.syncAdminData);
  const pushToast = useAppStore((s) => s.pushToast);

  useEffect(() => {
    if (!adminAuthenticated) {
      navigate('/admin/login', { replace: true });
      return;
    }
    void syncAdminData();
  }, [adminAuthenticated, navigate, syncAdminData]);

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
                  ? 'bg-[#1D4ED8] text-white shadow-xs'
                  : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B1F56]',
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
    setAdminAuthenticated(false, null);
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0F172A]">
      <div className="mx-auto flex max-w-[1440px]">
        <aside className="sticky top-0 hidden h-screen w-68 shrink-0 flex-col justify-between overflow-y-auto border-r border-[#E2E8F0] bg-[#FFFFFF] p-5 lg:flex">
          <div className="space-y-6">
            <div className="space-y-2.5 border-b border-[#E2E8F0] pb-4">
              <BrandLogo to="/admin" />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin Console
              </span>
            </div>

            {renderLinks()}
          </div>

          <div className="space-y-2 border-t border-[#E2E8F0] pt-4">
            <Link
              to="/"
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#334155] transition hover:bg-[#F8FAFC] hover:text-[#0B1F56]"
            >
              <Home className="h-4 w-4" />
              <span>Public Website</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#334155] transition hover:bg-red-50 hover:text-red-700"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col bg-[#FFFFFF]">
          <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 px-4 py-3 backdrop-blur-md sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open admin menu"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] text-[#0B1F56] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="truncate font-[var(--font-heading)] text-base font-bold leading-tight text-[#0B1F56] sm:text-xl">
                  {title}
                </h1>
                {subtitle && (
                  <p className="hidden text-xs text-[#64748B] sm:block">{subtitle}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  setRefreshing(true);
                  await syncAdminData();
                  setRefreshing(false);
                  pushToast({ title: 'Synced latest data', variant: 'info' });
                }}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#0B1F56] transition hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <RefreshCw
                  className={cn('h-3.5 w-3.5', refreshing && 'animate-spin')}
                />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              <Badge variant="blue">Admin</Badge>
            </div>
          </header>

          {/* Mobile Quick Switcher Bar */}
          <div className="flex gap-1.5 overflow-x-auto border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 lg:hidden">
            {adminNav.slice(0, 6).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition',
                    isActive
                      ? 'bg-[#1D4ED8] text-white'
                      : 'border border-[#E2E8F0] bg-white text-[#334155]',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <main className="flex-1 bg-[#FFFFFF] p-4 sm:p-8">{children}</main>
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
              className="fixed inset-0 bg-[#0F172A]/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-10 flex w-72 flex-col justify-between overflow-y-auto border-r border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-2xl"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                  <BrandLogo to="/admin" size="sm" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close admin menu"
                    className="rounded-lg p-1.5 text-[#334155] hover:bg-[#F8FAFC]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                {renderLinks(() => setMobileOpen(false))}
              </div>
              <div className="space-y-2 border-t border-[#E2E8F0] pt-4">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B1F56]"
                >
                  <Home className="h-4 w-4" />
                  <span>Public Website</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#334155] hover:bg-red-50 hover:text-red-700"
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
