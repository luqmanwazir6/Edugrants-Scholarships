import { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Pagination } from '@/components/ui/Pagination';
import { Select } from '@/components/ui/Select';
import { ScholarshipFormModal } from '@/features/admin/ScholarshipFormModal';
import { useAppStore } from '@/store/useAppStore';
import type { ClassLevel, Scholarship } from '@/types/scholarship';
import { formatDate } from '@/utils/format';

export function AdminScholarshipsPage() {
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Scholarship | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Scholarship | null>(null);

  const scholarships = useAppStore((s) => s.scholarships);
  const addScholarship = useAppStore((s) => s.addScholarship);
  const updateScholarship = useAppStore((s) => s.updateScholarship);
  const deleteScholarship = useAppStore((s) => s.deleteScholarship);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return scholarships.filter((item) => {
      if (
        classFilter !== 'all' &&
        !item.classLevels.includes(classFilter as ClassLevel)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.institutionScope.toLowerCase().includes(q) ||
        item.scholarshipType.toLowerCase().includes(q)
      );
    });
  }, [scholarships, search, classFilter]);

  const pageSize = 7;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleSave = (scholarship: Scholarship, isEdit: boolean) => {
    if (isEdit) {
      updateScholarship(scholarship.id, scholarship);
    } else {
      addScholarship(scholarship);
    }
  };

  return (
    <AdminLayout
      title="Scholarship Management (Classes 9–12)"
      subtitle="Create, edit, and configure eligibility rules, minimum marks %, and Required/Optional documents."
    >
      <div className="space-y-6">
        <Card className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search title, type, or institution scope..."
                aria-label="Search scholarships in admin table"
                className="h-11 w-full rounded-xl border border-[#E5EAF2] bg-white pl-10 pr-4 text-sm text-[#14213D] focus:border-[#2F80ED] focus:outline-none focus:ring-4 focus:ring-[#2F80ED]/15"
              />
            </div>

            <div className="w-48">
              <Select
                aria-label="Filter by class"
                value={classFilter}
                onChange={(e) => {
                  setClassFilter(e.target.value);
                  setPage(1);
                }}
                options={[
                  { label: 'All Classes (9–12)', value: 'all' },
                  { label: 'Class 9', value: 'Class 9' },
                  { label: 'Class 10', value: 'Class 10' },
                  { label: 'Class 11', value: 'Class 11' },
                  { label: 'Class 12', value: 'Class 12' },
                ]}
              />
            </div>
          </div>

          <Button
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
            leftIcon={<Plus className="h-4 w-4" />}
          >
            Create Scholarship
          </Button>
        </Card>

        {paged.length === 0 ? (
          <EmptyState
            title="No scholarships found"
            description="Adjust filters or create a new Class 9–12 scholarship."
            action={
              <Button
                onClick={() => {
                  setSearch('');
                  setClassFilter('all');
                }}
              >
                Reset Table Filters
              </Button>
            }
          />
        ) : (
          <Card padding="none" className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-sm">
                <thead className="border-b border-[#E5EAF2] bg-[#F5F9FF] text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  <tr>
                    <th className="px-6 py-3.5">Scholarship</th>
                    <th className="px-4 py-3.5">Classes</th>
                    <th className="px-4 py-3.5">Min Marks</th>
                    <th className="px-4 py-3.5">Docs Rule</th>
                    <th className="px-4 py-3.5">Deadline</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF2]">
                  {paged.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-[#F5F9FF]/50"
                    >
                      <td className="px-6 py-4">
                        <p className="font-bold text-[#14213D]">{item.title}</p>
                        <p className="text-xs text-[#64748B]">
                          {item.scholarshipType} · {item.awardAmount}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <Badge variant="sky">{item.classLevels.join(', ')}</Badge>
                      </td>
                      <td className="px-4 py-4 font-bold text-[#2F80ED]">
                        {item.minPercentage}%
                      </td>
                      <td className="px-4 py-4 text-xs text-[#64748B]">
                        {item.requiredDocuments.filter((d) => d.requirement === 'Required').length}{' '}
                        req /{' '}
                        {item.requiredDocuments.filter((d) => d.requirement === 'Optional').length}{' '}
                        opt
                      </td>
                      <td className="px-4 py-4 text-xs text-[#64748B]">
                        {formatDate(item.deadline)}
                      </td>
                      <td className="px-4 py-4">
                        <Badge
                          variant={
                            item.status === 'Open'
                              ? 'success'
                              : item.status === 'Closing Soon'
                                ? 'yellow'
                                : 'neutral'
                          }
                        >
                          {item.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setEditing(item);
                              setModalOpen(true);
                            }}
                            aria-label={`Edit ${item.title}`}
                            className="cursor-pointer rounded-lg border border-[#E5EAF2] p-2 text-[#64748B] transition hover:border-[#2F80ED] hover:text-[#2F80ED]"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(item)}
                            aria-label={`Delete ${item.title}`}
                            className="cursor-pointer rounded-lg border border-[#E5EAF2] p-2 text-[#64748B] transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>

      <ScholarshipFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        editingScholarship={editing}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteScholarship(deleteTarget.id);
        }}
        title="Delete scholarship?"
        description={`Remove "${deleteTarget?.title ?? ''}" from the demo catalog?`}
        confirmLabel="Delete"
      />
    </AdminLayout>
  );
}
