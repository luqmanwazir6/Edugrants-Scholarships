import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Trash2 } from 'lucide-react';
import { useForm, type Resolver } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import {
  scholarshipFormSchema,
  type ScholarshipFormValues,
} from '@/schemas/scholarship.schema';
import type {
  ClassLevel,
  DocumentCategory,
  Scholarship,
  ScholarshipDocumentRequirement,
} from '@/types/scholarship';

interface ScholarshipFormModalProps {
  open: boolean;
  onClose: () => void;
  editingScholarship: Scholarship | null;
  onSave: (scholarship: Scholarship, isEdit: boolean) => void;
}

const ALL_CLASSES: ClassLevel[] = ['Class 9', 'Class 10', 'Class 11', 'Class 12'];
const DOC_CATEGORIES: DocumentCategory[] = [
  'Student Photograph',
  'B-Form',
  'Guardian Document',
  'Previous Marksheet',
  'School Certificate',
  'Income Certificate',
  'Other Document',
];

export function ScholarshipFormModal({
  open,
  onClose,
  editingScholarship,
  onSave,
}: ScholarshipFormModalProps) {
  const [docList, setDocList] = useState<ScholarshipDocumentRequirement[]>([]);
  const [newDocCat, setNewDocCat] = useState<DocumentCategory>('Previous Marksheet');
  const [newDocLabel, setNewDocLabel] = useState('');
  const [newDocReq, setNewDocReq] = useState<'Required' | 'Optional'>('Required');

  const {
    register,
    watch,
    setValue,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ScholarshipFormValues>({
    resolver: zodResolver(scholarshipFormSchema) as Resolver<ScholarshipFormValues>,
    defaultValues: {
      title: '',
      scholarshipType: 'Merit-based',
      status: 'Open',
      institutionScope: 'All D.I. Khan Schools & Colleges',
      classLevels: ['Class 11', 'Class 12'],
      awardAmount: 'PKR 3,500/month (Demo)',
      minPercentage: 75,
      deadline: '2027-02-15',
      academicRequirementNote: 'Minimum 75% marks in previous exam',
      financialCriteriaNote: 'Optional financial criteria',
      collectSupportInfo: true,
      paymentRequired: false,
      applicationFeePkr: 0,
      description: '',
    },
  });

  useEffect(() => {
    if (!open) return;
    if (editingScholarship) {
      reset({
        title: editingScholarship.title,
        scholarshipType: editingScholarship.scholarshipType,
        status: editingScholarship.status,
        institutionScope: editingScholarship.institutionScope,
        classLevels: editingScholarship.classLevels,
        awardAmount: editingScholarship.awardAmount,
        minPercentage: editingScholarship.minPercentage,
        deadline: editingScholarship.deadline,
        academicRequirementNote: editingScholarship.academicRequirementNote,
        financialCriteriaNote: editingScholarship.financialCriteriaNote,
        collectSupportInfo: editingScholarship.collectSupportInfo,
        paymentRequired: editingScholarship.paymentRequired,
        applicationFeePkr: editingScholarship.applicationFeePkr,
        description: editingScholarship.description,
      });
      setDocList(editingScholarship.requiredDocuments);
    } else {
      reset({
        title: '',
        scholarshipType: 'Merit-based',
        status: 'Open',
        institutionScope: 'All D.I. Khan Schools & Colleges',
        classLevels: ['Class 9', 'Class 10'],
        awardAmount: 'PKR 20,000 Annual Grant (Demo)',
        minPercentage: 75,
        deadline: '2027-02-20',
        academicRequirementNote: '75%+ marks in previous annual exam',
        financialCriteriaNote: 'Configurable per scholarship',
        collectSupportInfo: false,
        paymentRequired: false,
        applicationFeePkr: 0,
        description: '',
      });
      setDocList([
        {
          id: 'req-1',
          category: 'Previous Marksheet',
          label: 'Previous Class Marksheet',
          requirement: 'Required',
        },
        {
          id: 'req-2',
          category: 'School Certificate',
          label: 'School / College Certificate',
          requirement: 'Required',
        },
      ]);
    }
  }, [open, editingScholarship, reset]);

  const selectedClasses = watch('classLevels');
  const paymentRequired = watch('paymentRequired');

  const toggleClass = (cls: ClassLevel) => {
    const next = selectedClasses.includes(cls)
      ? selectedClasses.filter((c) => c !== cls)
      : [...selectedClasses, cls];
    setValue('classLevels', next, { shouldValidate: true });
  };

  const handleAddDocReq = () => {
    if (!newDocLabel.trim()) return;
    setDocList((prev) => [
      ...prev,
      {
        id: `req-${Date.now()}`,
        category: newDocCat,
        label: newDocLabel.trim(),
        requirement: newDocReq,
      },
    ]);
    setNewDocLabel('');
  };

  const onSubmit = (values: ScholarshipFormValues) => {
    const slug = values.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const payload: Scholarship = editingScholarship
      ? {
          ...editingScholarship,
          ...values,
          applicationFeePkr: values.paymentRequired ? values.applicationFeePkr : 0,
          requiredDocuments: docList,
        }
      : {
          id: `sch-${Date.now()}`,
          slug: `${slug}-${Date.now().toString().slice(-4)}`,
          ...values,
          applicationFeePkr: values.paymentRequired ? values.applicationFeePkr : 0,
          supportFieldKeys: values.collectSupportInfo
            ? ['familyIncomeRange', 'guardianOccupation', 'dependentsCount', 'financialSupportNeed']
            : [],
          requiredDocuments: docList,
          isDemoData: true,
          createdAt: new Date().toISOString().slice(0, 10),
        };

    onSave(payload, Boolean(editingScholarship));
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editingScholarship ? 'Edit Scholarship' : 'Create Scholarship'}
      description="Configure eligible classes, marks criteria, required/optional documents, and payment fee."
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Scholarship Name"
            error={errors.title?.message}
            {...register('title')}
          />
          <Select
            label="Scholarship Type"
            error={errors.scholarshipType?.message}
            options={[
              { label: 'Merit-based', value: 'Merit-based' },
              { label: 'Need-based', value: 'Need-based' },
              { label: 'Merit and need-based', value: 'Merit and need-based' },
              { label: 'Educational fee support', value: 'Educational fee support' },
              { label: 'Books and educational materials', value: 'Books and educational materials' },
              { label: 'Student support', value: 'Student support' },
            ]}
            {...register('scholarshipType')}
          />
          <Select
            label="Scholarship Status"
            options={[
              { label: 'Open', value: 'Open' },
              { label: 'Closing Soon', value: 'Closing Soon' },
              { label: 'Draft', value: 'Draft' },
              { label: 'Closed', value: 'Closed' },
            ]}
            {...register('status')}
          />
          <Input
            label="Institution Eligibility Scope"
            error={errors.institutionScope?.message}
            {...register('institutionScope')}
          />
          <Input
            label="Scholarship Support / Benefit"
            error={errors.awardAmount?.message}
            {...register('awardAmount')}
          />
          <Input
            label="Minimum Marks (%)"
            type="number"
            error={errors.minPercentage?.message}
            {...register('minPercentage')}
          />
          <Input
            label="Application Deadline"
            type="date"
            error={errors.deadline?.message}
            {...register('deadline')}
          />
          <Input
            label="Academic Requirement Summary"
            error={errors.academicRequirementNote?.message}
            {...register('academicRequirementNote')}
          />
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-[#14213D]">
            Eligible Classes (9–12)
          </p>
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
          {errors.classLevels && (
            <p className="mt-1 text-xs text-red-600">{errors.classLevels.message}</p>
          )}
        </div>

        <div className="grid gap-4 rounded-2xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-4 sm:grid-cols-2">
          <label className="flex items-center gap-2.5 text-sm font-medium text-[#14213D]">
            <input type="checkbox" {...register('collectSupportInfo')} />
            <span>Require Financial Support Info (Step 4)</span>
          </label>
          <label className="flex items-center gap-2.5 text-sm font-medium text-[#14213D]">
            <input type="checkbox" {...register('paymentRequired')} />
            <span>Require Application Fee (Step 7)</span>
          </label>
          {paymentRequired && (
            <Input
              label="Application Fee (PKR)"
              type="number"
              error={errors.applicationFeePkr?.message}
              {...register('applicationFeePkr')}
            />
          )}
          <Input
            label="Financial Criteria Summary"
            error={errors.financialCriteriaNote?.message}
            {...register('financialCriteriaNote')}
          />
        </div>

        <div className="space-y-3 rounded-2xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-4">
          <p className="text-sm font-bold text-[#14213D]">
            Required &amp; Optional Documents ({docList.length})
          </p>
          <div className="grid gap-2 sm:grid-cols-[1fr_1fr_120px_auto] sm:items-end">
            <Select
              label="Category"
              value={newDocCat}
              onChange={(e) => setNewDocCat(e.target.value as DocumentCategory)}
              options={DOC_CATEGORIES.map((c) => ({ label: c, value: c }))}
            />
            <Input
              label="Document Label"
              value={newDocLabel}
              onChange={(e) => setNewDocLabel(e.target.value)}
              placeholder="e.g., B-Form Copy"
            />
            <Select
              label="Rule"
              value={newDocReq}
              onChange={(e) =>
                setNewDocReq(e.target.value as 'Required' | 'Optional')
              }
              options={[
                { label: 'Required', value: 'Required' },
                { label: 'Optional', value: 'Optional' },
              ]}
            />
            <Button
              type="button"
              size="sm"
              onClick={handleAddDocReq}
              leftIcon={<Plus className="h-4 w-4" />}
            >
              Add
            </Button>
          </div>
          <div className="space-y-1.5">
            {docList.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between rounded-xl border border-[#E5EAF2] bg-white px-3 py-2 text-xs"
              >
                <span>
                  <strong className="text-[#2F80ED]">[{doc.requirement}]</strong>{' '}
                  {doc.label} ({doc.category})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setDocList((prev) => prev.filter((d) => d.id !== doc.id))
                  }
                  className="cursor-pointer text-[#64748B] hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#14213D]">
            Description
          </label>
          <textarea
            rows={2}
            className="w-full rounded-xl border border-[#E5EAF2] px-3.5 py-2 text-sm"
            {...register('description')}
          />
          {errors.description && (
            <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>
          )}
        </div>

        <div className="flex justify-end gap-3 border-t border-[#E5EAF2] pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {editingScholarship ? 'Save Changes' : 'Publish Scholarship'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
