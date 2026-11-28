import { useMemo, useState } from 'react';
import { ClipboardList, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ApplicationCard } from '@/features/applications/ApplicationCard';
import { useAppStore } from '@/store/useAppStore';
import type { ApplicationStatus } from '@/types/application';
import { cn } from '@/utils/cn';

const statusTabs: Array<'All' | ApplicationStatus> = [
  'All',
  'Draft',
  'Submitted',
  'Under Review',
  'Documents Required',
  'Verified',
  'Approved',
  'Rejected',
  'Awarded',
];

export function ApplicationsPage() {
  const [activeStatus, setActiveStatus] = useState<'All' | ApplicationStatus>('All');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const navigate = useNavigate();

  const scholarships = useAppStore((s) => s.scholarships);
  const applications = useAppStore((s) => s.applications);
  const updateStatus = useAppStore((s) => s.updateApplicationStatus);
  const updateNotes = useAppStore((s) => s.updateApplicationNotes);
  const removeApplication = useAppStore((s) => s.removeApplication);

  const filteredApps = useMemo(() => {
    if (activeStatus === 'All') return applications;
    return applications.filter((a) => a.status === activeStatus);
  }, [applications, activeStatus]);

  return (
    <DashboardLayout
      title="My Applications"
      subtitle="Track your Class 9–12 scholarship applications across every verification stage."
    >
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            {statusTabs.map((tab) => {
              const count =
                tab === 'All'
                  ? applications.length
                  : applications.filter((a) => a.status === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveStatus(tab)}
                  className={cn(
                    'cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition',
                    activeStatus === tab
                      ? 'border-[#2F80ED] bg-[#2F80ED] text-white shadow-xs'
                      : 'border-[#E5EAF2] bg-white text-[#64748B] hover:border-[#69B3F0] hover:text-[#14213D]',
                  )}
                >
                  {tab} ({count})
                </button>
              );
            })}
          </div>

          <Button
            size="sm"
            onClick={() => navigate('/apply')}
            leftIcon={<Plus className="h-4 w-4" />}
          >
            New Demo Application
          </Button>
        </div>

        {filteredApps.length === 0 ? (
          <EmptyState
            icon={<ClipboardList className="h-7 w-7" />}
            title={
              activeStatus === 'All'
                ? 'No applications yet'
                : `No applications with status "${activeStatus}"`
            }
            description="Start the 8-step guided application wizard for any D.I. Khan Class 9–12 scholarship."
            action={
              activeStatus !== 'All' ? (
                <Button variant="outline" onClick={() => setActiveStatus('All')}>
                  View All Applications
                </Button>
              ) : (
                <Link to="/scholarships">
                  <Button>Browse Scholarships</Button>
                </Link>
              )
            }
          />
        ) : (
          <div className="space-y-5">
            {filteredApps.map((app) => {
              const sch = scholarships.find((s) => s.id === app.scholarshipId);
              if (!sch) return null;
              return (
                <ApplicationCard
                  key={app.id}
                  application={app}
                  scholarship={sch}
                  onStatusChange={(nextStatus) => updateStatus(app.id, nextStatus)}
                  onNotesSave={(notes) => updateNotes(app.id, notes)}
                  onRemove={() => setDeleteTargetId(app.id)}
                />
              );
            })}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={deleteTargetId !== null}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) removeApplication(deleteTargetId);
        }}
        title="Delete demo application?"
        description="Removes this demo application entry from your local tracker."
        confirmLabel="Remove"
      />
    </DashboardLayout>
  );
}
