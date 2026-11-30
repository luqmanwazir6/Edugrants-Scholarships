import { useMemo, useState } from 'react';
import {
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
import { PaymentStatusBadge, StatusBadge } from '@/features/applications/StatusBadge';
import { useAppStore } from '@/store/useAppStore';
import type { ApplicationStatus, SubmittedApplication } from '@/types/application';

export function AdminApplicationsPage() {
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [instFilter, setInstFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [missingMsg, setMissingMsg] = useState('');
  const [rejectReason, setRejectReason] = useState('');

  const applications = useAppStore((s) => s.submittedApplications);
  const institutions = useAppStore((s) => s.institutions);
  const updateReview = useAppStore((s) => s.updateApplicationReview);
  const verifyDoc = useAppStore((s) => s.verifyApplicationDocument);

  const selected: SubmittedApplication | null =
    applications.find((a) => a.id === selectedId) ?? null;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return applications.filter((app) => {
      if (classFilter !== 'all' && app.school.currentClass !== classFilter)
        return false;
      if (instFilter !== 'all' && app.school.schoolOrCollege !== instFilter)
        return false;
      if (statusFilter !== 'all' && app.status !== statusFilter) return false;
      if (!q) return true;
      return (
        app.personal.fullName.toLowerCase().includes(q) ||
        app.referenceNumber.toLowerCase().includes(q) ||
        app.scholarshipTitle.toLowerCase().includes(q) ||
        app.school.schoolOrCollege.toLowerCase().includes(q)
      );
    });
  }, [applications, search, classFilter, instFilter, statusFilter]);

  const openModal = (app: SubmittedApplication) => {
    setSelectedId(app.id);
    setNoteDraft(app.internalNotes);
    setMissingMsg(app.missingInfoMessage ?? '');
    setRejectReason('');
  };

  return (
    <AdminLayout
      title="Applications Management"
      subtitle="Review student info, marks, documents, request missing info, and approve or reject."
    >
      <div className="space-y-6">
        <Card className="grid gap-3 md:grid-cols-4">
          <div className="relative md:col-span-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ref #, student, or school..."
              className="h-11 w-full rounded-xl border border-[#E5EAF2] bg-white pl-10 pr-4 text-sm text-[#14213D]"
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
              { label: 'Class 11', value: 'Class 11' },
              { label: 'Class 12', value: 'Class 12' },
            ]}
          />
          <Select
            aria-label="Filter by institution"
            value={instFilter}
            onChange={(e) => setInstFilter(e.target.value)}
            options={[
              { label: 'All Institutions', value: 'all' },
              ...institutions.map((i) => ({ label: i.name, value: i.name })),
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
                  setInstFilter('all');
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
              <table className="w-full min-w-[880px] text-left text-sm">
                <thead className="border-b border-[#E5EAF2] bg-[#F5F9FF] text-xs font-bold uppercase text-[#64748B]">
                  <tr>
                    <th className="px-6 py-3.5">Ref &amp; Student</th>
                    <th className="px-4 py-3.5">Class &amp; Institution</th>
                    <th className="px-4 py-3.5">Marks (%)</th>
                    <th className="px-4 py-3.5">Payment</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">Review</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF2]">
                  {filtered.map((app) => (
                    <tr key={app.id} className="hover:bg-[#F5F9FF]/50">
                      <td className="px-6 py-4">
                        <p className="font-mono text-xs font-bold text-[#2F80ED]">
                          {app.referenceNumber}
                        </p>
                        <p className="font-bold text-[#14213D]">
                          {app.personal.fullName}
                        </p>
                      </td>
                      <td className="px-4 py-4 text-xs">
                        <Badge variant="sky">{app.school.currentClass}</Badge>
                        <p className="mt-1 text-[#64748B]">
                          {app.school.schoolOrCollege}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-bold text-[#2F80ED]">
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
            <div className="grid gap-3 rounded-2xl bg-[#F5F9FF] p-4 text-xs sm:grid-cols-3">
              <div>
                <p className="text-[#64748B]">Student &amp; Phone</p>
                <p className="font-bold text-[#14213D]">
                  {selected.personal.fullName} ({selected.personal.phone})
                </p>
                <p className="text-[#64748B]">
                  Guardian: {selected.personal.guardianName}
                </p>
              </div>
              <div>
                <p className="text-[#64748B]">School &amp; Class</p>
                <p className="font-bold text-[#14213D]">
                  {selected.school.currentClass} · {selected.school.schoolOrCollege}
                </p>
                <p className="text-[#64748B]">{selected.school.board}</p>
              </div>
              <div>
                <p className="text-[#64748B]">Marks &amp; Support</p>
                <p className="font-bold text-[#2F80ED]">
                  {selected.academic.obtainedMarks}/{selected.academic.totalMarks} (
                  {selected.academic.percentage}%)
                </p>
                <p className="text-[#64748B]">
                  {selected.support.familyIncomeRange || 'Merit track'}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#14213D]">
                Documents Verification ({selected.documents.length})
              </h3>
              <div className="mt-2.5 space-y-2">
                {selected.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-[#E5EAF2] p-3 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#14213D]">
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
                    <div className="flex gap-2">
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
                  label="Document Rejection Reason (optional)"
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Enter reason before clicking Reject..."
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#64748B]">
                  Internal Notes
                </label>
                <textarea
                  rows={2}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  className="w-full rounded-xl border border-[#E5EAF2] p-2.5 text-sm"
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
                  Save Note
                </Button>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#64748B]">
                  Request Missing Information / Documents
                </label>
                <textarea
                  rows={2}
                  value={missingMsg}
                  onChange={(e) => setMissingMsg(e.target.value)}
                  className="w-full rounded-xl border border-[#E5EAF2] p-2.5 text-sm"
                />
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-2"
                  onClick={() =>
                    updateReview(selected.id, {
                      status: 'Documents Required',
                      missingInfoMessage: missingMsg,
                      internalNotes: noteDraft,
                      historyAction: `Requested missing info: ${missingMsg || 'Documents'}`,
                    })
                  }
                  leftIcon={<FileWarning className="h-3.5 w-3.5 text-[#9A6B00]" />}
                >
                  Request Missing Info
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[#E5EAF2] pt-4">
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
    </AdminLayout>
  );
}
