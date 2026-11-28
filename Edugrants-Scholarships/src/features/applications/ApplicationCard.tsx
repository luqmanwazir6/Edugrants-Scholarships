import { useState } from 'react';
import { Calendar, CheckCircle2, Circle, ExternalLink, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import type { ApplicationStatus, ScholarshipApplication } from '@/types/application';
import type { Scholarship } from '@/types/scholarship';
import { formatDate, formatDeadlineRelative } from '@/utils/format';
import { StatusBadge } from './StatusBadge';

interface ApplicationCardProps {
  application: ScholarshipApplication;
  scholarship: Scholarship;
  onStatusChange: (status: ApplicationStatus) => void;
  onNotesSave: (notes: string) => void;
  onRemove: () => void;
}

const statusOptions: Array<{ label: string; value: ApplicationStatus }> = [
  { label: 'Draft', value: 'Draft' },
  { label: 'Submitted', value: 'Submitted' },
  { label: 'Under Review', value: 'Under Review' },
  { label: 'Documents Required', value: 'Documents Required' },
  { label: 'Verified', value: 'Verified' },
  { label: 'Approved', value: 'Approved' },
  { label: 'Rejected', value: 'Rejected' },
  { label: 'Awarded', value: 'Awarded' },
];

export function ApplicationCard({
  application,
  scholarship,
  onStatusChange,
  onNotesSave,
  onRemove,
}: ApplicationCardProps) {
  const [notesDraft, setNotesDraft] = useState(application.notes);
  const notesDirty = notesDraft !== application.notes;

  return (
    <Card className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={application.status} />
            <span className="text-xs font-medium text-[#64748B]">
              Updated {formatDate(application.updatedAt)}
            </span>
          </div>
          <Link
            to={`/scholarships/${scholarship.slug}`}
            className="inline-flex items-center gap-1.5 text-lg font-bold text-[#14213D] hover:text-[#2F80ED]"
          >
            <span>{scholarship.title}</span>
            <ExternalLink className="h-4 w-4 text-[#64748B]" />
          </Link>
          <p className="text-xs font-medium text-[#64748B]">
            {scholarship.classLevels.join(', ')} · Min {scholarship.minPercentage}% ·{' '}
            <span className="text-[#2F80ED]">{scholarship.awardAmount}</span>
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="w-48">
            <Select
              aria-label="Demo status selector"
              value={application.status}
              onChange={(e) => onStatusChange(e.target.value as ApplicationStatus)}
              options={statusOptions}
            />
          </div>
          <button
            type="button"
            onClick={onRemove}
            aria-label="Remove application"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E5EAF2] text-[#64748B] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {application.internalReviewNote && (
        <div className="rounded-xl border border-[#FFC928]/50 bg-[#FFC928]/15 px-4 py-2.5 text-xs font-medium text-[#14213D]">
          <strong>Admin Review Feedback:</strong> {application.internalReviewNote}
        </div>
      )}

      <div className="grid gap-4 rounded-xl bg-[#F5F9FF] p-4 sm:grid-cols-2">
        <div className="flex items-center gap-2.5 text-xs">
          <Calendar className="h-4 w-4 text-[#2F80ED]" />
          <div>
            <p className="font-medium text-[#64748B]">Scholarship Deadline</p>
            <p className="font-bold text-[#14213D]">
              {formatDate(scholarship.deadline)} ({formatDeadlineRelative(scholarship.deadline)})
            </p>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#64748B]">Application Progress</span>
            <span className="text-[#2F80ED]">{application.progressPercent}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#E5EAF2]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2F80ED] to-[#69B3F0] transition-all duration-300"
              style={{ width: `${application.progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div>
        <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#64748B]">
          Application Timeline ({application.attachedDocIds.length} docs attached)
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {application.timeline.map((evt) => (
            <div
              key={evt.id}
              className="flex items-start gap-2 rounded-xl border border-[#E5EAF2] bg-white p-3 text-xs"
            >
              {evt.completed ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
              ) : (
                <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8]" />
              )}
              <div>
                <p className="font-semibold text-[#14213D]">{evt.label}</p>
                <p className="text-[11px] text-[#64748B]">{evt.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#64748B]">
          Student Notes
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <textarea
            rows={2}
            value={notesDraft}
            onChange={(e) => setNotesDraft(e.target.value)}
            placeholder="Track Bonafide signature, DMC attestation, or committee follow-ups..."
            className="w-full rounded-xl border border-[#E5EAF2] bg-white px-3.5 py-2 text-sm text-[#14213D] focus:border-[#2F80ED] focus:outline-none focus:ring-4 focus:ring-[#2F80ED]/15"
          />
          {notesDirty && (
            <Button
              size="sm"
              className="self-end"
              onClick={() => onNotesSave(notesDraft)}
            >
              Save Note
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
