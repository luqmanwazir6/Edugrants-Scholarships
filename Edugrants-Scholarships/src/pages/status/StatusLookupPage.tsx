import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { PaymentStatusBadge, StatusBadge } from '@/features/applications/StatusBadge';
import { applicationService } from '@/services/applicationService';
import { useAppStore } from '@/store/useAppStore';
import type { SubmittedApplication } from '@/types/application';

export function StatusLookupPage() {
  const recentSubmissions = useAppStore((s) => s.recentSubmissions);
  const [reference, setReference] = useState(
    recentSubmissions[0]?.referenceNumber ?? '',
  );
  const [phone, setPhone] = useState(recentSubmissions[0]?.phone ?? '');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<SubmittedApplication | null>(null);

  const runLookup = async (refVal: string, phoneVal: string) => {
    if (!refVal.trim() || !phoneVal.trim()) return;
    setLoading(true);
    try {
      const res = await applicationService.lookupByRefAndPhone(refVal, phoneVal);
      setResult(res.data);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    await runLookup(reference, phone);
  };

  return (
    <PublicLayout>
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-10 sm:py-12">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="font-[var(--font-heading)] text-3xl font-bold text-[#0F172A] sm:text-4xl">
            Check Application Status
          </h1>
          <p className="mt-2 text-sm text-[#475569] sm:text-base">
            Enter your Application Reference Number and Mobile Number to see if your
            form and fee payment have been approved.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-2xl space-y-6 bg-[#FFFFFF] px-4 py-8 sm:px-6 sm:py-12">
        {recentSubmissions.length > 0 && (
          <div className="rounded-2xl border border-[#DCE7F9] bg-[#F8FBFF] p-4">
            <p className="text-xs font-bold text-[#0B1F56]">
              Submitted on this device (Tap to check):
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {recentSubmissions.map((item) => (
                <button
                  key={item.referenceNumber}
                  type="button"
                  onClick={() => {
                    setReference(item.referenceNumber);
                    setPhone(item.phone);
                    void runLookup(item.referenceNumber, item.phone);
                  }}
                  className="cursor-pointer rounded-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] transition hover:border-[#1D4ED8]"
                >
                  {item.referenceNumber} · {item.fullName}
                </button>
              ))}
            </div>
          </div>
        )}

        <Card>
          <form onSubmit={handleLookup} className="space-y-4">
            <Input
              label="Application Reference Number *"
              placeholder="e.g., SM-2026-101"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
            />
            <Input
              label="Registered Mobile Number *"
              type="tel"
              placeholder="e.g., 03339900123"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <Button
              type="submit"
              isLoading={loading}
              className="w-full"
              leftIcon={<Search className="h-4 w-4" />}
            >
              Check Approval Status
            </Button>
          </form>
        </Card>

        {searched && !result && (
          <Card className="border-red-200 bg-red-50/40 text-center">
            <AlertCircle className="mx-auto h-7 w-7 text-red-600" />
            <p className="mt-2 text-sm font-bold text-[#0B1F56]">
              No matching application found
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Double-check your Reference Number and Mobile Number, or submit a new
              application.
            </p>
          </Card>
        )}

        {result && (
          <Card className="space-y-5 border-[#1D4ED8]/35">
            {/* Decision Banner */}
            {result.status === 'Approved' ? (
              <div className="flex items-start gap-3 rounded-2xl border border-[#16A34A]/30 bg-[#16A34A]/10 p-4 text-[#15803D]">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="text-sm font-extrabold">
                    Application Approved!
                  </p>
                  <p className="text-xs">
                    Your scholarship application has been approved by the Scholar Motive
                    committee.
                  </p>
                </div>
              </div>
            ) : result.status === 'Rejected' ? (
              <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
                <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="text-sm font-extrabold">Application Not Approved</p>
                  <p className="text-xs">
                    {result.missingInfoMessage ||
                      'Contact support for further details regarding this application.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-4 text-[#0B1F56]">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
                <div>
                  <p className="text-sm font-extrabold">
                    Current Status: {result.status}
                  </p>
                  <p className="text-xs text-[#334155]">
                    {result.payment.status === 'Pending Verification'
                      ? 'Your fee screenshot & TID are awaiting admin verification.'
                      : result.payment.status === 'Paid'
                        ? 'Your fee payment is verified. Application is under committee review.'
                        : 'Check updates below for current progress.'}
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <div>
                <p className="font-mono text-xs font-bold text-[#1D4ED8]">
                  {result.referenceNumber}
                </p>
                <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
                  {result.personal.fullName}
                </h2>
              </div>
              <StatusBadge status={result.status} />
            </div>

            {/* 4-Stage Visual Progress */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: 'Form Submitted', done: true },
                {
                  label: 'Payment Verified',
                  done: result.payment.status === 'Paid',
                  rejected: result.payment.status === 'Rejected',
                },
                {
                  label: 'Docs Verified',
                  done:
                    result.status === 'Verified' || result.status === 'Approved',
                },
                {
                  label: 'Final Decision',
                  done: result.status === 'Approved',
                  rejected: result.status === 'Rejected',
                },
              ].map((stage) => (
                <div
                  key={stage.label}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-center"
                >
                  <span
                    className={`mx-auto flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                      stage.rejected
                        ? 'bg-red-100 text-red-600'
                        : stage.done
                          ? 'bg-[#16A34A] text-white'
                          : 'bg-[#E2E8F0] text-[#64748B]'
                    }`}
                  >
                    {stage.rejected ? '!' : stage.done ? '✓' : '•'}
                  </span>
                  <p className="mt-1.5 text-[11px] font-bold text-[#0B1F56]">
                    {stage.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-3 text-xs sm:grid-cols-2">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3">
                <p className="text-[#64748B]">Scholarship Program</p>
                <p className="mt-0.5 font-bold text-[#0B1F56]">
                  {result.scholarshipTitle}
                </p>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3">
                <p className="text-[#64748B]">Class &amp; Marks</p>
                <p className="mt-0.5 font-bold text-[#0B1F56]">
                  {result.education.currentClass} · {result.academic.obtainedMarks}/
                  {result.academic.totalMarks} ({result.academic.percentage}%)
                </p>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3">
                <p className="text-[#64748B]">Payment Status</p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <PaymentStatusBadge status={result.payment.status} />
                  {result.payment.transactionRef && (
                    <span className="font-mono text-[11px] text-[#64748B]">
                      TID: {result.payment.transactionRef}
                    </span>
                  )}
                </div>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3">
                <p className="text-[#64748B]">Submitted Date</p>
                <p className="mt-0.5 font-bold text-[#0B1F56]">
                  {result.submittedAt}
                </p>
              </div>
            </div>

            {result.payment.rejectionReason && result.payment.status === 'Rejected' && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                <strong>Payment Note:</strong> {result.payment.rejectionReason}
              </div>
            )}

            {result.missingInfoMessage && result.status !== 'Rejected' && (
              <div className="rounded-xl border border-[#FFC928] bg-[#FFC928]/15 p-3 text-xs font-medium text-[#0B1F56]">
                <strong>Action Requested:</strong> {result.missingInfoMessage}
              </div>
            )}

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase text-[#64748B]">
                Activity Timeline
              </p>
              {result.history.map((h) => (
                <div
                  key={h.id}
                  className="flex items-center justify-between gap-2 text-xs text-[#64748B]"
                >
                  <span className="flex items-center gap-1.5 text-[#0F172A]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
                    {h.action}
                  </span>
                  <span className="shrink-0">{h.date}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <Link to="/apply">
                <Button variant="outline" size="sm">
                  Fill Another Profile
                </Button>
              </Link>
              <Badge variant="neutral">Need help? Call 03369057588</Badge>
            </div>
          </Card>
        )}
      </section>
    </PublicLayout>
  );
}
