export function formatDate(dateStr: string): string {
  if (!dateStr) return 'Rolling';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function daysUntil(dateStr: string): number | null {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return null;
  const now = new Date();
  const diffMs = parsed.getTime() - now.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function formatDeadlineRelative(dateStr: string): string {
  const days = daysUntil(dateStr);
  if (days === null) return 'Rolling deadline';
  if (days < 0) return 'Closed';
  if (days === 0) return 'Due today';
  if (days === 1) return '1 day left';
  if (days <= 30) return `${days} days left`;
  return formatDate(dateStr);
}

export function formatCurrencyRange(amount: string): string {
  return amount;
}
