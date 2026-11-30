import {
  ArrowRight,
  Building2,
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
  const institutions = useAppStore((s) => s.institutions);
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
      subtitle="Manage D.I. Khan Class 9–12 applications, documents, payments, institutions, and scholarships."
    >
      <div className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: 'Total Applications',
              value: applications.length,
              sub: `${pendingReviews} pending review`,
              icon: ClipboardCheck,
              tone: 'bg-[#2F80ED]/10 text-[#2F80ED]',
              to: '/admin/applications',
            },
            {
              label: 'Student Records',
              value: applications.length,
              sub: 'Classes 9, 10, 11 & 12',
              icon: Users,
              tone: 'bg-[#69B3F0]/20 text-[#1B6EC2]',
              to: '/admin/students',
            },
            {
              label: 'Pending Payments',
              value: pendingPayments,
              sub: 'Manual verification queue',
              icon: CreditCard,
              tone: 'bg-[#FFC928]/25 text-[#9A6B00]',
              to: '/admin/payments',
            },
            {
              label: 'Docs Awaiting Review',
              value: docsPending,
              sub: 'Marksheets, B-Forms & Income',
              icon: FileCheck2,
              tone: 'bg-purple-100 text-purple-700',
              to: '/admin/documents',
            },
            {
              label: 'Schools & Colleges',
              value: institutions.length,
              sub: 'D.I. Khan Directory',
              icon: Building2,
              tone: 'bg-[#2F80ED]/10 text-[#2F80ED]',
              to: '/admin/institutions',
            },
            {
              label: 'Scholarships',
              value: scholarships.length,
              sub: 'Configurable Class 9–12',
              icon: GraduationCap,
              tone: 'bg-[#16A34A]/10 text-[#16A34A]',
              to: '/admin/scholarships',
            },
            {
              label: 'Approved Applications',
              value: approvedCount,
              sub: 'Committee cleared',
              icon: ShieldCheck,
              tone: 'bg-[#16A34A]/10 text-[#16A34A]',
              to: '/admin/applications',
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Link key={stat.label} to={stat.to}>
                <Card hoverable className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">{stat.label}</p>
                    <p className="mt-1.5 text-2xl font-extrabold text-[#14213D]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#64748B]">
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
            title="Applications by Class (Demo)"
            subtitle="Distribution across Class 9, 10, 11, and 12"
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
              <h2 className="text-lg font-bold text-[#14213D]">
                Latest Applications
              </h2>
              <Link
                to="/admin/applications"
                className="text-xs font-semibold text-[#2F80ED] hover:underline"
              >
                Open Review Queue →
              </Link>
            </div>
            <div className="space-y-3">
              {applications.slice(0, 4).map((app) => (
                <div
                  key={app.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-3.5 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-bold text-[#14213D]">
                      {app.personal.fullName} ({app.referenceNumber})
                    </p>
                    <p className="truncate text-xs text-[#64748B]">
                      {app.school.currentClass} · {app.academic.percentage}% · Payment:{' '}
                      {app.payment.status}
                    </p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-bold text-[#14213D]">Admin Queues</h2>
            <div className="mt-4 space-y-2.5">
              {[
                { label: 'Review Applications', to: '/admin/applications' },
                { label: 'Verify Payments & Proofs', to: '/admin/payments' },
                { label: 'Verify Uploaded Documents', to: '/admin/documents' },
                { label: 'Configure Fees & Methods', to: '/admin/settings' },
              ].map((q) => (
                <Link
                  key={q.label}
                  to={q.to}
                  className="flex items-center justify-between rounded-xl border border-[#E5EAF2] px-4 py-3 text-sm font-semibold text-[#14213D] transition hover:border-[#2F80ED] hover:bg-[#F5F9FF]"
                >
                  <span>{q.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#2F80ED]" />
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
