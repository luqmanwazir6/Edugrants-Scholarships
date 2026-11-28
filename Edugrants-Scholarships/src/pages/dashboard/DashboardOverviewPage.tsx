import { useMemo } from 'react';
import {
  ArrowRight,
  Bookmark,
  Calculator,
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  Sparkles,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/features/applications/StatusBadge';
import { ScholarshipCard } from '@/features/scholarships/ScholarshipCard';
import { useAppStore } from '@/store/useAppStore';
import { calculatePercentage, evaluateStudentEligibility } from '@/utils/eligibility';
import { formatDate, formatDeadlineRelative } from '@/utils/format';

export function DashboardOverviewPage() {
  const profile = useAppStore((s) => s.studentProfile);
  const scholarships = useAppStore((s) => s.scholarships);
  const savedIds = useAppStore((s) => s.savedIds);
  const applications = useAppStore((s) => s.applications);

  const studentPercentage = calculatePercentage(
    profile.obtainedMarks,
    profile.totalMarks,
  );

  const profileCompletion = useMemo(() => {
    const checks = [
      profile.fullName,
      profile.dateOfBirth,
      profile.phone,
      profile.address,
      profile.guardianName,
      profile.schoolOrCollege,
      profile.obtainedMarks > 0 ? 'ok' : '',
      profile.rollNumber,
      profile.documents.length > 0 ? 'ok' : '',
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [profile]);

  const eligibilityResults = useMemo(
    () =>
      scholarships.map((sch) => ({
        scholarship: sch,
        result: evaluateStudentEligibility(profile, sch),
      })),
    [scholarships, profile],
  );

  const eligibleGrants = eligibilityResults.filter((item) => item.result.eligible);

  const upcomingDeadlines = useMemo(() => {
    return [...scholarships]
      .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
      .slice(0, 4);
  }, [scholarships]);

  return (
    <DashboardLayout
      title={`Welcome, ${profile.fullName.split(' ')[0]}`}
      subtitle={`${profile.currentClass} · ${profile.schoolOrCollege} · ${profile.obtainedMarks}/${profile.totalMarks} (${studentPercentage}%)`}
    >
      <div className="space-y-8">
        {/* Top Banner + Profile Completion */}
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Card className="relative overflow-hidden border-none bg-gradient-to-br from-[#2F80ED] via-[#4F98F3] to-[#69B3F0] text-white">
            <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                  <Sparkles className="h-3.5 w-3.5 text-[#FFC928]" />
                  {profile.currentClass} · {profile.studyStream} · {studentPercentage}% Marks
                </span>
                <h2 className="text-2xl font-extrabold">
                  {eligibleGrants.length} D.I. Khan scholarships match your profile
                </h2>
                <p className="max-w-lg text-sm text-white/90">
                  Institution: {profile.schoolOrCollege}. Keep your marks and
                  documents verified for faster committee review.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2.5">
                <Link to="/scholarships">
                  <Button
                    variant="accent"
                    size="sm"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Browse Grants
                  </Button>
                </Link>
                <Link to="/dashboard/academic-records">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-white/50 bg-white/95 text-[#14213D]"
                  >
                    Update Marks
                  </Button>
                </Link>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Profile Completion
                </p>
                <p className="mt-1 text-2xl font-extrabold text-[#14213D]">
                  {profileCompletion}%
                </p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#16A34A]/10 text-[#16A34A]">
                <UserCheck className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#E5EAF2]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2F80ED] to-[#16A34A]"
                style={{ width: `${profileCompletion}%` }}
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-[#64748B]">
              <span>
                {profile.documents.filter((d) => d.status === 'Verified').length}/
                {profile.documents.length} docs verified
              </span>
              <Link
                to="/dashboard/profile"
                className="font-semibold text-[#2F80ED] hover:underline"
              >
                Edit Profile →
              </Link>
            </div>
          </Card>
        </div>

        {/* Summary KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: 'Eligible Grants',
              value: eligibleGrants.length,
              icon: CheckCircle2,
              tone: 'bg-[#16A34A]/10 text-[#16A34A]',
              to: '/scholarships',
            },
            {
              label: 'Current Percentage',
              value: `${studentPercentage}%`,
              icon: Calculator,
              tone: 'bg-[#2F80ED]/10 text-[#2F80ED]',
              to: '/dashboard/academic-records',
            },
            {
              label: 'My Applications',
              value: applications.length,
              icon: ClipboardList,
              tone: 'bg-[#FFC928]/25 text-[#9A6B00]',
              to: '/dashboard/applications',
            },
            {
              label: 'Saved & Documents',
              value: `${savedIds.length} / ${profile.documents.length}`,
              icon: FileCheck2,
              tone: 'bg-[#69B3F0]/20 text-[#1B6EC2]',
              to: '/dashboard/documents',
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Link key={stat.label} to={stat.to}>
                <Card hoverable className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-[#14213D]">
                      {stat.value}
                    </p>
                  </div>
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${stat.tone}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Eligibility Breakdown Table: Who gets what & why */}
        <Card>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#14213D]">
                Your Eligibility Breakdown Across D.I. Khan Grants
              </h2>
              <p className="text-xs text-[#64748B]">
                Checked against {profile.currentClass}, {studentPercentage}% marks,
                institution, and PKR {profile.monthlyFamilyIncomePkr.toLocaleString()}{' '}
                monthly income.
              </p>
            </div>
            <Link to="/dashboard/documents">
              <Button variant="outline" size="sm">
                Manage Documents
              </Button>
            </Link>
          </div>
          <div className="space-y-2.5">
            {eligibilityResults.map(({ scholarship, result }) => (
              <div
                key={scholarship.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[#E5EAF2] bg-[#F5F9FF]/50 p-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    {result.eligible ? (
                      <Badge variant="success">
                        <CheckCircle2 className="h-3 w-3" />
                        Eligible
                      </Badge>
                    ) : (
                      <Badge variant="yellow">
                        <XCircle className="h-3 w-3" />
                        Not Eligible
                      </Badge>
                    )}
                    <Link
                      to={`/scholarships/${scholarship.slug}`}
                      className="text-sm font-bold text-[#14213D] hover:text-[#2F80ED]"
                    >
                      {scholarship.title}
                    </Link>
                  </div>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {result.eligible
                      ? result.missingRequiredDocs.length > 0
                        ? `Eligible — upload/verify: ${result.missingRequiredDocs.join(', ')}`
                        : 'Eligible & all required document categories uploaded'
                      : result.reasonsFail[0]}
                  </p>
                </div>
                <Link to={`/apply/${scholarship.slug}`} className="shrink-0">
                  <Button size="sm" variant={result.eligible ? 'primary' : 'outline'}>
                    {result.eligible ? 'Apply Now' : 'View Rules'}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </Card>

        {/* Applications Snapshot + Upcoming Deadlines */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#14213D]">
                My Applications
              </h2>
              <Link
                to="/dashboard/applications"
                className="text-xs font-semibold text-[#2F80ED] hover:underline"
              >
                View All ({applications.length})
              </Link>
            </div>
            <div className="space-y-3">
              {applications.slice(0, 3).map((app) => {
                const sch = scholarships.find((s) => s.id === app.scholarshipId);
                if (!sch) return null;
                return (
                  <div
                    key={app.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-3.5"
                  >
                    <div className="min-w-0">
                      <Link
                        to={`/scholarships/${sch.slug}`}
                        className="block truncate text-sm font-bold text-[#14213D] hover:text-[#2F80ED]"
                      >
                        {sch.title}
                      </Link>
                      <p className="text-xs text-[#64748B]">
                        {app.progressPercent}% progress · {app.attachedDocIds.length} docs
                      </p>
                    </div>
                    <StatusBadge status={app.status} />
                  </div>
                );
              })}
            </div>
          </Card>

          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#14213D]">
                Upcoming Deadlines
              </h2>
              <Badge variant="yellow">Priority Dates</Badge>
            </div>
            <div className="space-y-3">
              {upcomingDeadlines.map((item) => (
                <Link
                  key={item.id}
                  to={`/scholarships/${item.slug}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E5EAF2] bg-white p-3.5 transition hover:border-[#69B3F0]"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#14213D]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {item.classLevels.join(', ')} · Min {item.minPercentage}%
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="flex items-center justify-end gap-1 text-xs font-bold text-[#2F80ED]">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDeadlineRelative(item.deadline)}
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      {formatDate(item.deadline)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        </div>

        {/* Recommended Eligible Scholarships */}
        <div>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-[#14213D]">
                Recommended for {profile.currentClass}
              </h2>
              <p className="text-xs text-[#64748B]">
                Based on your marks ({studentPercentage}%) and D.I. Khan enrollment
              </p>
            </div>
            <Link to="/dashboard/saved" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2F80ED] hover:underline">
              <Bookmark className="h-3.5 w-3.5" />
              Saved ({savedIds.length})
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {(eligibleGrants.length > 0
              ? eligibleGrants.map((g) => g.scholarship)
              : scholarships
            )
              .slice(0, 3)
              .map((item, idx) => (
                <ScholarshipCard key={item.id} scholarship={item} index={idx} />
              ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
