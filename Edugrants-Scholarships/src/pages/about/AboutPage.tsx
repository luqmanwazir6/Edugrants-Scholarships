import { ArrowRight, CheckCircle2, GraduationCap, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function AboutPage() {
  return (
    <PublicLayout>
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-1 text-xs font-semibold text-[#1D4ED8]">
            <GraduationCap className="h-4 w-4" />
            About Scholar Motive · Dera Ismail Khan
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-[#102A43] sm:text-4xl">
            Simple scholarship support for Classes 9–12
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#334155] sm:text-base">
            Scholar Motive makes applying for educational scholarships in Dera Ismail
            Khan straightforward, mobile-friendly, and transparent.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-6 bg-[#FFFFFF] px-4 py-12 sm:px-6">
        <Card padding="lg" className="space-y-4">
          <h2 className="text-xl font-extrabold text-[#102A43]">
            Why Scholar Motive is kept simple
          </h2>
          <p className="text-sm leading-relaxed text-[#334155]">
            Students in Class 9, Class 10, Class 11, and Class 12 should not need to
            navigate complicated portals just to apply for support. On Scholar Motive,
            you can complete one guided step-by-step form, upload only the documents
            your chosen scholarship requires, complete the fee step if applicable, and
            receive an instant application reference number.
          </p>
          <ul className="space-y-2.5 pt-2 text-sm text-[#0F172A]">
            {[
              'Built for Class 9–12 students in Dera Ismail Khan',
              'Automatic percentage calculation from obtained & total marks',
              'Dynamic required & optional document uploads configured per scholarship',
              'Transparent review and manual payment verification by the scholarship admin',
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
              <p className="font-bold text-[#102A43]">Ready to apply?</p>
              <p className="text-xs text-[#64748B]">
                Start your Class 9–12 application in a few minutes.
              </p>
            </div>
          </div>
          <Link to="/apply">
            <Button variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Start Application
            </Button>
          </Link>
        </Card>
      </section>
    </PublicLayout>
  );
}
