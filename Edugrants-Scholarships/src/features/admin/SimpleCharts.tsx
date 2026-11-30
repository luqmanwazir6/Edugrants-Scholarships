import { Card } from '@/components/ui/Card';
import type { AdminReportMetric } from '@/types/admin';

interface BarChartCardProps {
  title: string;
  subtitle: string;
  data: AdminReportMetric[];
}

export function MonthlyBarChart({ title, subtitle, data }: BarChartCardProps) {
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  return (
    <Card>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#102A43]">{title}</h2>
          <p className="text-xs text-[#64748B]">{subtitle}</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium text-[#334155]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1D4ED8]" />
            Applications
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0F172A]" />
            Approved Grants
          </span>
        </div>
      </div>

      <div className="flex h-56 items-end justify-between gap-3 border-b border-[#E2E8F0] pb-2">
        {data.map((item) => {
          const primaryHeight = Math.round((item.value / maxValue) * 100);
          const secondaryHeight = Math.round(
            ((item.secondaryValue ?? 0) / maxValue) * 100,
          );
          return (
            <div
              key={item.label}
              className="flex flex-1 flex-col items-center justify-end gap-2 h-full"
            >
              <div className="flex h-full w-full items-end justify-center gap-1.5">
                <div
                  title={`${item.label} Applications: ${item.value}`}
                  className="w-4 rounded-t-lg bg-[#1D4ED8] transition-all duration-300 sm:w-6"
                  style={{ height: `${Math.max(primaryHeight, 8)}%` }}
                />
                {item.secondaryValue !== undefined && (
                  <div
                    title={`${item.label} Approved: ${item.secondaryValue}`}
                    className="w-3 rounded-t-lg bg-[#102A43] transition-all duration-300 sm:w-4"
                    style={{ height: `${Math.max(secondaryHeight, 6)}%` }}
                  />
                )}
              </div>
              <span className="text-xs font-semibold text-[#64748B]">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export function BreakdownBars({
  title,
  subtitle,
  data,
}: {
  title: string;
  subtitle: string;
  data: AdminReportMetric[];
}) {
  const colors = ['bg-[#1D4ED8]', 'bg-[#102A43]', 'bg-[#16A34A]', 'bg-[#64748B]'];

  return (
    <Card>
      <h2 className="text-lg font-bold text-[#102A43]">{title}</h2>
      <p className="mt-0.5 text-xs text-[#64748B]">{subtitle}</p>

      <div className="mt-6 space-y-4">
        {data.map((item, idx) => (
          <div key={item.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#102A43]">{item.label}</span>
              <span className="text-[#334155]">{item.value}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
              <div
                className={`h-full rounded-full ${colors[idx % colors.length]}`}
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
