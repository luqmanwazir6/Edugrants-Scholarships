import { useEffect } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calendar,
  CheckCircle2,
  FileText,
  GraduationCap,
  MapPin,
  School,
  Share2,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { ScholarshipCard } from '@/features/scholarships/ScholarshipCard';
import { useScholarshipDetailQuery } from '@/hooks/useScholarships';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/utils/cn';
import { evaluateStudentEligibility } from '@/utils/eligibility';
import { formatDate, formatDeadlineRelative } from '@/utils/format';

export function ScholarshipDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useScholarshipDetailQuery(id);
  const scholarship = data?.data ?? null;

  const allScholarships = useAppStore((s) => s.scholarships);
  const studentProfile = useAppStore((s) => s.studentProfile);
  const savedIds = useAppStore((s) => s.savedIds);
  const applications = useAppStore((s) => s.applications);
  const toggleSave = useAppStore((s) => s.toggleSaveScholarship);
  const recordRecentlyViewed = useAppStore((s) => s.recordRecentlyViewed);
  const pushToast = useAppStore((s) => s.pushToast);

  useEffect(() => {
    if (scholarship?.id) {
      recordRecentlyViewed(scholarship.id);
    }
  }, [scholarship?.id, recordRecentlyViewed]);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      pushToast({
        title: 'Link copied to clipboard',
        description: scholarship?.title,
        variant: 'success',
      });
    } catch {
      pushToast({ title: 'Share link ready', description: shareUrl, variant: 'info' });
    }
  };

  if (isLoading) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-12 sm:px-6">
          <Skeleton className="h-64 w-full rounded-3xl" />
          <Skeleton className="h-48 w-full rounded-2xl" />
        </div>
      </PublicLayout>
    );
  }

  if (!scholarship) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <EmptyState
            title="Scholarship not found"
            description="This demo scholarship listing may have been removed."
            action={
              <Button onClick={() => navigate('/scholarships')}>
                Back to Explorer
              </Button>
            }
          />
        </div>
      </PublicLayout>
    );
  }

  const isSaved = savedIds.includes(scholarship.id);
  const existingApp = applications.find((a) => a.scholarshipId === scholarship.id);
  const eligibility = evaluateStudentEligibility(studentProfile, scholarship);

  const related = allScholarships
    .filter((item) => item.id !== scholarship.id)
    .slice(0, 3);

  return (
    <PublicLayout>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Link
          to="/scholarships"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] transition hover:text-[#2F80ED]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Scholarships</span>
        </Link>

        <div className="mt-5 overflow-hidden rounded-3xl border border-[#E5EAF2] bg-white shadow-[0_20px_50px_-15px_rgba(20,33,61,0.12)]">
          <div className="relative h-56 w-full overflow-hidden sm:h-68">
            <img
              src={scholarship.imageUrl}
              alt={scholarship.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/85 via-[#14213D]/35 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="yellow">{scholarship.scholarshipType}</Badge>
                <Badge variant="sky">{scholarship.classLevels.join(' · ')}</Badge>
                <Badge variant={scholarship.status === 'Open' ? 'success' : 'neutral'}>
                  {scholarship.status}
                </Badge>
                {scholarship.isDemoData && <Badge variant="navy">Demo Listing</Badge>}
              </div>
              <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
                {scholarship.title}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-white/90">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <School className="h-4 w-4 text-[#FFC928]" />
                  {scholarship.institutionScope}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#69B3F0]" />
                  {scholarship.tehsil}, Dera Ismail Khan
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5EAF2] bg-[#F5F9FF]/70 px-6 py-4">
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <p className="text-xs font-medium text-[#64748B]">Support / Amount</p>
                <p className="text-sm font-bold text-[#2F80ED]">
                  {scholarship.awardAmount}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#64748B]">Minimum Marks</p>
                <p className="text-sm font-bold text-[#14213D]">
                  {scholarship.minPercentage}% Required
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#64748B]">Deadline</p>
                <p className="flex items-center gap-1.5 text-sm font-bold text-[#14213D]">
                  <Calendar className="h-4 w-4 text-[#2F80ED]" />
                  {formatDate(scholarship.deadline)} ·{' '}
                  <span className="text-[#16A34A]">
                    {formatDeadlineRelative(scholarship.deadline)}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => toggleSave(scholarship.id)}
                leftIcon={
                  <Bookmark className={cn('h-4 w-4', isSaved && 'fill-current text-[#FFC928]')} />
                }
              >
                {isSaved ? 'Saved' : 'Save'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                leftIcon={<Share2 className="h-4 w-4" />}
              >
                Share
              </Button>
              <Button
                variant="accent"
                size="sm"
                onClick={() => navigate(`/apply/${scholarship.slug}`)}
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                {existingApp ? `Application (${existingApp.status})` : 'Start 8-Step Application'}
              </Button>
            </div>
          </div>
        </div>

        {/* Live Student Profile Eligibility Check Banner */}
        <Card
          className={cn(
            'mt-6 border-2',
            eligibility.eligible
              ? 'border-[#16A34A]/35 bg-[#16A34A]/5'
              : 'border-[#FFC928]/60 bg-[#FFC928]/10',
          )}
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                {eligibility.eligible ? (
                  <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-[#9A6B00]" />
                )}
                <h2 className="text-base font-extrabold text-[#14213D]">
                  {eligibility.eligible
                    ? `Eligible Based on Your Profile (${studentProfile.currentClass} · ${eligibility.studentPercentage}%)`
                    : `Eligibility Notice for ${studentProfile.fullName} (${studentProfile.currentClass} · ${eligibility.studentPercentage}%)`}
                </h2>
              </div>

              {eligibility.reasonsFail.length > 0 ? (
                <ul className="space-y-1 pl-7 text-xs font-medium text-[#9A6B00]">
                  {eligibility.reasonsFail.map((reason) => (
                    <li key={reason}>• Missing / Unmet: {reason}</li>
                  ))}
                </ul>
              ) : (
                <p className="pl-7 text-xs text-[#16A34A]">
                  Your class, marks ({studentProfile.obtainedMarks}/
                  {studentProfile.totalMarks} = {eligibility.studentPercentage}%),
                  and institution meet this scholarship&apos;s criteria.{' '}
                  {eligibility.missingRequiredDocs.length > 0
                    ? `Missing required docs: ${eligibility.missingRequiredDocs.join(', ')}.`
                    : 'All required document categories are ready in your vault.'}
                </p>
              )}
            </div>

            <div className="flex shrink-0 gap-2">
              <Link to="/dashboard/academic-records">
                <Button variant="outline" size="sm">
                  Update Marks
                </Button>
              </Link>
              <Button
                size="sm"
                onClick={() => navigate(`/apply/${scholarship.slug}`)}
              >
                Open Application Wizard
              </Button>
            </div>
          </div>
        </Card>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-bold text-[#14213D]">
                Program Overview &amp; Criteria
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                {scholarship.description}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F5F9FF] p-4">
                  <p className="text-xs font-bold uppercase text-[#64748B]">
                    Academic Requirement
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#14213D]">
                    {scholarship.academicRequirementNote}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F5F9FF] p-4">
                  <p className="text-xs font-bold uppercase text-[#64748B]">
                    Financial Criteria
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#14213D]">
                    {scholarship.financialCriteriaNote}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Eligible Study Groups / Streams
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {scholarship.streams.map((stream) => (
                    <Badge key={stream} variant="blue">
                      {stream}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>

            {/* Clear Who Gets It vs Who Does Not Get It */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-[#16A34A]/30">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[#14213D]">
                  <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
                  Who Can Get This Scholarship
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {scholarship.whoGetsIt.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#14213D]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="border-red-200">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[#14213D]">
                  <XCircle className="h-5 w-5 text-red-600" />
                  Who Is Not Eligible
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {scholarship.whoDoesNotGetIt.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#64748B]"
                    >
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* Dynamic Required vs Optional Documents */}
            <Card>
              <h2 className="flex items-center gap-2 text-xl font-bold text-[#14213D]">
                <FileText className="h-5 w-5 text-[#2F80ED]" />
                Configurable Document Requirements
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Only upload the documents listed below for this specific scholarship.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {scholarship.requiredDocuments.map((doc) => {
                  const matchedStudentDoc = studentProfile.documents.find(
                    (sd) => sd.category === doc.category,
                  );
                  return (
                    <div
                      key={doc.id}
                      className="rounded-xl border border-[#E5EAF2] bg-[#F5F9FF]/70 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Badge
                          variant={
                            doc.requirement === 'Required' ? 'blue' : 'neutral'
                          }
                        >
                          {doc.requirement}
                        </Badge>
                        {matchedStudentDoc ? (
                          <Badge
                            variant={
                              matchedStudentDoc.status === 'Verified'
                                ? 'success'
                                : matchedStudentDoc.status === 'Rejected'
                                  ? 'danger'
                                  : 'sky'
                            }
                          >
                            {matchedStudentDoc.status}
                          </Badge>
                        ) : (
                          <Badge variant="yellow">Missing</Badge>
                        )}
                      </div>
                      <p className="mt-2.5 text-sm font-bold text-[#14213D]">
                        {doc.label}
                      </p>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        Category: {doc.category}
                      </p>
                      {doc.note && (
                        <p className="mt-1 text-[11px] text-[#64748B]">{doc.note}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card>
              <h2 className="flex items-center gap-2 text-xl font-bold text-[#14213D]">
                <Sparkles className="h-5 w-5 text-[#FFC928]" />
                Benefits &amp; Support Included
              </h2>
              <ul className="mt-4 space-y-2.5">
                {scholarship.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-[#14213D]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <aside className="space-y-5">
            <Card className="sticky top-24">
              <h3 className="text-base font-bold text-[#14213D]">
                Scholarship Summary
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-2 border-b border-[#E5EAF2] pb-2">
                  <dt className="text-[#64748B]">Eligible Classes</dt>
                  <dd className="text-right font-semibold text-[#14213D]">
                    {scholarship.classLevels.join(', ')}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[#E5EAF2] pb-2">
                  <dt className="text-[#64748B]">Type</dt>
                  <dd className="font-semibold text-[#14213D]">
                    {scholarship.scholarshipType}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[#E5EAF2] pb-2">
                  <dt className="text-[#64748B]">Min Marks %</dt>
                  <dd className="font-semibold text-[#16A34A]">
                    {scholarship.minPercentage}%
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[#E5EAF2] pb-2">
                  <dt className="text-[#64748B]">Benefit Type</dt>
                  <dd className="font-semibold text-[#14213D]">
                    {scholarship.benefitCategory}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#64748B]">Eligible Campuses</dt>
                  <dd className="text-right font-semibold text-[#14213D]">
                    {scholarship.eligibleInstitutions.length} listed
                  </dd>
                </div>
              </dl>

              <div className="mt-6 space-y-2.5">
                <Button
                  className="w-full"
                  onClick={() => navigate(`/apply/${scholarship.slug}`)}
                  rightIcon={<GraduationCap className="h-4 w-4" />}
                >
                  Apply (8-Step Demo Flow)
                </Button>
                <Button
                  className="w-full"
                  variant="outline"
                  onClick={() => toggleSave(scholarship.id)}
                >
                  {isSaved ? 'Saved in Shortlist' : 'Save Scholarship'}
                </Button>
              </div>
              <p className="mt-3 text-center text-[11px] text-[#64748B]">
                Demo application workflow — no real submission is sent until backend
                integration.
              </p>
            </Card>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-extrabold text-[#14213D]">
              More D.I. Khan Class 9–12 Grants
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((item, idx) => (
                <ScholarshipCard key={item.id} scholarship={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>
    </PublicLayout>
  );
}
