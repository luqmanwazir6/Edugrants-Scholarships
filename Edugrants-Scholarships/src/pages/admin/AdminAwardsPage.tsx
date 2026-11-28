import { useMemo, useState } from 'react';
import { Award, CheckCircle2, Clock } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { useAppStore } from '@/store/useAppStore';
import type { AwardStatus } from '@/types/admin';

const statusBadgeMap: Record<
  AwardStatus,
  'blue' | 'yellow' | 'success' | 'neutral' | 'danger'
> = {
  Approved: 'blue',
  'Pending Distribution': 'yellow',
  Distributed: 'success',
  Completed: 'success',
  Cancelled: 'danger',
};

export function AdminAwardsPage() {
  const [statusFilter, setStatusFilter] = useState('all');

  const awards = useAppStore((s) => s.awards);
  const updateAwardStatus = useAppStore((s) => s.updateAwardStatus);

  const filtered = useMemo(() => {
    if (statusFilter === 'all') return awards;
    return awards.filter((a) => a.status === statusFilter);
  }, [awards, statusFilter]);

  const pendingCount = awards.filter(
    (a) => a.status === 'Approved' || a.status === 'Pending Distribution',
  ).length;
  const completedCount = awards.filter(
    (a) => a.status === 'Distributed' || a.status === 'Completed',
  ).length;

  return (
    <AdminLayout
      title="Scholarship Awards & Distribution"
      subtitle="Manage approved Class 9–12 recipients, non-cash benefits (fees, books) and stipends (demo-only)."
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-[#64748B]">Total Awards</p>
              <p className="mt-1 text-2xl font-extrabold text-[#14213D]">
                {awards.length}
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2F80ED]/10 text-[#2F80ED]">
              <Award className="h-5 w-5" />
            </div>
          </Card>

          <Card className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-[#64748B]">Pending Distribution</p>
              <p className="mt-1 text-2xl font-extrabold text-[#14213D]">
                {pendingCount}
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFC928]/25 text-[#9A6B00]">
              <Clock className="h-5 w-5" />
            </div>
          </Card>

          <Card className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-[#64748B]">Distributed / Completed</p>
              <p className="mt-1 text-2xl font-extrabold text-[#14213D]">
                {completedCount}
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#16A34A]/10 text-[#16A34A]">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </Card>
        </div>

        <Card className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#64748B]">
            Demo award distribution tracking — supports Cash Stipends, Fee Waivers,
            Books &amp; Materials, and Exam Fee Support. No real payments processed.
          </p>
          <div className="w-56">
            <Select
              aria-label="Filter award status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { label: 'All Award Statuses', value: 'all' },
                { label: 'Approved', value: 'Approved' },
                { label: 'Pending Distribution', value: 'Pending Distribution' },
                { label: 'Distributed', value: 'Distributed' },
                { label: 'Completed', value: 'Completed' },
                { label: 'Cancelled', value: 'Cancelled' },
              ]}
            />
          </div>
        </Card>

        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[840px] text-left text-sm">
              <thead className="border-b border-[#E5EAF2] bg-[#F5F9FF] text-xs font-bold uppercase text-[#64748B]">
                <tr>
                  <th className="px-6 py-3.5">Recipient</th>
                  <th className="px-4 py-3.5">Scholarship</th>
                  <th className="px-4 py-3.5">Benefit Type &amp; Value</th>
                  <th className="px-4 py-3.5">Award Date</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Update Distribution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF2]">
                {filtered.map((awd) => (
                  <tr key={awd.id} className="hover:bg-[#F5F9FF]/50">
                    <td className="px-6 py-4">
                      <p className="font-bold text-[#14213D]">{awd.studentName}</p>
                      <p className="text-xs text-[#64748B]">
                        {awd.classLevel} · {awd.schoolOrCollege}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-xs font-semibold text-[#14213D]">
                      {awd.scholarshipTitle}
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="sky">{awd.benefitType}</Badge>
                      <p className="mt-1 text-xs font-medium text-[#2F80ED]">
                        {awd.awardValue}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-xs text-[#64748B]">
                      {awd.awardDate}
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant={statusBadgeMap[awd.status]}>{awd.status}</Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-block w-48">
                        <Select
                          aria-label={`Update status for ${awd.studentName}`}
                          value={awd.status}
                          onChange={(e) =>
                            updateAwardStatus(awd.id, e.target.value as AwardStatus)
                          }
                          options={[
                            { label: 'Approved', value: 'Approved' },
                            { label: 'Pending Distribution', value: 'Pending Distribution' },
                            { label: 'Distributed', value: 'Distributed' },
                            { label: 'Completed', value: 'Completed' },
                            { label: 'Cancelled', value: 'Cancelled' },
                          ]}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
