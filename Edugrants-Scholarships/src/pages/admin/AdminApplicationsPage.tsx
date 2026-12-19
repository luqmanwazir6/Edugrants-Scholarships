import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Eye,
  FileText,
  FileWarning,
  Search,
  XCircle,
} from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { PaymentStatusBadge, StatusBadge } from '@/features/applications/StatusBadge';
import { useAppStore } from '@/store/useAppStore';
import type { ApplicationStatus, SubmittedApplication } from '@/types/application';

export function AdminApplicationsPage() {
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [missingMsg, setMissingMsg] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [previewDoc, setPreviewDoc] = useState<{
    name: string;
    url?: string;
    type?: string;
  } | null>(null);

  const applications = useAppStore((s) => s.submittedApplications);
  const updateReview = useAppStore((s) => s.updateApplicationReview);
  const verifyDoc = useAppStore((s) => s.verifyApplicationDocument);
  const verifyPayment = useAppStore((s) => s.verifyApplicationPayment);

  const selected: SubmittedApplication | null =
    applications.find((a) => a.id === selectedId) ?? null;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return applications.filter((app) => {
      if (classFilter !== 'all' && app.education.currentClass !== classFilter)
        return false;
      if (statusFilter !== 'all' && app.status !== statusFilter) return false;
      if (!q) return true;
      return (
        app.personal.fullName.toLowerCase().includes(q) ||
        app.referenceNumber.toLowerCase().includes(q) ||
        app.personal.phone.toLowerCase().includes(q) ||
        app.scholarshipTitle.toLowerCase().includes(q) ||
        app.education.matricInstitutionName.toLowerCase().includes(q)
      );
    });
  }, [applications, search, classFilter, statusFilter]);

  const openModal = (app: SubmittedApplication) => {
    setSelectedId(app.id);
    setNoteDraft(app.internalNotes);
    setMissingMsg(app.missingInfoMessage ?? '');
    setRejectReason('');
  };

  return (
    <AdminLayout
      title="Applications Management"
      subtitle="Review student info, educational history, marks, documents, payment proof, and approve or reject."
    >
      <div className="space-y-6">
        <Card className="grid gap-3 md:grid-cols-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ref #, student, phone, or school..."
              className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] pl-10 pr-4 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>
          <Select
            aria-label="Filter by class"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            options={[
              { label: 'All Classes (9–12)', value: 'all' },
              { label: 'Class 9', value: 'Class 9' },
              { label: 'Class 10', value: 'Class 10' },
              { label: '1st Year (Class 11)', value: 'Class 11' },
              { label: '2nd Year (Class 12)', value: 'Class 12' },
            ]}
          />
          <Select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { label: 'All Statuses', value: 'all' },
              { label: 'Submitted', value: 'Submitted' },
              { label: 'Under Review', value: 'Under Review' },
              { label: 'Documents Required', value: 'Documents Required' },
              { label: 'Verified', value: 'Verified' },
              { label: 'Approved', value: 'Approved' },
              { label: 'Rejected', value: 'Rejected' },
            ]}
          />
        </Card>

        {filtered.length === 0 ? (
          <EmptyState
            title="No applications match"
            description="Clear filters to inspect all submitted applications."
            action={
              <Button
                onClick={() => {
                  setSearch('');
                  setClassFilter('all');
                  setStatusFilter('all');
                }}
              >
                Reset Filters
              </Button>
            }
          />
        ) : (
          <>
            {/* Mobile-First Card View */}
            <div className="space-y-3 md:hidden">
              {filtered.map((app) => (
                <Card key={app.id} padding="sm" className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-bold text-[#1D4ED8]">
                        {app.referenceNumber}
                      </p>
                      <p className="font-bold text-[#0B1F56]">
                        {app.personal.fullName}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {app.personal.phone} · {app.education.currentClass}
                      </p>
                    </div>
                    <StatusBadge status={app.status} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs">
                    <span className="font-bold text-[#1D4ED8]">
                      Marks: {app.academic.percentage}% ({app.academic.obtainedMarks}/
                      {app.academic.totalMarks})
                    </span>
                    <PaymentStatusBadge status={app.payment.status} />
                  </div>

                  <Button
                    size="sm"
                    variant="primary"
                    className="w-full"
                    onClick={() => openModal(app)}
                    leftIcon={<Eye className="h-3.5 w-3.5" />}
                  >
                    Review Full Application &amp; Payment
                  </Button>
                </Card>
              ))}
            </div>

            {/* Desktop Table View */}
            <Card padding="none" className="hidden overflow-hidden md:block">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[880px] text-left text-sm">
                  <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold uppercase text-[#64748B]">
                    <tr>
                      <th className="px-6 py-3.5">Ref &amp; Student</th>
                      <th className="px-4 py-3.5">Class &amp; School/College</th>
                      <th className="px-4 py-3.5">Marks (%)</th>
                      <th className="px-4 py-3.5">Payment</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-6 py-3.5 text-right">Review</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {filtered.map((app) => (
                      <tr key={app.id} className="hover:bg-[#F8FAFC]">
                        <td className="px-6 py-4">
                          <p className="font-mono text-xs font-bold text-[#1D4ED8]">
                            {app.referenceNumber}
                          </p>
                          <p className="font-bold text-[#0B1F56]">
                            {app.personal.fullName}
                          </p>
                        </td>
                        <td className="px-4 py-4 text-xs">
                          <Badge variant="sky">{app.education.currentClass}</Badge>
                          <p className="mt-1 text-[#334155]">
                            {app.education.matricInstitutionName}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-bold text-[#1D4ED8]">
                            {app.academic.percentage}%
                          </p>
                          <p className="text-[11px] text-[#64748B]">
                            {app.academic.obtainedMarks}/{app.academic.totalMarks}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <PaymentStatusBadge status={app.payment.status} />
                        </td>
                        <td className="px-4 py-4">
                          <StatusBadge status={app.status} />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openModal(app)}
                            leftIcon={<Eye className="h-3.5 w-3.5" />}
                          >
                            Review
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </>
        )}
      </div>

      <Modal
        open={selected !== null}
        onClose={() => setSelectedId(null)}
        title={`Review ${selected?.referenceNumber ?? ''} · ${selected?.personal.fullName ?? ''}`}
        description={selected?.scholarshipTitle}
        size="xl"
      >
        {selected && (
          <div className="space-y-5">
            <div className="grid gap-3 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 text-xs sm:grid-cols-3">
              <div>
                <p className="text-[#64748B]">Student &amp; Phone</p>
                <p className="font-bold text-[#0B1F56]">
                  {selected.personal.fullName} ({selected.personal.phone})
                </p>
                <p className="text-[#334155]">
                  Guardian: {selected.personal.guardianName} (
                  {selected.personal.guardianPhone})
                </p>
                <p className="text-[#64748B]">
                  {selected.personal.address}, {selected.personal.area}
                </p>
              </div>
              <div>
                <p className="text-[#64748B]">Class &amp; Institution</p>
                <p className="font-bold text-[#0B1F56]">
                  {selected.education.currentClass} ·{' '}
                  {selected.education.matricInstitutionName}
                </p>
                <p className="text-[#334155]">
                  {selected.education.board} · Session {selected.education.academicSession}
                </p>
              </div>
              <div>
                <p className="text-[#64748B]">Marks &amp; Support</p>
                <p className="font-bold text-[#1D4ED8]">
                  {selected.academic.obtainedMarks}/{selected.academic.totalMarks} (
                  {selected.academic.percentage}%)
                </p>
                <p className="text-[#334155]">
                  {selected.support.familyIncomeRange || 'Merit track'} ·{' '}
                  {selected.support.guardianOccupation || ''}
                </p>
              </div>
            </div>

            {/* Payment Verification Box inside Application Review */}
            <div className="rounded-2xl border border-[#DCE7F9] bg-[#F8FBFF] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#0B1F56]">
                  <CreditCard className="h-4 w-4 text-[#1D4ED8]" />
                  <span>Payment Verification</span>
                </h3>
                <PaymentStatusBadge status={selected.payment.status} />
              </div>

              <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                <p>
                  <span className="text-[#64748B]">Method &amp; Fee:</span>{' '}
                  <strong className="text-[#0B1F56]">
                    {selected.payment.method} (PKR {selected.payment.amountPkr})
                  </strong>
                </p>
                <p>
                  <span className="text-[#64748B]">Transaction ID (TID):</span>{' '}
                  <strong className="font-mono text-[#1D4ED8]">
                    {selected.payment.transactionRef}
                  </strong>
                </p>
                <p>
                  <span className="text-[#64748B]">Sender Title:</span>{' '}
                  <strong className="text-[#0B1F56]">
                    {selected.payment.senderAccountTitle || '—'}
                  </strong>
                </p>
                <p>
                  <span className="text-[#64748B]">Sender Mobile:</span>{' '}
                  <strong className="text-[#0B1F56]">
                    {selected.payment.senderPhone || '—'}
                  </strong>
                </p>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                {selected.payment.proofFileName && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setPreviewDoc({
                        name:
                          selected.payment.proofFileName ?? 'Payment Screenshot',
                        url: selected.payment.proofPreviewUrl,
                      })
                    }
                    leftIcon={<Eye className="h-3.5 w-3.5" />}
                  >
                    View Payment Screenshot
                  </Button>
                )}
                <Button
                  size="sm"
                  onClick={() => verifyPayment(selected.id, 'Paid')}
                  leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
                >
                  Approve Payment
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() =>
                    verifyPayment(
                      selected.id,
                      'Rejected',
                      rejectReason.trim() || 'Payment proof could not be verified.',
                    )
                  }
                  leftIcon={<XCircle className="h-3.5 w-3.5" />}
                >
                  Reject Payment
                </Button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#0B1F56]">
                Documents Verification ({selected.documents.length})
              </h3>
              {selected.academic.marksheetFileName && (
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCE7F9] bg-[#F8FBFF] p-3 text-xs">
                  <div>
                    <p className="font-bold text-[#0B1F56]">
                      Step 3 Marksheet: {selected.academic.marksheetFileName}
                    </p>
                    <p className="text-[#64748B]">Uploaded in Academic Marks step</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setPreviewDoc({
                        name: selected.academic.marksheetFileName,
                        url: selected.academic.marksheetPreviewUrl,
                      })
                    }
                    leftIcon={<Eye className="h-3.5 w-3.5 text-[#1D4ED8]" />}
                  >
                    View Marksheet
                  </Button>
                </div>
              )}
              <div className="mt-2.5 space-y-2">
                {selected.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[#0B1F56]">
                          {doc.fileName}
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
                          {doc.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-[#64748B]">
                        {doc.label} ({doc.requirement})
                      </p>
                      {doc.rejectionReason && (
                        <p className="text-xs text-red-600">{doc.rejectionReason}</p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setPreviewDoc({
                            name: doc.fileName,
                            url: doc.previewUrl,
                            type: doc.fileType,
                          })
                        }
                        leftIcon={<Eye className="h-3.5 w-3.5 text-[#1D4ED8]" />}
                      >
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => verifyDoc(selected.id, doc.id, 'Verified')}
                        leftIcon={<CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />}
                      >
                        Verify
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          verifyDoc(
                            selected.id,
                            doc.id,
                            'Rejected',
                            rejectReason.trim() ||
                              'Document unclear — please re-upload.',
                          )
                        }
                        leftIcon={<XCircle className="h-3.5 w-3.5 text-red-600" />}
                      >
                        Reject
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-2.5">
                <Input
                  label="Rejection Reason (optional, applies to document or payment reject)"
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Enter reason before clicking Reject..."
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#64748B]">
                  Internal Notes (Admin Only)
                </label>
                <textarea
                  rows={2}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
                />
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-2"
                  onClick={() =>
                    updateReview(selected.id, {
                      internalNotes: noteDraft,
                      historyAction: 'Updated internal notes',
                    })
                  }
                >
                  Save Internal Note
                </Button>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#1D4ED8]">
                  Message / Reason Shown to Student (Check Status)
                </label>
                <textarea
                  rows={2}
                  value={missingMsg}
                  onChange={(e) => setMissingMsg(e.target.value)}
                  placeholder="Write reason for rejection, missing docs, or approval note..."
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      updateReview(selected.id, {
                        missingInfoMessage: missingMsg.trim(),
                        internalNotes: noteDraft,
                        historyAction: 'Updated student status message',
                      })
                    }
                  >
                    Save Student Note
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      updateReview(selected.id, {
                        status: 'Documents Required',
                        missingInfoMessage: missingMsg.trim(),
                        internalNotes: noteDraft,
                        historyAction: `Requested missing info: ${missingMsg || 'Documents'}`,
                      })
                    }
                    leftIcon={<FileWarning className="h-3.5 w-3.5 text-[#854D0E]" />}
                  >
                    Request Missing Info
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-4">
              {(
                [
                  'Under Review',
                  'Verified',
                  'Approved',
                  'Rejected',
                ] as ApplicationStatus[]
              ).map((st) => (
                <Button
                  key={st}
                  size="sm"
                  variant={
                    st === 'Approved'
                      ? 'primary'
                      : st === 'Rejected'
                        ? 'danger'
                        : 'outline'
                  }
                  onClick={() =>
                    updateReview(selected.id, {
                      status: st,
                      internalNotes: noteDraft,
                      missingInfoMessage:
                        missingMsg.trim() ||
                        (st === 'Rejected' && rejectReason.trim()
                          ? rejectReason.trim()
                          : selected.missingInfoMessage),
                      historyAction: `Admin marked application ${st}`,
                    })
                  }
                >
                  {st}
                </Button>
              ))}
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={previewDoc !== null}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc?.name}
        size="md"
      >
        {previewDoc &&
          (previewDoc.url ? (
            previewDoc.type?.includes('pdf') ||
            previewDoc.name.toLowerCase().endsWith('.pdf') ? (
              <iframe
                src={previewDoc.url}
                title={previewDoc.name}
                className="h-80 w-full rounded-xl border border-[#E2E8F0]"
              />
            ) : (
              <img
                src={previewDoc.url}
                alt={previewDoc.name}
                className="max-h-96 w-full rounded-xl object-contain"
              />
            )
          ) : (
            <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center">
              <FileText className="mx-auto h-10 w-10 text-[#1D4ED8]" />
              <p className="mt-2 text-sm font-bold text-[#0B1F56]">
                {previewDoc.name}
              </p>
              <p className="text-xs text-[#64748B]">
                No image preview stored for this sample record.
              </p>
            </div>
          ))}
      </Modal>
    </AdminLayout>
  );
}
