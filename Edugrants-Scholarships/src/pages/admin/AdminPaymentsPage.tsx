import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Eye,
  Phone,
  Search,
  Settings,
  User,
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
        (app.payment.senderPhone || '').toLowerCase().includes(q) ||
        (app.payment.senderAccountTitle || '').toLowerCase().includes(q) ||
        app.payment.method.toLowerCase().includes(q)
      );
    });
  }, [applications, search, statusFilter]);

  return (
    <AdminLayout
      title="Payments Verification"
      subtitle="Inspect TID, sender mobile number, account title, and payment screenshots to approve or reject."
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
                placeholder="Search ref #, student, TID, sender mobile or title..."
                className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] pl-10 pr-4 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div className="w-full sm:w-52">
              <Select
                aria-label="Filter payment status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={[
                  { label: 'All Payment Statuses', value: 'all' },
                  { label: 'Pending Verification', value: 'Pending Verification' },
                  { label: 'Paid', value: 'Paid' },
                  { label: 'Unpaid', value: 'Unpaid' },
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

        {/* Mobile Card View */}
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
                  <p className="text-xs font-semibold text-[#334155]">
                    {app.payment.required ? `PKR ${app.payment.amountPkr}` : 'No Fee'} ·{' '}
                    {app.payment.method}
                  </p>
                </div>
                <PaymentStatusBadge status={app.payment.status} />
              </div>

              <div className="space-y-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs">
                <p>
                  <span className="text-[#64748B]">TID:</span>{' '}
                  <strong className="font-mono text-[#0B1F56]">
                    {app.payment.transactionRef}
                  </strong>
                </p>
                <p>
                  <span className="text-[#64748B]">Sender Title:</span>{' '}
                  <strong className="text-[#0B1F56]">
                    {app.payment.senderAccountTitle || '—'}
                  </strong>
                </p>
                <p>
                  <span className="text-[#64748B]">Sender Mobile:</span>{' '}
                  <strong className="text-[#0B1F56]">
                    {app.payment.senderPhone || '—'}
                  </strong>
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setInspectApp(app);
                    setRejectReason('');
                  }}
                  leftIcon={<Eye className="h-3.5 w-3.5" />}
                >
                  Screenshot
                </Button>
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => verifyPayment(app.id, 'Paid')}
                  leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
                >
                  Approve
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Desktop Table View */}
        <Card padding="none" className="hidden overflow-hidden md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold uppercase text-[#64748B]">
                <tr>
                  <th className="px-6 py-3.5">Application &amp; Student</th>
                  <th className="px-4 py-3.5">Fee</th>
                  <th className="px-4 py-3.5">Method &amp; TID</th>
                  <th className="px-4 py-3.5">Sender Title &amp; Mobile</th>
                  <th className="px-4 py-3.5">Screenshot</th>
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
                      <p className="font-bold text-[#0B1F56]">
                        {app.personal.fullName}
                      </p>
                    </td>
                    <td className="px-4 py-4 font-bold text-[#0B1F56]">
                      {app.payment.required
                        ? `PKR ${app.payment.amountPkr}`
                        : 'No Fee'}
                    </td>
                    <td className="px-4 py-4 text-xs">
                      <p className="font-semibold text-[#0B1F56]">
                        {app.payment.method}
                      </p>
                      <p className="font-mono text-[#64748B]">
                        TID: {app.payment.transactionRef}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-xs">
                      <p className="font-semibold text-[#0B1F56]">
                        {app.payment.senderAccountTitle || '—'}
                      </p>
                      <p className="text-[#64748B]">
                        {app.payment.senderPhone || '—'}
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
                          leftIcon={
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                          }
                        >
                          Approve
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
            <div className="space-y-2 rounded-xl border border-[#DCE7F9] bg-[#F8FBFF] p-4 text-xs text-[#0F172A]">
              <p>
                <strong>Amount:</strong> PKR {inspectApp.payment.amountPkr}
              </p>
              <p>
                <strong>Transaction ID (TID):</strong>{' '}
                <span className="font-mono font-bold text-[#1D4ED8]">
                  {inspectApp.payment.transactionRef}
                </span>
              </p>
              <p className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-[#64748B]" />
                <strong>Sender Account Title:</strong>{' '}
                {inspectApp.payment.senderAccountTitle || 'Not provided'}
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#64748B]" />
                <strong>Sender Mobile Number:</strong>{' '}
                {inspectApp.payment.senderPhone || 'Not provided'}
              </p>
              <p>
                <strong>Proof File:</strong>{' '}
                {inspectApp.payment.proofFileName ?? 'No file attached'}
              </p>
            </div>

            {inspectApp.payment.proofPreviewUrl ? (
              <img
                src={inspectApp.payment.proofPreviewUrl}
                alt="Payment proof screenshot"
                className="max-h-80 w-full rounded-xl border border-[#E2E8F0] object-contain"
              />
            ) : (
              <div className="rounded-xl border border-dashed border-[#E2E8F0] bg-[#FFFFFF] p-6 text-center text-xs text-[#64748B]">
                <CreditCard className="mx-auto mb-2 h-8 w-8 text-[#1D4ED8]" />
                {inspectApp.payment.proofFileName
                  ? `Attachment recorded: ${inspectApp.payment.proofFileName}`
                  : 'No payment receipt file uploaded'}
              </div>
            )}

            <Input
              label="Rejection Reason (if rejecting)"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g., Transaction ID not matched or unclear screenshot"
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
                Approve Payment (Paid)
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
