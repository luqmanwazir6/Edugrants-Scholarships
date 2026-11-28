import { useState } from 'react';
import { RotateCcw, Shield } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useAppStore } from '@/store/useAppStore';

export function AdminSettingsPage() {
  const [districtName, setDistrictName] = useState('Dera Ismail Khan, KP');
  const [minAttendance, setMinAttendance] = useState('75');
  const pushToast = useAppStore((s) => s.pushToast);

  const handleSave = () => {
    pushToast({
      title: 'Admin configuration saved (Demo)',
      description: `${districtName} · Baseline attendance ${minAttendance}%`,
      variant: 'success',
    });
  };

  const handleResetAll = () => {
    localStorage.removeItem('edugrants-dik-state-v2');
    pushToast({
      title: 'Demo dataset reset',
      description: 'Reloading initial D.I. Khan Class 9–12 demo state...',
      variant: 'info',
    });
    setTimeout(() => window.location.reload(), 500);
  };

  return (
    <AdminLayout
      title="Admin Settings"
      subtitle="Configurable district defaults and demo data controls."
    >
      <div className="max-w-3xl space-y-6">
        <Card className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 text-[#2F80ED]" />
            <h2 className="text-lg font-bold text-[#14213D]">
              Platform Configuration (Frontend Demo)
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Target District"
              value={districtName}
              onChange={(e) => setDistrictName(e.target.value)}
            />
            <Input
              label="Default Minimum Attendance (%)"
              type="number"
              value={minAttendance}
              onChange={(e) => setMinAttendance(e.target.value)}
            />
          </div>

          <div className="flex justify-end">
            <Button size="sm" onClick={handleSave}>
              Save Settings
            </Button>
          </div>
        </Card>

        <Card className="space-y-3">
          <h2 className="text-lg font-bold text-[#14213D]">Reset Local Demo State</h2>
          <p className="text-sm text-[#64748B]">
            Restore initial D.I. Khan institutions, Class 9–12 demo scholarships,
            student marks, and review queue.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={handleResetAll}
            leftIcon={<RotateCcw className="h-4 w-4" />}
          >
            Reset All Demo Data
          </Button>
        </Card>
      </div>
    </AdminLayout>
  );
}
