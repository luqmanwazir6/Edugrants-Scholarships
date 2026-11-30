import { Badge } from '@/components/ui/Badge';
import type { ApplicationStatus, PaymentStatus } from '@/types/application';

const appStatusVariant: Record<
  ApplicationStatus,
  'sky' | 'blue' | 'yellow' | 'purple' | 'success' | 'danger'
> = {
  Submitted: 'sky',
  'Under Review': 'blue',
  'Documents Required': 'yellow',
  Verified: 'purple',
  Approved: 'success',
  Rejected: 'danger',
};

const payStatusVariant: Record<
  PaymentStatus,
  'neutral' | 'yellow' | 'success' | 'danger' | 'sky'
> = {
  Unpaid: 'neutral',
  'Pending Verification': 'yellow',
  Paid: 'success',
  Rejected: 'danger',
  Refund: 'sky',
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return <Badge variant={appStatusVariant[status]}>{status}</Badge>;
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return <Badge variant={payStatusVariant[status]}>{status}</Badge>;
}
