import {
  Activity,
  ArrowRight,
  Award,
  Building2,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import {
  ADMIN_ACTIVITIES,
  ADMIN_STUDENTS,
  CLASS_DISTRIBUTION_METRICS,
  PERFORMANCE_DISTRIBUTION_METRICS,
} from '@/data/admin';
import { BreakdownBars, MonthlyBarChart } from '@/features/admin/SimpleCharts';
import { useAppStore } from '@/store/useAppStore';

export function AdminOverviewPage() {
  const scholarships = useAppStore((s) => s.scholarships);
  const institutions = useAppStore((s) => s.institutions);
  const adminApplications = useAppStore((s) => s.adminApplications);
  const awards = useAppStore((s) => s.awards);

  const activeScholarships = scholarships.filter(
    (s) => s.status === 'Open' || s.status === 'Closing Soon',
  ).length;
  const pendingReviews = adminApplications.filter(
    (a) => a.status === 'Submitted' || a.status === 'Under Review' || a.status === 'Documents Required',
  ).length;
  const docsPending = adminApplications.reduce(
    (sum, app) =>
      sum + app.documents.filter((d) => d.status === 'Pending' || d.status === 'Uploaded').length,
    0,
  );
  const approvedApps = adminApplications.filter(
    (a) => a.status === 'Approved' || a.status === 'Awarded',
  ).length;

  return (
    <AdminLayout
      title="Admin Overview (D.I. Khan Classes 9–12)"
      subtitle="Monitor students, schools & colleges, pending reviews, document verification, and awards."
    >
      <div className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: 'Registered Students (Demo)',
              value: ADMIN_STUDENTS.length,
              sub: 'Classes 9, 10, 11 & 12',
              icon: Users,
              tone: 'bg-[#2F80ED]/10 text-[#2F80ED]',
              to: '/admin/students',
            },
            {
              label: 'D.I. Khan Institutions',
              value: institutions.length,
              sub: 'Schools & Colleges',
              icon: Building2,
              tone: 'bg-[#69B3F0]/20 text-[#1B6EC2]',
              to: '/admin/institutions',
            },
            {
              label: 'Active / Total Scholarships',
              value: `${activeScholarships} / ${scholarships.length}`,
              sub: 'Configurable Class 9–12',
              icon: GraduationCap,
              tone: 'bg-[#16A34A]/10 text-[#16A34A]',
              to: '/admin/scholarships',
            },
            {
              label: 'Total Applications',
              value: adminApplications.length,
              sub: `${pendingReviews} pending review`,
              icon: ClipboardCheck,
              tone: 'bg-[#FFC928]/25 text-[#9A6B00]',
              to: '/admin/applications',
            },
            {
              label: 'Docs Pending Verification',
              value: docsPending,
              sub: 'Awaiting committee check',
              icon: FileCheck2,
              tone: 'bg-purple-100 text-purple-700',
              to: '/admin/documents',
            },
            {
              label: 'Approved Applications',
              value: approvedApps,
              sub: 'Committee cleared',
              icon: ShieldCheck,
              tone: 'bg-[#16A34A]/10 text-[#16A34A]',
              to: '/admin/applications',
            },
            {
              label: 'Awarded Recipients',
              value: awards.length,
              sub: 'Fee, Books & Stipends',
              icon: Award,
              tone: 'bg-[#FFC928]/25 text-[#9A6B00]',
              to: '/admin/awards',
            },
            {
              label: 'Pending Distribution',
              value: awards.filter((a) => a.status === 'Pending Distribution' || a.status === 'Approved').length,
              sub: 'Ready for issuance',
              icon: Activity,
              tone: 'bg-[#2F80ED]/10 text-[#2F80ED]',
              to: '/admin/awards',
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
            title="Students & Awards by Class (Demo)"
            subtitle="Registered students vs. awarded scholarships across Classes 9, 10, 11, and 12"
            data={CLASS_DISTRIBUTION_METRICS}
          />
          <BreakdownBars
            title="Academic Performance Distribution"
            subtitle="Percentage brackets across reviewed applicants"
            data={PERFORMANCE_DISTRIBUTION_METRICS}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#14213D]">
                <Activity className="h-5 w-5 text-[#2F80ED]" />
                Recent Committee Activity
              </h2>
              <Badge variant="sky">Demo Log</Badge>
            </div>
            <div className="space-y-3">
              {ADMIN_ACTIVITIES.map((act) => (
                <div
                  key={act.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-3.5 text-sm"
                >
                  <p className="text-[#14213D]">
                    <span className="font-bold">{act.actor}</span> {act.action}{' '}
                    <span className="font-semibold text-[#2F80ED]">{act.target}</span>
                  </p>
                  <span className="shrink-0 text-xs text-[#64748B]">
                    {act.timestamp}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-bold text-[#14213D]">
              Quick Review Queues
            </h2>
            <div className="mt-4 space-y-2.5">
              {[
                { label: 'Review Applications', to: '/admin/applications', count: adminApplications.length },
                { label: 'Verify Uploaded Documents', to: '/admin/documents', count: docsPending },
                { label: 'Manage D.I. Khan Schools & Colleges', to: '/admin/institutions', count: institutions.length },
                { label: 'Scholarship Awards & Distribution', to: '/admin/awards', count: awards.length },
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="flex items-center justify-between rounded-xl border border-[#E5EAF2] px-4 py-3 text-sm font-semibold text-[#14213D] transition hover:border-[#2F80ED] hover:bg-[#F5F9FF]"
                >
                  <span>
                    {link.label} ({link.count})
                  </span>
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
