import { Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ScholarshipCard } from '@/features/scholarships/ScholarshipCard';
import { useAppStore } from '@/store/useAppStore';

export function SavedScholarshipsPage() {
  const scholarships = useAppStore((s) => s.scholarships);
  const savedIds = useAppStore((s) => s.savedIds);

  const savedScholarships = scholarships.filter((s) => savedIds.includes(s.id));

  return (
    <DashboardLayout
      title="Saved Scholarships"
      subtitle="Your personal shortlist persisted in browser localStorage."
    >
      {savedScholarships.length === 0 ? (
        <EmptyState
          icon={<Bookmark className="h-7 w-7" />}
          title="No saved scholarships yet"
          description="Bookmark promising opportunities while browsing the Scholarship Explorer to keep them handy here."
          action={
            <Link to="/scholarships">
              <Button>Explore Scholarships</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {savedScholarships.map((item, idx) => (
            <ScholarshipCard key={item.id} scholarship={item} index={idx} />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
