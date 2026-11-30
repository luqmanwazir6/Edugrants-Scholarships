import { useEffect, useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import {
  institutionFormSchema,
  type InstitutionFormValues,
} from '@/schemas/scholarship.schema';
import { useAppStore } from '@/store/useAppStore';
import type { ClassLevel, InstitutionInfo } from '@/types/scholarship';

const ALL_CLASSES: ClassLevel[] = ['Class 9', 'Class 10', 'Class 11', 'Class 12'];

export function AdminInstitutionsPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<InstitutionInfo | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<InstitutionInfo | null>(null);

  const institutions = useAppStore((s) => s.institutions);
  const institutionRequests = useAppStore((s) => s.institutionRequests);
  const addInstitution = useAppStore((s) => s.addInstitution);
  const updateInstitution = useAppStore((s) => s.updateInstitution);
  const deleteInstitution = useAppStore((s) => s.deleteInstitution);
  const resolveRequest = useAppStore((s) => s.resolveInstitutionRequest);

  const {
    register,
    watch,
    setValue,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<InstitutionFormValues>({
    resolver: zodResolver(institutionFormSchema),
    defaultValues: {
      name: '',
      shortCode: '',
      type: 'Government School',
      category: 'Boys',
      area: '',
      tehsil: 'D.I. Khan City',
      classesOffered: ['Class 9', 'Class 10'],
      contactInfo: '',
      verifiedEntry: false,
      isDemoEntry: true,
    },
  });

  useEffect(() => {
    if (!modalOpen) return;
    if (editing) {
      reset({
        name: editing.name,
        shortCode: editing.shortCode,
        type: editing.type,
        category: editing.category,
        area: editing.area,
        tehsil: editing.tehsil,
        classesOffered: editing.classesOffered,
        contactInfo: editing.contactInfo,
        verifiedEntry: editing.verifiedEntry,
        isDemoEntry: editing.isDemoEntry,
      });
    } else {
      reset({
        name: '',
        shortCode: '',
        type: 'Government School',
        category: 'Boys',
        area: '',
        tehsil: 'D.I. Khan City',
        classesOffered: ['Class 9', 'Class 10'],
        contactInfo: 'Office Contact (Editable Demo)',
        verifiedEntry: false,
        isDemoEntry: true,
      });
    }
  }, [modalOpen, editing, reset]);

  const selectedClasses = watch('classesOffered');

  const toggleClass = (cls: ClassLevel) => {
    const next = selectedClasses.includes(cls)
      ? selectedClasses.filter((c) => c !== cls)
      : [...selectedClasses, cls];
    setValue('classesOffered', next, { shouldValidate: true });
  };

  const onSubmit = (values: InstitutionFormValues) => {
    if (editing) {
      updateInstitution(editing.id, values);
    } else {
      addInstitution({
        id: `inst-${Date.now()}`,
        ...values,
      });
    }
    setModalOpen(false);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return institutions.filter((inst) => {
      if (typeFilter !== 'all' && inst.type !== typeFilter) return false;
      if (!q) return true;
      return (
        inst.name.toLowerCase().includes(q) ||
        inst.area.toLowerCase().includes(q) ||
        inst.tehsil.toLowerCase().includes(q)
      );
    });
  }, [institutions, search, typeFilter]);

  return (
    <AdminLayout
      title="Schools & Colleges (D.I. Khan)"
      subtitle="Add, edit, or remove local institutions and resolve student requests."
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
                placeholder="Search school, college, or area..."
                className="h-11 w-full rounded-xl border border-[#E5EAF2] bg-white pl-10 pr-4 text-sm text-[#14213D]"
              />
            </div>
            <div className="w-56">
              <Select
                aria-label="Filter institution type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                options={[
                  { label: 'All Types', value: 'all' },
                  { label: 'Government School', value: 'Government School' },
                  { label: 'Private School', value: 'Private School' },
                  { label: 'Government College', value: 'Government College' },
                  { label: 'Private College', value: 'Private College' },
                  { label: 'Higher Secondary School', value: 'Higher Secondary School' },
                  { label: 'Technical / Commerce', value: 'Technical / Commerce' },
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
            Add Institution
          </Button>
        </Card>

        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-[#E5EAF2] bg-[#F5F9FF] text-xs font-bold uppercase text-[#64748B]">
                <tr>
                  <th className="px-6 py-3.5">Institution</th>
                  <th className="px-4 py-3.5">Type</th>
                  <th className="px-4 py-3.5">Location / Tehsil</th>
                  <th className="px-4 py-3.5">Classes</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF2]">
                {filtered.map((inst) => (
                  <tr key={inst.id} className="hover:bg-[#F5F9FF]/50">
                    <td className="px-6 py-4">
                      <p className="font-bold text-[#14213D]">{inst.name}</p>
                      <p className="text-xs text-[#64748B]">
                        {inst.shortCode} · {inst.category}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="sky">{inst.type}</Badge>
                    </td>
                    <td className="px-4 py-4 text-xs text-[#64748B]">
                      <p className="font-semibold text-[#14213D]">{inst.tehsil}</p>
                      <p>{inst.area}</p>
                    </td>
                    <td className="px-4 py-4 text-xs font-medium text-[#14213D]">
                      {inst.classesOffered.join(', ')}
                    </td>
                    <td className="px-4 py-4">
                      {inst.isDemoEntry ? (
                        <Badge variant="yellow">Demo Entry</Badge>
                      ) : (
                        <Badge variant="success">Verified Name</Badge>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditing(inst);
                            setModalOpen(true);
                          }}
                          aria-label={`Edit ${inst.name}`}
                          className="cursor-pointer rounded-lg border border-[#E5EAF2] p-2 text-[#64748B] hover:border-[#2F80ED] hover:text-[#2F80ED]"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(inst)}
                          aria-label={`Delete ${inst.name}`}
                          className="cursor-pointer rounded-lg border border-[#E5EAF2] p-2 text-[#64748B] hover:border-red-300 hover:bg-red-50 hover:text-red-600"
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

        {institutionRequests.length > 0 && (
          <Card>
            <h2 className="text-lg font-bold text-[#14213D]">
              Student Institution Requests ({institutionRequests.length})
            </h2>
            <div className="mt-4 space-y-2.5">
              {institutionRequests.map((req) => (
                <div
                  key={req.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-3.5 text-sm"
                >
                  <div>
                    <p className="font-bold text-[#14213D]">{req.institutionName}</p>
                    <p className="text-xs text-[#64748B]">
                      {req.type} · {req.area} · Requested by {req.requestedBy}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        req.status === 'Approved'
                          ? 'success'
                          : req.status === 'Declined'
                            ? 'danger'
                            : 'yellow'
                      }
                    >
                      {req.status}
                    </Badge>
                    {req.status === 'Pending Review' && (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => resolveRequest(req.id, 'Approved')}
                        >
                          Approve &amp; Add
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => resolveRequest(req.id, 'Declined')}
                        >
                          Decline
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Institution' : 'Add School or College'}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Institution Name"
              error={errors.name?.message}
              {...register('name')}
            />
            <Input
              label="Short Code"
              error={errors.shortCode?.message}
              {...register('shortCode')}
            />
            <Select
              label="Institution Type"
              options={[
                { label: 'Government School', value: 'Government School' },
                { label: 'Private School', value: 'Private School' },
                { label: 'Government College', value: 'Government College' },
                { label: 'Private College', value: 'Private College' },
                { label: 'Higher Secondary School', value: 'Higher Secondary School' },
                { label: 'Technical / Commerce', value: 'Technical / Commerce' },
              ]}
              {...register('type')}
            />
            <Select
              label="Category"
              options={[
                { label: 'Boys', value: 'Boys' },
                { label: 'Girls', value: 'Girls' },
                { label: 'Co-Education', value: 'Co-Education' },
                { label: 'Separate Campuses', value: 'Separate Campuses' },
              ]}
              {...register('category')}
            />
            <Select
              label="Tehsil"
              options={[
                { label: 'D.I. Khan City', value: 'D.I. Khan City' },
                { label: 'Paharpur', value: 'Paharpur' },
                { label: 'Paroa', value: 'Paroa' },
                { label: 'Kulachi', value: 'Kulachi' },
                { label: 'Daraban', value: 'Daraban' },
              ]}
              {...register('tehsil')}
            />
            <Input
              label="Area / Street Address"
              error={errors.area?.message}
              {...register('area')}
            />
            <Input
              label="Contact Information"
              error={errors.contactInfo?.message}
              {...register('contactInfo')}
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-[#14213D]">Classes Offered</p>
            <div className="flex flex-wrap gap-3">
              {ALL_CLASSES.map((cls) => (
                <label
                  key={cls}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#E5EAF2] px-3 py-1.5 text-sm"
                >
                  <input
                    type="checkbox"
                    checked={selectedClasses.includes(cls)}
                    onChange={() => toggleClass(cls)}
                  />
                  <span>{cls}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" {...register('verifiedEntry')} />
              <span>Verified Institution Name</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" {...register('isDemoEntry')} />
              <span>Mark as Editable Demo Entry</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 border-t border-[#E5EAF2] pt-4">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editing ? 'Save Changes' : 'Add Institution'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteInstitution(deleteTarget.id);
        }}
        title="Remove institution?"
        description={`Delete "${deleteTarget?.name ?? ''}" from the directory?`}
        confirmLabel="Remove"
      />
    </AdminLayout>
  );
}
