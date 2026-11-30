import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { StatusBadge } from '@/features/applications/StatusBadge';
import { applicationService } from '@/services/applicationService';
import type { SubmittedApplication } from '@/types/application';

export function StatusLookupPage() {
  const [reference, setReference] = useState('SM-2026-101');
  const [phone, setPhone] = useState('03339900123');
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<SubmittedApplication | null>(null);

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    const res = await applicationService.lookupByRefAndPhone(reference, phone);
    setResult(res.data);
    setSearched(true);
  };

  return (
    <PublicLayout>
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-12">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold text-[#102A43] sm:text-4xl">
            Application Status Lookup (Demo)
          </h1>
          <p className="mt-2 text-sm text-[#334155] sm:text-base">
            Enter your Application Reference Number and Phone Number to view your
            current review and payment status.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-2xl space-y-6 bg-[#FFFFFF] px-4 py-12 sm:px-6">
        <Card>
          <div className="mb-4 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3 text-xs text-[#64748B]">
            Demo lookup preview (backend verification will power live lookups in the
            next phase). Try pre-filled demo values: <strong>SM-2026-101</strong> +{' '}
            <strong>03339900123</strong>.
          </div>

          <form onSubmit={handleLookup} className="space-y-4">
            <Input
              label="Application Reference Number"
              placeholder="e.g., SM-2026-101"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
            />
            <Input
              label="Registered Phone Number"
              placeholder="e.g., 03339900123"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <Button
              type="submit"
              className="w-full"
              leftIcon={<Search className="h-4 w-4" />}
            >
              Check Application Status
            </Button>
          </form>
        </Card>

        {searched && !result && (
          <Card className="border-red-200 bg-red-50/40 text-center">
            <AlertCircle className="mx-auto h-7 w-7 text-red-600" />
            <p className="mt-2 text-sm font-bold text-[#102A43]">
              No matching demo application found
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Verify your reference number and phone number, or submit a new
              application.
            </p>
          </Card>
        )}

        {result && (
          <Card className="space-y-4 border-[#1D4ED8]/40">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <div>
                <p className="text-xs font-semibold text-[#64748B]">
                  Reference: {result.referenceNumber}
                </p>
                <h2 className="text-lg font-extrabold text-[#102A43]">
                  {result.personal.fullName}
                </h2>
              </div>
              <StatusBadge status={result.status} />
            </div>

            <div className="grid gap-3 text-xs sm:grid-cols-2">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3">
                <p className="text-[#64748B]">Scholarship</p>
                <p className="mt-0.5 font-bold text-[#102A43]">
                  {result.scholarshipTitle}
                </p>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3">
                <p className="text-[#64748B]">Class &amp; Marks</p>
                <p className="mt-0.5 font-bold text-[#102A43]">
                  {result.education.currentClass} · {result.academic.obtainedMarks}/
                  {result.academic.totalMarks} ({result.academic.percentage}%)
                </p>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3 sm:col-span-2">
                <p className="text-[#64748B]">
                  Matric Completed From (School/College Name)
                </p>
                <p className="mt-0.5 font-bold text-[#102A43]">
                  {result.education.matricInstitutionName || 'Not specified'}
                </p>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3">
                <p className="text-[#64748B]">Payment Status</p>
                <div className="mt-1">
                  <Badge
                    variant={
                      result.payment.status === 'Paid'
                        ? 'success'
                        : result.payment.status === 'Pending Verification'
                          ? 'yellow'
                          : 'neutral'
                    }
                  >
                    {result.payment.status}
                  </Badge>
                </div>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3">
                <p className="text-[#64748B]">Submitted Date</p>
                <p className="mt-0.5 font-bold text-[#102A43]">
                  {result.submittedAt}
                </p>
              </div>
            </div>

            {result.missingInfoMessage && (
              <div className="rounded-xl border border-[#FFC928] bg-[#FFC928]/15 p-3 text-xs font-medium text-[#102A43]">
                <strong>Action Requested:</strong> {result.missingInfoMessage}
              </div>
            )}

            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase text-[#64748B]">
                Review Updates
              </p>
              {result.history.map((h) => (
                <div
                  key={h.id}
                  className="flex items-center justify-between text-xs text-[#64748B]"
                >
                  <span className="flex items-center gap-1.5 text-[#0F172A]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                    {h.action}
                  </span>
                  <span>{h.date}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link to="/apply">
                <Button variant="outline" size="sm">
                  Start Another Application
                </Button>
              </Link>
            </div>
          </Card>
        )}
      </section>
    </PublicLayout>
  );
}
