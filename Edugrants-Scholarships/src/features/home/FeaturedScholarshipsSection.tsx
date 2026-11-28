import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Button } from '@/components/ui/Button';
import { ScholarshipCard } from '@/features/scholarships/ScholarshipCard';
import { useAppStore } from '@/store/useAppStore';

export function FeaturedScholarshipsSection() {
  const scholarships = useAppStore((s) => s.scholarships);
  const featured = scholarships.filter((item) => item.featured).slice(0, 6);

  return (
    <section className="bg-white/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            align="left"
            eyebrow="Featured Demo Grants"
            title="Class 9–12 scholarships open in D.I. Khan"
            subtitle="Configurable demo scholarship programs for Matric and Intermediate students with clear marks % and document rules."
          />
          <Link to="/scholarships">
            <Button
              variant="outline"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              View All Scholarships
            </Button>
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((scholarship, idx) => (
            <ScholarshipCard
              key={scholarship.id}
              scholarship={scholarship}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
