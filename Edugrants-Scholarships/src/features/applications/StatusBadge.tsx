import { Badge } from '@/components/ui/Badge';
import type { ApplicationStatus } from '@/types/application';

const statusVariantMap: Record<
  ApplicationStatus,
  'neutral' | 'sky' | 'blue' | 'purple' | 'yellow' | 'success' | 'danger'
> = {
  Draft: 'neutral',
  Submitted: 'sky',
  'Under Review': 'blue',
  'Documents Required': 'yellow',
  Verified: 'purple',
  Approved: 'success',
  Rejected: 'danger',
  Awarded: 'success',
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return <Badge variant={statusVariantMap[status]}>{status}</Badge>;
}
