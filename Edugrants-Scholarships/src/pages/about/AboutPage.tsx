import { ArrowUpRight, CheckCircle2, GraduationCap, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function AboutPage() {
  return (
    <PublicLayout>
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7F9] bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold text-[#1D4ED8]">
            <GraduationCap className="h-4 w-4" />
            About Scholar Motive · Dera Ismail Khan
          </span>
          <h1 className="mt-4 font-[var(--font-heading)] text-3xl font-bold text-[#0F172A] sm:text-4xl">
            Transparent scholarship support for Class 9 to 2nd Year
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#475569] sm:text-base">
            Scholar Motive makes applying for educational scholarships straightforward,
            mobile-friendly, and verifiable without requiring complicated portals.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-6 bg-[#FFFFFF] px-4 py-12 sm:px-6">
        <Card padding="lg" className="space-y-4">
          <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#0B1F56]">
            How Scholar Motive serves students
          </h2>
          <p className="text-sm leading-relaxed text-[#334155]">
            Students in Class 9, Class 10, 1st Year (Class 11), and 2nd Year (Class 12)
            can apply directly from their mobile phone. Your progress is automatically
            saved while filling the form, marks percentages are calculated instantly, and
            you receive an official Reference ID to track payment and scholarship approval
            at any time.
          </p>
          <ul className="space-y-2.5 pt-2 text-sm text-[#0F172A]">
            {[
              'Exclusively for Class 9, Class 10, 1st Year, and 2nd Year students',
              'Automatic saving of all entered details and uploaded documents',
              'Instant percentage calculation from obtained and total marks',
              'Direct Easypaisa, JazzCash & Bank fee proof verification by Admin',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 shrink-0 text-[#1D4ED8]" />
            <div>
              <p className="font-bold text-[#0B1F56]">Ready to apply?</p>
              <p className="text-xs text-[#64748B]">
                Start your Class 9–12 scholarship application in minutes.
              </p>
            </div>
          </div>
          <Link to="/apply">
            <Button variant="primary" rightIcon={<ArrowUpRight className="h-4 w-4" />}>
              Start Application
            </Button>
          </Link>
        </Card>
      </section>
    </PublicLayout>
  );
}
