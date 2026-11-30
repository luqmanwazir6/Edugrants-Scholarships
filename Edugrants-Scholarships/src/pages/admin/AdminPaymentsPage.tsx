import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Eye,
  Search,
  Settings,
  XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { PaymentStatusBadge } from '@/features/applications/StatusBadge';
import { useAppStore } from '@/store/useAppStore';
import type { SubmittedApplication } from '@/types/application';

export function AdminPaymentsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [inspectApp, setInspectApp] = useState<SubmittedApplication | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const applications = useAppStore((s) => s.submittedApplications);
  const verifyPayment = useAppStore((s) => s.verifyApplicationPayment);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return applications.filter((app) => {
      if (statusFilter !== 'all' && app.payment.status !== statusFilter)
        return false;
      if (!q) return true;
      return (
        app.referenceNumber.toLowerCase().includes(q) ||
        app.personal.fullName.toLowerCase().includes(q) ||
        app.payment.transactionRef.toLowerCase().includes(q) ||
        app.payment.method.toLowerCase().includes(q)
      );
    });
  }, [applications, search, statusFilter]);

  return (
    <AdminLayout
      title="Payments Management"
      subtitle="Verify manual Easypaisa, JazzCash, and Bank transfer proofs or reject with reason (Demo)."
    >
      <div className="space-y-6">
        <Card className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search ref #, student, TID, or method..."
                className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] pl-10 pr-4 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div className="w-52">
              <Select
                aria-label="Filter payment status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={[
                  { label: 'All Payment Statuses', value: 'all' },
                  { label: 'Unpaid', value: 'Unpaid' },
                  { label: 'Pending Verification', value: 'Pending Verification' },
                  { label: 'Paid', value: 'Paid' },
                  { label: 'Rejected', value: 'Rejected' },
                  { label: 'Refund', value: 'Refund' },
                ]}
              />
            </div>
          </div>

          <Link to="/admin/settings">
            <Button
              size="sm"
              variant="outline"
              leftIcon={<Settings className="h-4 w-4" />}
            >
              Configure Fees &amp; Methods
            </Button>
          </Link>
        </Card>

        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold uppercase text-[#64748B]">
                <tr>
                  <th className="px-6 py-3.5">Application &amp; Student</th>
                  <th className="px-4 py-3.5">Fee Amount</th>
                  <th className="px-4 py-3.5">Method &amp; TID</th>
                  <th className="px-4 py-3.5">Proof</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filtered.map((app) => (
                  <tr key={app.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-6 py-4">
                      <p className="font-mono text-xs font-bold text-[#1D4ED8]">
                        {app.referenceNumber}
                      </p>
                      <p className="font-bold text-[#102A43]">
                        {app.personal.fullName}
                      </p>
                    </td>
                    <td className="px-4 py-4 font-bold text-[#102A43]">
                      {app.payment.required
                        ? `PKR ${app.payment.amountPkr}`
                        : 'No Fee'}
                    </td>
                    <td className="px-4 py-4 text-xs">
                      <p className="font-semibold text-[#102A43]">
                        {app.payment.method}
                      </p>
                      <p className="font-mono text-[#64748B]">
                        TID: {app.payment.transactionRef}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-xs text-[#64748B]">
                      {app.payment.proofFileName ? (
                        <button
                          type="button"
                          onClick={() => {
                            setInspectApp(app);
                            setRejectReason('');
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#1D4ED8] hover:underline"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View Proof</span>
                        </button>
                      ) : (
                        <span>—</span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <PaymentStatusBadge status={app.payment.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => verifyPayment(app.id, 'Paid')}
                          leftIcon={<CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />}
                        >
                          Verify
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setInspectApp(app);
                            setRejectReason('');
                          }}
                          leftIcon={<XCircle className="h-3.5 w-3.5 text-red-600" />}
                        >
                          Review
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Modal
        open={inspectApp !== null}
        onClose={() => setInspectApp(null)}
        title={`Payment Verification · ${inspectApp?.referenceNumber ?? ''}`}
        description={`${inspectApp?.personal.fullName ?? ''} · ${inspectApp?.payment.method ?? ''}`}
        size="md"
      >
        {inspectApp && (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 text-xs text-[#0F172A] space-y-1.5">
              <p>
                <strong>Amount:</strong> PKR {inspectApp.payment.amountPkr}
              </p>
              <p>
                <strong>Transaction Reference:</strong>{' '}
                {inspectApp.payment.transactionRef}
              </p>
              <p>
                <strong>Proof File:</strong>{' '}
                {inspectApp.payment.proofFileName ?? 'No file attached'}
              </p>
            </div>

            {inspectApp.payment.proofPreviewUrl ? (
              <img
                src={inspectApp.payment.proofPreviewUrl}
                alt="Payment proof"
                className="max-h-64 w-full rounded-xl border border-[#E2E8F0] object-contain"
              />
            ) : (
              <div className="rounded-xl border border-dashed border-[#E2E8F0] bg-[#FFFFFF] p-6 text-center text-xs text-[#64748B]">
                <CreditCard className="mx-auto mb-2 h-8 w-8 text-[#1D4ED8]" />
                {inspectApp.payment.proofFileName
                  ? `Demo Receipt Placeholder: ${inspectApp.payment.proofFileName}`
                  : 'No payment receipt file uploaded'}
              </div>
            )}

            <Input
              label="Rejection Reason (if rejecting)"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g., Transaction ID not matched"
            />

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <Button
                size="sm"
                variant="danger"
                onClick={() => {
                  verifyPayment(
                    inspectApp.id,
                    'Rejected',
                    rejectReason.trim() || 'Payment proof could not be verified.',
                  );
                  setInspectApp(null);
                }}
              >
                Reject Payment
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  verifyPayment(inspectApp.id, 'Refund');
                  setInspectApp(null);
                }}
              >
                Mark Refund
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  verifyPayment(inspectApp.id, 'Paid');
                  setInspectApp(null);
                }}
              >
                Verify as Paid
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
