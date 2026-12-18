import {
  ArrowRight,
  ClipboardCheck,
  CreditCard,
  FileCheck2,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/Card';
import {
  CLASS_DISTRIBUTION_METRICS,
  PERFORMANCE_DISTRIBUTION_METRICS,
} from '@/data/admin';
import { BreakdownBars, MonthlyBarChart } from '@/features/admin/SimpleCharts';
import { StatusBadge } from '@/features/applications/StatusBadge';
import { useAppStore } from '@/store/useAppStore';

export function AdminOverviewPage() {
  const scholarships = useAppStore((s) => s.scholarships);
  const applications = useAppStore((s) => s.submittedApplications);

  const pendingReviews = applications.filter(
    (a) =>
      a.status === 'Submitted' ||
      a.status === 'Under Review' ||
      a.status === 'Documents Required',
  ).length;
  const docsPending = applications.reduce(
    (sum, a) =>
      sum +
      a.documents.filter((d) => d.status === 'Uploaded' || d.status === 'Pending')
        .length,
    0,
  );
  const pendingPayments = applications.filter(
    (a) => a.payment.status === 'Pending Verification',
  ).length;
  const approvedCount = applications.filter((a) => a.status === 'Approved').length;

  return (
    <AdminLayout
      title="Admin Overview"
      subtitle="Manage Class 9–12 scholarship applications, documents, payments, and programs."
    >
      <div className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: 'Total Applications',
              value: applications.length,
              sub: `${pendingReviews} pending review`,
              icon: ClipboardCheck,
              tone: 'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]',
              to: '/admin/applications',
            },
            {
              label: 'Pending Payments',
              value: pendingPayments,
              sub: 'Awaiting TID & screenshot approval',
              icon: CreditCard,
              tone: 'bg-[#FEF9C3] text-[#854D0E] border border-[#FDE047]',
              to: '/admin/payments',
            },
            {
              label: 'Student Records',
              value: applications.length,
              sub: 'Class 9, 10, 1st Year & 2nd Year',
              icon: Users,
              tone: 'bg-[#F8FAFC] text-[#0B1F56] border border-[#E2E8F0]',
              to: '/admin/students',
            },
            {
              label: 'Docs Awaiting Review',
              value: docsPending,
              sub: 'Marksheets, B-Forms & Income',
              icon: FileCheck2,
              tone: 'bg-indigo-50 text-indigo-700 border border-indigo-200',
              to: '/admin/documents',
            },
            {
              label: 'Scholarships',
              value: scholarships.length,
              sub: 'Active Class 9–12 programs',
              icon: GraduationCap,
              tone: 'bg-emerald-50 text-[#15803D] border border-emerald-200',
              to: '/admin/scholarships',
            },
            {
              label: 'Approved Applications',
              value: approvedCount,
              sub: 'Committee approved',
              icon: ShieldCheck,
              tone: 'bg-emerald-50 text-[#15803D] border border-emerald-200',
              to: '/admin/applications',
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Link key={stat.label} to={stat.to}>
                <Card hoverable className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">{stat.label}</p>
                    <p className="mt-1.5 font-[var(--font-heading)] text-2xl font-bold text-[#0B1F56]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#334155]">
                      {stat.sub}
                    </p>
                  </div>
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${stat.tone}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <MonthlyBarChart
            title="Applications by Class"
            subtitle="Distribution across Class 9, Class 10, 1st Year, and 2nd Year"
            data={CLASS_DISTRIBUTION_METRICS}
          />
          <BreakdownBars
            title="Marks Percentage Distribution"
            subtitle="Academic score tiers across reviewed students"
            data={PERFORMANCE_DISTRIBUTION_METRICS}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
                Latest Applications
              </h2>
              <Link
                to="/admin/applications"
                className="text-xs font-semibold text-[#1D4ED8] hover:underline"
              >
                Open Review Queue →
              </Link>
            </div>
            <div className="space-y-3">
              {applications.slice(0, 4).map((app) => (
                <div
                  key={app.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3.5 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-bold text-[#0B1F56]">
                      {app.personal.fullName} ({app.referenceNumber})
                    </p>
                    <p className="truncate text-xs text-[#334155]">
                      {app.education.currentClass} · {app.academic.percentage}% · Payment:{' '}
                      {app.payment.status}
                    </p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
              Quick Actions
            </h2>
            <div className="mt-4 space-y-2.5">
              {[
                { label: 'Review Applications', to: '/admin/applications' },
                { label: 'Verify Payments & Screenshots', to: '/admin/payments' },
                { label: 'Verify Uploaded Documents', to: '/admin/documents' },
                { label: 'Configure Fees & Payment Accounts', to: '/admin/settings' },
              ].map((q) => (
                <Link
                  key={q.label}
                  to={q.to}
                  className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 text-sm font-semibold text-[#0B1F56] transition hover:border-[#1D4ED8] hover:bg-[#F8FAFC]"
                >
                  <span>{q.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#1D4ED8]" />
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
