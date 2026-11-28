import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Eye,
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
import { StatusBadge } from '@/features/applications/StatusBadge';
import { useAppStore } from '@/store/useAppStore';
import type { AdminApplicationReviewItem } from '@/types/admin';
import type { ApplicationStatus } from '@/types/application';

export function AdminApplicationsPage() {
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [internalNoteDraft, setInternalNoteDraft] = useState('');
  const [docRequestMsg, setDocRequestMsg] = useState('');
  const [rejectReasonDraft, setRejectReasonDraft] = useState('');

  const adminApplications = useAppStore((s) => s.adminApplications);
  const reviewApplication = useAppStore((s) => s.reviewAdminApplication);
  const verifyDoc = useAppStore((s) => s.verifyAdminAppDocument);
  const createAward = useAppStore((s) => s.createAwardFromApplication);

  const selected: AdminApplicationReviewItem | null =
    adminApplications.find((a) => a.id === selectedId) ?? null;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return adminApplications.filter((item) => {
      if (classFilter !== 'all' && item.classLevel !== classFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.studentName.toLowerCase().includes(q) ||
        item.scholarshipTitle.toLowerCase().includes(q) ||
        item.schoolOrCollege.toLowerCase().includes(q)
      );
    });
  }, [adminApplications, search, classFilter, statusFilter]);

  const openInspector = (item: AdminApplicationReviewItem) => {
    setSelectedId(item.id);
    setInternalNoteDraft(item.internalNotes);
    setDocRequestMsg(item.requestedDocsMessage ?? '');
    setRejectReasonDraft('');
  };

  return (
    <AdminLayout
      title="Application Review & Verification"
      subtitle="Inspect Class 9–12 student marks, verify documents, request missing files, and approve or reject."
    >
      <div className="space-y-6">
        <Card className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student, scholarship, or D.I. Khan college..."
              aria-label="Search applications"
              className="h-11 w-full rounded-xl border border-[#E5EAF2] bg-white pl-10 pr-4 text-sm text-[#14213D]"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="w-40">
              <Select
                aria-label="Filter by class"
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                options={[
                  { label: 'All Classes', value: 'all' },
                  { label: 'Class 9', value: 'Class 9' },
                  { label: 'Class 10', value: 'Class 10' },
                  { label: 'Class 11', value: 'Class 11' },
                  { label: 'Class 12', value: 'Class 12' },
                ]}
              />
            </div>
            <div className="w-48">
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
                  { label: 'Awarded', value: 'Awarded' },
                ]}
              />
            </div>
          </div>
        </Card>

        {filtered.length === 0 ? (
          <EmptyState
            title="No matching applications"
            description="Adjust search or status filters to inspect applications."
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
          <Card padding="none" className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead className="border-b border-[#E5EAF2] bg-[#F5F9FF] text-xs font-bold uppercase text-[#64748B]">
                  <tr>
                    <th className="px-6 py-3.5">Student &amp; Institution</th>
                    <th className="px-4 py-3.5">Scholarship</th>
                    <th className="px-4 py-3.5">Class</th>
                    <th className="px-4 py-3.5">Marks (%)</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">Review</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF2]">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F5F9FF]/50">
                      <td className="px-6 py-4">
                        <p className="font-bold text-[#14213D]">{item.studentName}</p>
                        <p className="text-xs text-[#64748B]">
                          {item.schoolOrCollege}
                        </p>
                      </td>
                      <td className="px-4 py-4 text-xs font-semibold text-[#14213D]">
                        {item.scholarshipTitle}
                      </td>
                      <td className="px-4 py-4">
                        <Badge variant="sky">{item.classLevel}</Badge>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-bold text-[#2F80ED]">{item.percentage}%</p>
                        <p className="text-[11px] text-[#64748B]">
                          {item.obtainedMarks}/{item.totalMarks}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openInspector(item)}
                          leftIcon={<Eye className="h-3.5 w-3.5" />}
                        >
                          Review Case
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>

      {/* Detailed Committee Review Modal */}
      <Modal
        open={selected !== null}
        onClose={() => setSelectedId(null)}
        title={`Application Review · ${selected?.studentName ?? ''}`}
        description={selected?.scholarshipTitle}
        size="xl"
      >
        {selected && (
          <div className="space-y-6">
            {/* Student & Marks Summary */}
            <div className="grid gap-3 rounded-2xl bg-[#F5F9FF] p-4 text-sm sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#64748B]">Class &amp; Institution</p>
                <p className="font-bold text-[#14213D]">
                  {selected.classLevel} · {selected.schoolOrCollege}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Academic Marks</p>
                <p className="font-bold text-[#2F80ED]">
                  {selected.obtainedMarks} / {selected.totalMarks} ({selected.percentage}%)
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Monthly Family Income</p>
                <p className="font-bold text-[#14213D]">
                  PKR {selected.monthlyIncomePkr.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Uploaded Documents Review */}
            <div>
              <h3 className="text-sm font-bold text-[#14213D]">
                Uploaded Documents Verification ({selected.documents.length})
              </h3>
              <div className="mt-3 space-y-2.5">
                {selected.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#E5EAF2] p-3.5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[#14213D]">
                          {doc.name}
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
                      <p className="text-xs text-[#64748B]">{doc.category}</p>
                      {doc.rejectionReason && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          Reason: {doc.rejectionReason}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          verifyDoc(selected.id, doc.id, 'Verified')
                        }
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
                            rejectReasonDraft.trim() ||
                              'Unclear scan or mismatched data — please re-upload.',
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
              <div className="mt-3">
                <Input
                  label="Document Rejection Reason (applied when clicking Reject above)"
                  placeholder="e.g., Marksheet seal not visible..."
                  value={rejectReasonDraft}
                  onChange={(e) => setRejectReasonDraft(e.target.value)}
                />
              </div>
            </div>

            {/* Request Missing Documents + Internal Notes */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-[#64748B]">
                  Internal Committee Review Notes
                </label>
                <textarea
                  rows={3}
                  value={internalNoteDraft}
                  onChange={(e) => setInternalNoteDraft(e.target.value)}
                  className="w-full rounded-xl border border-[#E5EAF2] p-3 text-sm"
                />
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-2"
                  onClick={() =>
                    reviewApplication(selected.id, {
                      internalNotes: internalNoteDraft,
                      historyAction: 'Updated internal review notes',
                    })
                  }
                >
                  Save Internal Note
                </Button>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-[#64748B]">
                  Request Missing Documents Message
                </label>
                <textarea
                  rows={3}
                  value={docRequestMsg}
                  onChange={(e) => setDocRequestMsg(e.target.value)}
                  placeholder="e.g., Please upload attested Bonafide Certificate..."
                  className="w-full rounded-xl border border-[#E5EAF2] p-3 text-sm"
                />
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-2"
                  onClick={() =>
                    reviewApplication(selected.id, {
                      status: 'Documents Required',
                      requestedDocsMessage: docRequestMsg,
                      internalNotes: internalNoteDraft,
                      historyAction: `Requested documents: ${docRequestMsg || 'Missing files'}`,
                    })
                  }
                  leftIcon={<FileWarning className="h-3.5 w-3.5 text-[#9A6B00]" />}
                >
                  Request Missing Documents
                </Button>
              </div>
            </div>

            {/* Application History */}
            <div>
              <p className="text-xs font-bold uppercase text-[#64748B]">
                Application Review History
              </p>
              <div className="mt-2 space-y-1.5">
                {selected.history.map((h) => (
                  <div
                    key={h.id}
                    className="flex items-center justify-between rounded-lg bg-[#F5F9FF] px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-[#14213D]">{h.action}</span>
                    <span className="text-[#64748B]">
                      {h.date} · {h.by}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Committee Decision Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EAF2] pt-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    'Under Review',
                    'Verified',
                    'Approved',
                    'Rejected',
                  ] as ApplicationStatus[]
                ).map((nextStatus) => (
                  <Button
                    key={nextStatus}
                    size="sm"
                    variant={
                      nextStatus === 'Approved'
                        ? 'primary'
                        : nextStatus === 'Rejected'
                          ? 'danger'
                          : 'outline'
                    }
                    onClick={() =>
                      reviewApplication(selected.id, {
                        status: nextStatus,
                        internalNotes: internalNoteDraft,
                        historyAction: `Committee marked application as ${nextStatus}`,
                      })
                    }
                  >
                    Mark {nextStatus}
                  </Button>
                ))}
              </div>

              <Button
                size="sm"
                variant="accent"
                onClick={() => createAward(selected)}
                leftIcon={<Award className="h-4 w-4" />}
              >
                Approve &amp; Issue Award Record
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
