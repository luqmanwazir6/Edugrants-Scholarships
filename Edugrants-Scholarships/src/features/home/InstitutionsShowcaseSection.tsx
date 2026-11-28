import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { InstitutionMark } from '@/components/shared/InstitutionMark';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/store/useAppStore';

export function InstitutionsShowcaseSection() {
  const institutions = useAppStore((s) => s.institutions);
  const marqueeList = [...institutions.slice(0, 10), ...institutions.slice(0, 10)];

  return (
    <section
      id="institutions"
      className="relative -mt-10 z-20 mx-auto max-w-7xl px-4 sm:px-6"
    >
      <div className="overflow-hidden rounded-3xl border border-[#E5EAF2] bg-white py-8 shadow-[0_20px_50px_-15px_rgba(20,33,61,0.12)]">
        <div className="flex flex-col items-center justify-between gap-4 px-6 text-center md:flex-row md:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#2F80ED]">
              Dera Ismail Khan Directory
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#14213D] sm:text-xl">
              Schools &amp; Colleges of Dera Ismail Khan (Classes 9–12)
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Covers Government &amp; Private Schools, Colleges, Higher Secondary,
              and Tehsil Campuses ({institutions.length} listed · editable in Admin).
            </p>
          </div>
          <Link to="/institutions" className="shrink-0">
            <Button
              variant="outline"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
            >
              View All Institutions
            </Button>
          </Link>
        </div>

        <div className="relative mt-6 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />

          <div className="flex w-max gap-4 px-4 animate-marquee">
            {marqueeList.map((inst, idx) => (
              <InstitutionMark
                key={`${inst.id}-${idx}`}
                name={inst.name}
                shortCode={inst.shortCode}
                area={inst.area}
                accentColor={inst.accentColor}
                isDemoEntry={inst.isDemoEntry}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
