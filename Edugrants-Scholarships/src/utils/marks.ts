export function calculatePercentage(obtained: number, total: number): number {
  if (!total || total <= 0 || obtained < 0) return 0;
  const pct = (obtained / total) * 100;
  return Math.round(pct * 100) / 100;
}
