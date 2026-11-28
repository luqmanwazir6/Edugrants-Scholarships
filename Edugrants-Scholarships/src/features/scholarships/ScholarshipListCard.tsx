import { ArrowRight, Bookmark, Calendar, FileText, GraduationCap, School } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/store/useAppStore';
import type { Scholarship } from '@/types/scholarship';
import { cn } from '@/utils/cn';
import { formatDate, formatDeadlineRelative } from '@/utils/format';

interface ScholarshipListCardProps {
  scholarship: Scholarship;
}

export function ScholarshipListCard({ scholarship }: ScholarshipListCardProps) {
  const savedIds = useAppStore((s) => s.savedIds);
  const toggleSave = useAppStore((s) => s.toggleSaveScholarship);
  const isSaved = savedIds.includes(scholarship.id);
  const requiredCount = scholarship.requiredDocuments.filter(
    (d) => d.requirement === 'Required',
  ).length;

  return (
    <article className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E5EAF2] bg-white p-5 shadow-sm transition-all hover:border-[#69B3F0] hover:shadow-md md:flex-row md:items-center">
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={scholarship.status === 'Open' ? 'success' : 'yellow'}>
            {scholarship.status}
          </Badge>
          <Badge variant="blue">{scholarship.scholarshipType}</Badge>
          <span className="text-xs font-bold text-[#2F80ED]">
            {scholarship.awardAmount}
          </span>
        </div>

        <Link
          to={`/scholarships/${scholarship.slug}`}
          className="block text-lg font-bold text-[#14213D] hover:text-[#2F80ED]"
        >
          {scholarship.title}
        </Link>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B]">
          <span className="inline-flex items-center gap-1 font-medium text-[#14213D]">
            <GraduationCap className="h-3.5 w-3.5 text-[#2F80ED]" />
            {scholarship.classLevels.join(', ')} · Min {scholarship.minPercentage}%
          </span>
          <span className="inline-flex items-center gap-1">
            <School className="h-3.5 w-3.5 text-[#69B3F0]" />
            {scholarship.institutionScope}
          </span>
          <span className="inline-flex items-center gap-1">
            <FileText className="h-3.5 w-3.5 text-[#2F80ED]" />
            {requiredCount} required docs
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-[#2F80ED]" />
            {formatDate(scholarship.deadline)} ({formatDeadlineRelative(scholarship.deadline)})
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => toggleSave(scholarship.id)}
          aria-label={isSaved ? 'Unsave scholarship' : 'Save scholarship'}
          className={cn(
            'inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition',
            isSaved
              ? 'border-[#FFC928] bg-[#FFC928]/20 text-[#9A6B00]'
              : 'border-[#E5EAF2] bg-[#F5F9FF] text-[#64748B] hover:border-[#2F80ED]',
          )}
        >
          <Bookmark className={cn('h-4 w-4', isSaved && 'fill-current')} />
        </button>
        <Link to={`/scholarships/${scholarship.slug}`}>
          <Button size="sm" variant="outline">
            Details
          </Button>
        </Link>
        <Link to={`/apply/${scholarship.slug}`}>
          <Button size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
            Apply
          </Button>
        </Link>
      </div>
    </article>
  );
}
