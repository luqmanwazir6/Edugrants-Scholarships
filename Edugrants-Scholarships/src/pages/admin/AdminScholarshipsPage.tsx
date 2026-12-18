import { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { ScholarshipFormModal } from '@/features/admin/ScholarshipFormModal';
import { useAppStore } from '@/store/useAppStore';
import type { ClassLevel, Scholarship } from '@/types/scholarship';
import { formatDate } from '@/utils/format';

export function AdminScholarshipsPage() {
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('all');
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
        item.scholarshipType.toLowerCase().includes(q)
      );
    });
  }, [scholarships, search, classFilter]);

  return (
    <AdminLayout
      title="Scholarships Management"
      subtitle="Configure classes (9–12), marks %, required/optional documents, deadlines, and fees."
    >
      <div className="space-y-6">
        <Card className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search scholarship title or type..."
                className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] pl-10 pr-4 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div className="w-full sm:w-52">
              <Select
                aria-label="Filter by class"
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                options={[
                  { label: 'All Classes (9–12)', value: 'all' },
                  { label: 'Class 9', value: 'Class 9' },
                  { label: 'Class 10', value: 'Class 10' },
                  { label: '1st Year (Class 11)', value: 'Class 11' },
                  { label: '2nd Year (Class 12)', value: 'Class 12' },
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
            Add Scholarship
          </Button>
        </Card>

        {/* Mobile Cards */}
        <div className="space-y-3 md:hidden">
          {filtered.map((item) => (
            <Card key={item.id} padding="sm" className="space-y-3">
              <div>
                <p className="font-bold text-[#0B1F56]">{item.title}</p>
                <p className="text-xs text-[#64748B]">
                  {item.scholarshipType} · {item.awardAmount}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="sky">{item.classLevels.join(', ')}</Badge>
                <Badge variant="blue">Min {item.minPercentage}%</Badge>
                <Badge variant={item.paymentRequired ? 'yellow' : 'success'}>
                  {item.paymentRequired && item.applicationFeePkr > 0
                    ? `PKR ${item.applicationFeePkr}`
                    : 'No Fee'}
                </Badge>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setEditing(item);
                    setModalOpen(true);
                  }}
                  leftIcon={<Pencil className="h-3.5 w-3.5" />}
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => setDeleteTarget(item)}
                  leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Desktop Table */}
        <Card padding="none" className="hidden overflow-hidden md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold uppercase text-[#64748B]">
                <tr>
                  <th className="px-6 py-3.5">Scholarship</th>
                  <th className="px-4 py-3.5">Classes</th>
                  <th className="px-4 py-3.5">Min %</th>
                  <th className="px-4 py-3.5">App Fee</th>
                  <th className="px-4 py-3.5">Docs</th>
                  <th className="px-4 py-3.5">Deadline</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-6 py-4">
                      <p className="font-bold text-[#0B1F56]">{item.title}</p>
                      <p className="text-xs text-[#64748B]">
                        {item.scholarshipType} · {item.awardAmount}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="sky">{item.classLevels.join(', ')}</Badge>
                    </td>
                    <td className="px-4 py-4 font-bold text-[#1D4ED8]">
                      {item.minPercentage}%
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant={item.paymentRequired ? 'yellow' : 'success'}>
                        {item.paymentRequired && item.applicationFeePkr > 0
                          ? `PKR ${item.applicationFeePkr}`
                          : 'No Fee'}
                      </Badge>
                    </td>
                    <td className="px-4 py-4 text-xs text-[#334155]">
                      {item.requiredDocuments.filter((d) => d.requirement === 'Required').length}{' '}
                      req /{' '}
                      {item.requiredDocuments.filter((d) => d.requirement === 'Optional').length}{' '}
                      opt
                    </td>
                    <td className="px-4 py-4 text-xs text-[#334155]">
                      {formatDate(item.deadline)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditing(item);
                            setModalOpen(true);
                          }}
                          aria-label={`Edit ${item.title}`}
                          className="cursor-pointer rounded-lg border border-[#E2E8F0] p-2 text-[#64748B] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          aria-label={`Delete ${item.title}`}
                          className="cursor-pointer rounded-lg border border-[#E2E8F0] p-2 text-[#64748B] hover:border-red-300 hover:bg-red-50 hover:text-red-600"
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
      </div>

      <ScholarshipFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        editingScholarship={editing}
        onSave={(sch, isEdit) =>
          isEdit ? updateScholarship(sch.id, sch) : addScholarship(sch)
        }
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteScholarship(deleteTarget.id);
        }}
        title="Delete scholarship?"
        description={`Remove "${deleteTarget?.title ?? ''}"?`}
        confirmLabel="Delete"
      />
    </AdminLayout>
  );
}
