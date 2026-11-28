import { useState } from 'react';
import { Bell, LogOut, RotateCcw, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAppStore } from '@/store/useAppStore';

export function SettingsPage() {
  const [deadlineAlerts, setDeadlineAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [matchAlerts, setMatchAlerts] = useState(true);

  const navigate = useNavigate();
  const setDemoUser = useAppStore((s) => s.setDemoUser);
  const pushToast = useAppStore((s) => s.pushToast);

  const handleSavePrefs = () => {
    pushToast({
      title: 'Notification preferences saved',
      description: 'Updated local alert settings.',
      variant: 'success',
    });
  };

  const handleResetDemoData = () => {
    localStorage.removeItem('edugrants-dik-state-v2');
    pushToast({
      title: 'Demo storage reset',
      description: 'Reloading initial D.I. Khan Class 9–12 dataset...',
      variant: 'info',
    });
    setTimeout(() => window.location.reload(), 500);
  };

  return (
    <DashboardLayout
      title="Account Settings"
      subtitle="Manage alert preferences and frontend demo state."
    >
      <div className="max-w-3xl space-y-6">
        <Card>
          <div className="flex items-center gap-2.5">
            <Bell className="h-5 w-5 text-[#2F80ED]" />
            <h2 className="text-lg font-bold text-[#14213D]">
              Notification Preferences
            </h2>
          </div>

          <div className="mt-5 space-y-4">
            {[
              {
                label: 'Upcoming Scholarship Deadline Reminders',
                desc: 'Get notified 30, 14, and 3 days before saved grant cutoffs.',
                checked: deadlineAlerts,
                toggle: () => setDeadlineAlerts((v) => !v),
              },
              {
                label: 'Personalized Class 9–12 Matches',
                desc: 'Receive alerts when scholarships match your class, marks %, and institution.',
                checked: matchAlerts,
                toggle: () => setMatchAlerts((v) => !v),
              },
              {
                label: 'D.I. Khan Scholarship Updates Digest',
                desc: 'Summary of newly added Class 9, 10, 11 & 12 merit and need-based support.',
                checked: weeklyDigest,
                toggle: () => setWeeklyDigest((v) => !v),
              },
            ].map((item) => (
              <label
                key={item.label}
                className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#E5EAF2] p-4"
              >
                <div>
                  <p className="text-sm font-bold text-[#14213D]">{item.label}</p>
                  <p className="text-xs text-[#64748B]">{item.desc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={item.toggle}
                  className="h-5 w-5 rounded border-[#CBD5E1] text-[#2F80ED]"
                />
              </label>
            ))}
          </div>

          <div className="mt-5 flex justify-end">
            <Button size="sm" onClick={handleSavePrefs}>
              Save Preferences
            </Button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 text-[#2F80ED]" />
            <h2 className="text-lg font-bold text-[#14213D]">
              Demo Session & Storage
            </h2>
          </div>
          <p className="mt-2 text-sm text-[#64748B]">
            Your saved scholarships, applications, and profile edits are persisted in
            your browser&apos;s localStorage.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleResetDemoData}
              leftIcon={<RotateCcw className="h-4 w-4" />}
            >
              Reset Demo Data
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setDemoUser(null);
                pushToast({
                  title: 'Signed out of demo session',
                  variant: 'info',
                });
                navigate('/login');
              }}
              leftIcon={<LogOut className="h-4 w-4" />}
            >
              Sign Out (Demo)
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
