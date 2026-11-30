import { ClipboardCheck, Download, TrendingUp } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  CLASS_DISTRIBUTION_METRICS,
  PERFORMANCE_DISTRIBUTION_METRICS,
} from '@/data/admin';
import { BreakdownBars, MonthlyBarChart } from '@/features/admin/SimpleCharts';
import { useAppStore } from '@/store/useAppStore';

export function AdminReportsPage() {
  const scholarships = useAppStore((s) => s.scholarships);
  const applications = useAppStore((s) => s.submittedApplications);
  const pushToast = useAppStore((s) => s.pushToast);

  const byApplicationStatus = Object.entries(
    applications.reduce<Record<string, number>>((acc, a) => {
      acc[a.status] = (acc[a.status] ?? 0) + 1;
      return acc;
    }, {}),
  );

  const byPaymentStatus = Object.entries(
    applications.reduce<Record<string, number>>((acc, a) => {
      acc[a.payment.status] = (acc[a.payment.status] ?? 0) + 1;
      return acc;
    }, {}),
  );

  const handleExportCsv = () => {
    const header = 'Ref,Student,Class,MatricInstitution,Marks%,AppStatus,PaymentStatus\n';
    const rows = applications
      .map(
        (a) =>
          `"${a.referenceNumber}","${a.personal.fullName}","${a.education.currentClass}","${a.education.matricInstitutionName}",${a.academic.percentage},"${a.status}","${a.payment.status}"`,
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'scholar-motive-applications-report.csv';
    link.click();
    URL.revokeObjectURL(url);
    pushToast({
      title: 'CSV report exported',
      description: `Downloaded ${applications.length} application rows.`,
      variant: 'success',
    });
  };

  return (
    <AdminLayout
      title="Reports & Analytics"
      subtitle="Applications by class, status, marks performance, and payment statuses (Demo)."
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#102A43]">
            <TrendingUp className="h-5 w-5 text-[#1D4ED8]" />
            <span>Classes 9–12 Summary ({scholarships.length} programs)</span>
          </div>
          <Button
            size="sm"
            onClick={handleExportCsv}
            leftIcon={<Download className="h-4 w-4" />}
          >
            Export Applications CSV
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <MonthlyBarChart
            title="Applications by Class (Demo)"
            subtitle="Class 9, 10, 11, and 12 counts"
            data={CLASS_DISTRIBUTION_METRICS}
          />
          <BreakdownBars
            title="Academic Percentage Distribution"
            subtitle="Marks brackets across applicants"
            data={PERFORMANCE_DISTRIBUTION_METRICS}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#102A43]">
              <ClipboardCheck className="h-5 w-5 text-[#1D4ED8]" />
              Applications by Status
            </h2>
            <div className="mt-4 space-y-2.5">
              {byApplicationStatus.map(([status, count]) => (
                <div
                  key={status}
                  className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3.5 text-sm"
                >
                  <span className="font-semibold text-[#102A43]">{status}</span>
                  <Badge variant="sky">{count} application(s)</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-bold text-[#102A43]">
              Payments Breakdown
            </h2>
            <div className="mt-4 space-y-2.5">
              {byPaymentStatus.map(([status, count]) => (
                <div
                  key={status}
                  className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3.5 text-sm"
                >
                  <span className="font-bold text-[#102A43]">{status}</span>
                  <Badge variant="blue">{count} record(s)</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
