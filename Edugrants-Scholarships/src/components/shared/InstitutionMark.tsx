import { MapPin } from 'lucide-react';

interface InstitutionMarkProps {
  name: string;
  shortCode: string;
  area: string;
  accentColor: string;
  isDemoEntry?: boolean;
}

export function InstitutionMark({
  name,
  shortCode,
  area,
  accentColor,
  isDemoEntry = false,
}: InstitutionMarkProps) {
  return (
    <div className="flex min-w-[260px] max-w-[300px] items-center gap-3.5 rounded-2xl border border-[#E5EAF2] bg-white px-5 py-4 shadow-[0_10px_28px_-12px_rgba(20,33,61,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#69B3F0]/60">
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl px-1 text-[10px] font-extrabold tracking-wide text-white shadow-sm"
        style={{ backgroundColor: accentColor }}
      >
        {shortCode}
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-bold text-[#14213D]">{name}</p>
        <p className="flex items-center gap-1 text-xs text-[#64748B]">
          <MapPin className="h-3 w-3 shrink-0 text-[#2F80ED]" />
          <span className="truncate">{area}</span>
        </p>
        {isDemoEntry && (
          <span className="mt-0.5 inline-block text-[10px] font-semibold text-[#9A6B00]">
            Demo Entry
          </span>
        )}
      </div>
    </div>
  );
}
