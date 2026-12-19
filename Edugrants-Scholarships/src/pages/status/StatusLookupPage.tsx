import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  CreditCard,
  FileCheck2,
  MessageSquareText,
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
            Enter your Application Reference Number and Mobile Number to check your
            application, documents, and payment verification status.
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
            {/* Overall Decision Banner */}
            {result.status === 'Approved' ? (
              <div className="flex items-start gap-3 rounded-2xl border border-[#16A34A]/30 bg-[#16A34A]/10 p-4 text-[#15803D]">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="text-sm font-extrabold">Application Approved!</p>
                  <p className="text-xs">
                    Congratulations! Your scholarship application has been approved by
                    the Scholar Motive committee.
                  </p>
                </div>
              </div>
            ) : result.status === 'Rejected' ? (
              <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
                <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="text-sm font-extrabold">Application Rejected</p>
                  <p className="mt-0.5 text-xs">
                    {result.missingInfoMessage ||
                      'Your application was not approved. Check the payment and document remarks below or contact support.'}
                  </p>
                </div>
              </div>
            ) : result.status === 'Documents Required' ? (
              <div className="flex items-start gap-3 rounded-2xl border border-[#FFC928] bg-[#FFC928]/15 p-4 text-[#854D0E]">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="text-sm font-extrabold">
                    Action Required: Missing or Unclear Information
                  </p>
                  <p className="mt-0.5 text-xs text-[#0B1F56]">
                    {result.missingInfoMessage ||
                      'Please review the document status details below and contact support.'}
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
                      ? 'Your fee payment proof is awaiting admin verification.'
                      : result.payment.status === 'Paid'
                        ? 'Your fee payment is verified and your application is under review.'
                        : result.payment.status === 'Rejected'
                          ? 'Your payment proof was rejected — see reason below.'
                          : 'Your application is currently being reviewed by the admin team.'}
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
                    result.status === 'Verified' ||
                    result.status === 'Approved' ||
                    (result.documents.length > 0 &&
                      result.documents.every((d) => d.status === 'Verified')),
                  rejected: result.documents.some((d) => d.status === 'Rejected'),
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

            {/* Student Info Grid */}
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
            </div>

            {/* Admin Note / Remarks (shown whenever admin added a note) */}
            {result.missingInfoMessage &&
              result.status !== 'Rejected' &&
              result.status !== 'Documents Required' && (
                <div className="flex items-start gap-2.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-3.5 text-xs text-[#0B1F56]">
                  <MessageSquareText className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <div>
                    <p className="font-bold">Admin Note</p>
                    <p className="mt-0.5 text-[#334155]">
                      {result.missingInfoMessage}
                    </p>
                  </div>
                </div>
              )}

            {/* Payment Verification Summary */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#0B1F56]">
                  <CreditCard className="h-4 w-4 text-[#1D4ED8]" />
                  Payment Status
                </span>
                <PaymentStatusBadge status={result.payment.status} />
              </div>
              <p className="text-xs text-[#334155]">
                Method: <strong>{result.payment.method}</strong> · Amount:{' '}
                <strong>
                  {result.payment.required
                    ? `PKR ${result.payment.amountPkr}`
                    : 'No Fee'}
                </strong>{' '}
                {result.payment.transactionRef &&
                  result.payment.transactionRef !== 'N/A' && (
                    <>
                      · TID:{' '}
                      <span className="font-mono font-bold text-[#0B1F56]">
                        {result.payment.transactionRef}
                      </span>
                    </>
                  )}
              </p>
              {result.payment.status === 'Rejected' && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs font-medium text-red-700">
                  <strong>Payment Rejected Reason:</strong>{' '}
                  {result.payment.rejectionReason ||
                    'Payment details or screenshot could not be verified.'}
                </div>
              )}
              {result.payment.status === 'Paid' && (
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#16A34A]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Your fee payment has been verified and approved.</span>
                </p>
              )}
            </div>

            {/* Documents Verification Summary */}
            {result.documents.length > 0 && (
              <div className="space-y-2 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#0B1F56]">
                  <FileCheck2 className="h-4 w-4 text-[#1D4ED8]" />
                  Documents Verification ({result.documents.length})
                </p>
                <div className="space-y-2">
                  {result.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[#0B1F56]">
                          {doc.label}
                        </span>
                        <Badge
                          variant={
                            doc.status === 'Verified'
                              ? 'success'
                              : doc.status === 'Rejected'
                                ? 'danger'
                                : 'yellow'
                          }
                        >
                          {doc.status === 'Verified' ? 'Approved' : doc.status}
                        </Badge>
                      </div>
                      {doc.status === 'Rejected' && doc.rejectionReason && (
                        <p className="mt-1 font-medium text-red-600">
                          Reason: {doc.rejectionReason}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <Link to="/apply">
                <Button variant="outline" size="sm">
                  Go to Application Form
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
