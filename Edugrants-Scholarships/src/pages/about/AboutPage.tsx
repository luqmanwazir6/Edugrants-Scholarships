import {
  ArrowRight,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const values = [
  {
    title: 'Built for Classes 9–12',
    description:
      'Focused exclusively on Matric and Intermediate students across Dera Ismail Khan schools and colleges.',
    icon: Sparkles,
  },
  {
    title: 'Clear Marks & Document Rules',
    description:
      'Transparent minimum marks %, auto percentage calculation, and per-scholarship document checklists.',
    icon: ShieldCheck,
  },
  {
    title: 'Committee-Reviewed Awards',
    description:
      'Every application goes through structured document verification and human review — no blind automated awards.',
    icon: HeartHandshake,
  },
];

export function AboutPage() {
  return (
    <PublicLayout>
      <section className="bg-gradient-to-br from-[#2F80ED] via-[#69B3F0] to-[#75B8F0] py-16 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1 text-xs font-semibold">
            <Compass className="h-3.5 w-3.5 text-[#FFC928]" />
            About Edugrants · Dera Ismail Khan
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Supporting Class 9–12 students across Dera Ismail Khan
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/90 sm:text-lg">
            Edugrants helps deserving and high-achieving Matric and Intermediate
            students in D.I. Khan discover scholarships, verify marks, submit
            documents, and track every review stage.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Card padding="lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2F80ED]/10 text-[#2F80ED]">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-[#14213D]">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
              To eliminate confusion for Class 9, 10, 11, and 12 students in Dera
              Ismail Khan by organizing school and college scholarships, clear
              eligibility rules, and document verification in one transparent portal.
            </p>
          </Card>

          <Card padding="lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFC928]/25 text-[#9A6B00]">
              <Eye className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-[#14213D]">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Ensuring no talented or deserving student in D.I. Khan City, Paharpur,
              Paroa, Kulachi, or Daraban drops out of Matric or FSc due to missing
              information or unverified fee support.
            </p>
          </Card>
        </div>

        <div className="mt-16">
          <SectionHeader
            eyebrow="How We Help"
            title="Core platform principles"
            subtitle="Designed to serve D.I. Khan students, schools, colleges, and scholarship administrators."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <Card key={val.title} hoverable>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2F80ED]/10 text-[#2F80ED]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#14213D]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {val.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>

        <Card
          padding="lg"
          className="mt-16 flex flex-col items-center justify-between gap-6 bg-[#14213D] text-white md:flex-row"
        >
          <div>
            <h2 className="text-2xl font-extrabold">
              Explore D.I. Khan Class 9–12 Scholarships
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Browse open demo programs or check your marks &amp; document readiness.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/scholarships">
              <Button
                variant="accent"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Browse Scholarships
              </Button>
            </Link>
            <Link to="/institutions">
              <Button
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/20"
              >
                D.I. Khan Directory
              </Button>
            </Link>
          </div>
        </Card>
      </section>
    </PublicLayout>
  );
}
