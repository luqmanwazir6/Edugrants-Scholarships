import { Building2, Download, TrendingUp } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  ADMIN_STUDENTS,
  CLASS_DISTRIBUTION_METRICS,
  PERFORMANCE_DISTRIBUTION_METRICS,
} from '@/data/admin';
import { BreakdownBars, MonthlyBarChart } from '@/features/admin/SimpleCharts';
import { useAppStore } from '@/store/useAppStore';

export function AdminReportsPage() {
  const scholarships = useAppStore((s) => s.scholarships);
  const adminApplications = useAppStore((s) => s.adminApplications);
  const awards = useAppStore((s) => s.awards);
  const pushToast = useAppStore((s) => s.pushToast);

  const byInstitution = Object.entries(
    ADMIN_STUDENTS.reduce<Record<string, number>>((acc, s) => {
      acc[s.schoolOrCollege] = (acc[s.schoolOrCollege] ?? 0) + 1;
      return acc;
    }, {}),
  );

  const byStatus = Object.entries(
    adminApplications.reduce<Record<string, number>>((acc, a) => {
      acc[a.status] = (acc[a.status] ?? 0) + 1;
      return acc;
    }, {}),
  );

  const handleExportCsv = () => {
    const header = 'Scholarship,Classes,Type,MinMarks%,Status,Deadline\n';
    const rows = scholarships
      .map(
        (s) =>
          `"${s.title}","${s.classLevels.join(' / ')}","${s.scholarshipType}",${s.minPercentage},"${s.status}","${s.deadline}"`,
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'edugrants-dik-scholarships-report.csv';
    link.click();
    URL.revokeObjectURL(url);
    pushToast({
      title: 'D.I. Khan report exported',
      description: `Downloaded ${scholarships.length} scholarship entries.`,
      variant: 'success',
    });
  };

  return (
    <AdminLayout
      title="Reports & Analytics (D.I. Khan Demo)"
      subtitle="Students by class & institution, application outcomes, verification, and award distribution."
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#14213D]">
            <TrendingUp className="h-5 w-5 text-[#2F80ED]" />
            <span>Dera Ismail Khan Classes 9–12 Reporting Cycle</span>
          </div>
          <Button
            size="sm"
            onClick={handleExportCsv}
            leftIcon={<Download className="h-4 w-4" />}
          >
            Export Scholarships CSV
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <MonthlyBarChart
            title="Students vs. Awarded Grants by Class"
            subtitle="Class 9, 10, 11, and 12 participation (Demo)"
            data={CLASS_DISTRIBUTION_METRICS}
          />
          <BreakdownBars
            title="Academic Performance Distribution"
            subtitle="Share of reviewed applicants by percentage tier"
            data={PERFORMANCE_DISTRIBUTION_METRICS}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#14213D]">
              <Building2 className="h-5 w-5 text-[#2F80ED]" />
              Students by D.I. Khan Institution
            </h2>
            <div className="mt-4 space-y-2.5">
              {byInstitution.map(([inst, count]) => (
                <div
                  key={inst}
                  className="flex items-center justify-between rounded-xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-3.5 text-sm"
                >
                  <span className="font-semibold text-[#14213D]">{inst}</span>
                  <Badge variant="sky">{count} demo student(s)</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-bold text-[#14213D]">
              Applications by Review Status &amp; Awards ({awards.length})
            </h2>
            <div className="mt-4 space-y-2.5">
              {byStatus.map(([status, count]) => (
                <div
                  key={status}
                  className="flex items-center justify-between rounded-xl border border-[#E5EAF2] bg-white p-3.5 text-sm"
                >
                  <span className="font-bold text-[#14213D]">{status}</span>
                  <Badge variant="blue">{count} application(s)</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
