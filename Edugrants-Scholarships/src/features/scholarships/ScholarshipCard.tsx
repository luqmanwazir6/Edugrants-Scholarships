import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  FileText,
  GraduationCap,
  Percent,
  School,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/store/useAppStore';
import type { Scholarship } from '@/types/scholarship';
import { cn } from '@/utils/cn';
import { formatDate, formatDeadlineRelative } from '@/utils/format';

interface ScholarshipCardProps {
  scholarship: Scholarship;
  index?: number;
}

export function ScholarshipCard({ scholarship, index = 0 }: ScholarshipCardProps) {
  const savedIds = useAppStore((s) => s.savedIds);
  const toggleSave = useAppStore((s) => s.toggleSaveScholarship);
  const isSaved = savedIds.includes(scholarship.id);

  const requiredCount = scholarship.requiredDocuments.filter(
    (d) => d.requirement === 'Required',
  ).length;

  const statusVariant =
    scholarship.status === 'Open'
      ? 'success'
      : scholarship.status === 'Closing Soon'
        ? 'yellow'
        : 'neutral';

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-[0_10px_30px_-14px_rgba(20,33,61,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#69B3F0]/70 hover:shadow-[0_20px_42px_-16px_rgba(47,128,237,0.22)]"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant={statusVariant}>{scholarship.status}</Badge>
            <Badge variant="blue">{scholarship.scholarshipType}</Badge>
          </div>
          <button
            type="button"
            onClick={() => toggleSave(scholarship.id)}
            aria-label={isSaved ? 'Remove from saved scholarships' : 'Save scholarship'}
            aria-pressed={isSaved}
            className={cn(
              'flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all',
              isSaved
                ? 'border-[#FFC928] bg-[#FFC928]/20 text-[#9A6B00]'
                : 'border-[#E5EAF2] bg-[#F5F9FF] text-[#64748B] hover:border-[#2F80ED]/40 hover:text-[#2F80ED]',
            )}
          >
            <Bookmark className={cn('h-4 w-4', isSaved && 'fill-current')} />
          </button>
        </div>

        <div className="mt-4">
          <Link
            to={`/scholarships/${scholarship.slug}`}
            className="block text-lg font-bold leading-snug text-[#14213D] transition-colors group-hover:text-[#2F80ED]"
          >
            {scholarship.title}
          </Link>
          <div className="mt-2 space-y-1 text-xs text-[#64748B]">
            <p className="flex items-center gap-1.5 font-medium text-[#14213D]">
              <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#2F80ED]" />
              <span>Classes: {scholarship.classLevels.join(', ')}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <School className="h-3.5 w-3.5 shrink-0 text-[#69B3F0]" />
              <span className="truncate">{scholarship.institutionScope}</span>
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-2 rounded-xl bg-[#F5F9FF] p-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium text-[#64748B]">Support / Benefit</span>
            <span className="text-right font-bold text-[#2F80ED]">
              {scholarship.awardAmount}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-[#E5EAF2] pt-2">
            <span className="inline-flex items-center gap-1 text-[#64748B]">
              <Percent className="h-3.5 w-3.5 text-[#16A34A]" />
              Min Marks: <strong className="text-[#14213D]">{scholarship.minPercentage}%</strong>
            </span>
            <span className="inline-flex items-center gap-1 text-[#64748B]">
              <FileText className="h-3.5 w-3.5 text-[#2F80ED]" />
              <strong className="text-[#14213D]">{requiredCount}</strong> req. docs
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#E5EAF2] pt-4">
        <div className="text-xs">
          <p className="flex items-center gap-1 font-medium text-[#64748B]">
            <Calendar className="h-3.5 w-3.5 text-[#2F80ED]" />
            <span>{formatDate(scholarship.deadline)}</span>
          </p>
          <p className="mt-0.5 font-semibold text-[#14213D]">
            {formatDeadlineRelative(scholarship.deadline)}
          </p>
        </div>

        <div className="flex items-center gap-2">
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
      </div>
    </motion.article>
  );
}
