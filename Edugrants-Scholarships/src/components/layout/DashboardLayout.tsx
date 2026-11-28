import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  Bookmark,
  Calculator,
  ClipboardList,
  Compass,
  FileCheck2,
  Home,
  LayoutDashboard,
  Menu,
  Settings,
  Shield,
  User,
  X,
} from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/utils/cn';

interface DashboardLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

const navItems = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'Scholarships', to: '/scholarships', icon: Compass, end: false },
  { label: 'Saved', to: '/dashboard/saved', icon: Bookmark, end: false },
  { label: 'My Applications', to: '/dashboard/applications', icon: ClipboardList, end: false },
  { label: 'Academic Records', to: '/dashboard/academic-records', icon: Calculator, end: false },
  { label: 'Documents', to: '/dashboard/documents', icon: FileCheck2, end: false },
  { label: 'Profile', to: '/dashboard/profile', icon: User, end: false },
  { label: 'Settings', to: '/dashboard/settings', icon: Settings, end: false },
];

export function DashboardLayout({ title, subtitle, children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const profile = useAppStore((s) => s.studentProfile);
  const notifications = useAppStore((s) => s.notifications);
  const markAllRead = useAppStore((s) => s.markAllNotificationsRead);
  const markRead = useAppStore((s) => s.markNotificationRead);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const renderLinks = (onNavigate?: () => void) => (
    <nav className="space-y-1" aria-label="Student Dashboard Navigation">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all',
                isActive
                  ? 'bg-[#2F80ED] text-white shadow-[0_8px_20px_-6px_rgba(47,128,237,0.45)]'
                  : 'text-[#64748B] hover:bg-[#F5F9FF] hover:text-[#14213D]',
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

  return (
    <div className="min-h-screen bg-[#F5F9FF]">
      <div className="mx-auto flex max-w-[1440px]">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-[#E5EAF2] bg-white p-5 lg:flex">
          <div className="space-y-7">
            <BrandLogo />
            {renderLinks()}
          </div>

          <div className="space-y-3 border-t border-[#E5EAF2] pt-4">
            <Link
              to="/admin"
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#64748B] transition hover:bg-[#F5F9FF] hover:text-[#14213D]"
            >
              <Shield className="h-4 w-4 text-[#2F80ED]" />
              <span>Admin Console</span>
            </Link>
            <Link
              to="/"
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#64748B] transition hover:bg-[#F5F9FF] hover:text-[#14213D]"
            >
              <Home className="h-4 w-4" />
              <span>Public Website</span>
            </Link>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex min-h-18 items-center justify-between gap-4 border-b border-[#E5EAF2] bg-white/90 px-4 py-3 backdrop-blur-md sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open dashboard menu"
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

            <div className="flex items-center gap-3">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((prev) => !prev)}
                  aria-label="Toggle notifications"
                  className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5EAF2] bg-white text-[#14213D] transition hover:bg-[#F5F9FF]"
                >
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#FFC928] text-[10px] font-bold text-[#14213D]">
                      {unreadCount}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#E5EAF2] bg-white p-4 shadow-xl"
                    >
                      <div className="flex items-center justify-between border-b border-[#E5EAF2] pb-2.5">
                        <span className="text-sm font-bold text-[#14213D]">
                          Notifications
                        </span>
                        <button
                          type="button"
                          onClick={markAllRead}
                          className="cursor-pointer text-xs font-semibold text-[#2F80ED] hover:underline"
                        >
                          Mark all read
                        </button>
                      </div>
                      <div className="mt-2.5 max-h-64 space-y-2 overflow-y-auto">
                        {notifications.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => markRead(n.id)}
                            className={cn(
                              'w-full cursor-pointer rounded-xl p-2.5 text-left transition',
                              n.read ? 'bg-white' : 'bg-[#F5F9FF]',
                            )}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-[#14213D]">
                                {n.title}
                              </span>
                              {!n.read && (
                                <span className="h-2 w-2 rounded-full bg-[#2F80ED]" />
                              )}
                            </div>
                            <p className="mt-1 text-xs text-[#64748B]">{n.message}</p>
                            <p className="mt-1 text-[10px] text-[#94A3B8]">
                              {n.timestamp}
                            </p>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/dashboard/profile"
                className="flex items-center gap-2.5 rounded-full border border-[#E5EAF2] bg-[#F5F9FF] py-1 pl-1 pr-3 transition hover:border-[#69B3F0]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2F80ED] text-xs font-bold text-white">
                  {profile.avatarInitials}
                </span>
                <span className="hidden text-xs font-semibold text-[#14213D] sm:inline">
                  {profile.currentClass} · {profile.fullName.split(' ')[0]}
                </span>
              </Link>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-8">{children}</main>
        </div>
      </div>

      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-[#14213D]/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-10 flex w-72 flex-col justify-between bg-white p-5 shadow-2xl"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <BrandLogo />
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    aria-label="Close sidebar"
                    className="rounded-lg p-1.5 text-[#64748B]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                {renderLinks(() => setSidebarOpen(false))}
              </div>
              <div className="space-y-2 border-t border-[#E5EAF2] pt-4">
                <Link
                  to="/admin"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#64748B]"
                >
                  <Shield className="h-4 w-4 text-[#2F80ED]" />
                  <span>Admin Console</span>
                </Link>
                <Link
                  to="/"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#64748B]"
                >
                  <Home className="h-4 w-4" />
                  <span>Public Homepage</span>
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
