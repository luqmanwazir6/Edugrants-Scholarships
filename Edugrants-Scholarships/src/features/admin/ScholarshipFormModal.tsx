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
import { useAppStore } from '@/store/useAppStore';
import type {
  ClassLevel,
  DocumentCategory,
  Scholarship,
  ScholarshipDocumentRequirement,
} from '@/types/scholarship';
import { makeCampusIllustration } from '@/utils/illustrations';

interface ScholarshipFormModalProps {
  open: boolean;
  onClose: () => void;
  editingScholarship: Scholarship | null;
  onSave: (scholarship: Scholarship, isEdit: boolean) => void;
}

const ALL_CLASSES: ClassLevel[] = ['Class 9', 'Class 10', 'Class 11', 'Class 12'];
const DOC_CATEGORIES: DocumentCategory[] = [
  'Previous Exam Marksheet',
  'Student B-Form / ID',
  'Bonafide Certificate',
  'Parent / Guardian ID',
  'Income Certificate',
  'Financial Assistance Document',
  'Fee Certificate',
  'Student Photograph',
  'Orphan / Special Certificate',
];

export function ScholarshipFormModal({
  open,
  onClose,
  editingScholarship,
  onSave,
}: ScholarshipFormModalProps) {
  const institutions = useAppStore((s) => s.institutions);
  const [docList, setDocList] = useState<ScholarshipDocumentRequirement[]>([]);
  const [newDocCat, setNewDocCat] =
    useState<DocumentCategory>('Previous Exam Marksheet');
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
      institutionCategory: 'All D.I. Khan Institutions',
      tehsil: 'All D.I. Khan Tehsils',
      classLevels: ['Class 11', 'Class 12'],
      awardAmount: 'PKR 3,500/month (Demo)',
      benefitCategory: 'Cash Stipend',
      minPercentage: 75,
      maxMonthlyIncomePkr: '',
      academicRequirementNote: 'Minimum 75% marks in previous board/school exam',
      financialCriteriaNote: 'No income cap (Merit-based)',
      deadline: '2027-02-15',
      streamsText: 'Pre-Medical, Pre-Engineering, ICS',
      whoGetsItText: 'Regular Class 11–12 students in D.I. Khan with 75%+ marks',
      whoDoesNotGetItText: 'Students below 75% marks or non-regular candidates',
      description: '',
      officialUrl: 'https://www.bisedik.edu.pk/',
      featured: true,
      verified: true,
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
        institutionCategory: editingScholarship.institutionCategory,
        tehsil: editingScholarship.tehsil,
        classLevels: editingScholarship.classLevels,
        awardAmount: editingScholarship.awardAmount,
        benefitCategory: editingScholarship.benefitCategory,
        minPercentage: editingScholarship.minPercentage,
        maxMonthlyIncomePkr: editingScholarship.maxMonthlyIncomePkr
          ? String(editingScholarship.maxMonthlyIncomePkr)
          : '',
        academicRequirementNote: editingScholarship.academicRequirementNote,
        financialCriteriaNote: editingScholarship.financialCriteriaNote,
        deadline: editingScholarship.deadline,
        streamsText: editingScholarship.streams.join(', '),
        whoGetsItText: editingScholarship.whoGetsIt.join('\n'),
        whoDoesNotGetItText: editingScholarship.whoDoesNotGetIt.join('\n'),
        description: editingScholarship.description,
        officialUrl: editingScholarship.officialUrl,
        featured: editingScholarship.featured,
        verified: editingScholarship.verified,
      });
      setDocList(editingScholarship.requiredDocuments);
    } else {
      reset({
        title: '',
        scholarshipType: 'Merit-based',
        status: 'Open',
        institutionScope: 'All D.I. Khan Schools & Colleges',
        institutionCategory: 'All D.I. Khan Institutions',
        tehsil: 'All D.I. Khan Tehsils',
        classLevels: ['Class 9', 'Class 10'],
        awardAmount: 'PKR 20,000 Annual Grant (Demo)',
        benefitCategory: 'Mixed Support',
        minPercentage: 75,
        maxMonthlyIncomePkr: '',
        academicRequirementNote: '75%+ marks in previous annual exam',
        financialCriteriaNote: 'Configurable per scholarship',
        deadline: '2027-02-20',
        streamsText: 'Matric Science, Pre-Medical, Pre-Engineering, ICS',
        whoGetsItText: 'Regular students of selected classes in D.I. Khan\nMeets minimum percentage',
        whoDoesNotGetItText: 'Students below minimum percentage\nUnverified documents',
        description: '',
        officialUrl: 'https://www.bisedik.edu.pk/',
        featured: false,
        verified: true,
      });
      setDocList([
        {
          id: 'req-default-1',
          category: 'Previous Exam Marksheet',
          label: 'Previous Class DMC / Result Card',
          requirement: 'Required',
        },
        {
          id: 'req-default-2',
          category: 'Bonafide Certificate',
          label: 'School / College Bonafide Certificate',
          requirement: 'Required',
        },
      ]);
    }
  }, [open, editingScholarship, reset]);

  const selectedClasses = watch('classLevels');

  const toggleClass = (cls: ClassLevel) => {
    const exists = selectedClasses.includes(cls);
    const next = exists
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
    const streams = values.streamsText
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean);
    const whoGetsIt = values.whoGetsItText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const whoDoesNotGetIt = values.whoDoesNotGetItText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const incomeCap = values.maxMonthlyIncomePkr
      ? Number(values.maxMonthlyIncomePkr)
      : null;

    const slug = values.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const payload: Scholarship = editingScholarship
      ? {
          ...editingScholarship,
          title: values.title,
          scholarshipType: values.scholarshipType,
          status: values.status,
          institutionScope: values.institutionScope,
          institutionCategory: values.institutionCategory,
          tehsil: values.tehsil,
          classLevels: values.classLevels,
          awardAmount: values.awardAmount,
          benefitCategory: values.benefitCategory,
          minPercentage: values.minPercentage,
          maxMonthlyIncomePkr: incomeCap,
          academicRequirementNote: values.academicRequirementNote,
          financialCriteriaNote: values.financialCriteriaNote,
          deadline: values.deadline,
          streams,
          whoGetsIt,
          whoDoesNotGetIt,
          requiredDocuments: docList,
          description: values.description,
          officialUrl: values.officialUrl,
          featured: values.featured,
          verified: values.verified,
        }
      : {
          id: `sch-${Date.now()}`,
          slug: `${slug}-${Date.now().toString().slice(-4)}`,
          title: values.title,
          scholarshipType: values.scholarshipType,
          status: values.status,
          institutionScope: values.institutionScope,
          institutionCategory: values.institutionCategory,
          eligibleInstitutions: institutions.slice(0, 6).map((i) => i.name),
          tehsil: values.tehsil,
          classLevels: values.classLevels,
          awardAmount: values.awardAmount,
          benefitCategory: values.benefitCategory,
          minPercentage: values.minPercentage,
          maxMonthlyIncomePkr: incomeCap,
          academicRequirementNote: values.academicRequirementNote,
          financialCriteriaNote: values.financialCriteriaNote,
          deadline: values.deadline,
          streams,
          eligibilityTags: ['BISE D.I. Khan Regular'],
          tags: ['Demo Program', `${values.minPercentage}%+ Marks`, values.scholarshipType],
          description: values.description,
          benefits: [values.awardAmount, values.academicRequirementNote],
          whoGetsIt,
          whoDoesNotGetIt,
          requiredDocuments: docList,
          applicationProcess: [
            'Check your marks % and class eligibility in Step 2.',
            'Attach required documents and submit demo application.',
          ],
          officialUrl: values.officialUrl,
          imageUrl: makeCampusIllustration(`${values.title} · D.I. Khan`, '#14213D', '#2F80ED'),
          featured: values.featured,
          verified: values.verified,
          isDemoData: true,
          applicantsCount: 0,
          createdAt: new Date().toISOString().slice(0, 10),
        };

    onSave(payload, Boolean(editingScholarship));
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editingScholarship ? 'Edit Scholarship Configuration' : 'Create Class 9–12 Scholarship'}
      description="Configure eligible classes, minimum marks %, financial criteria, and Required vs Optional documents."
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Scholarship Name"
            placeholder="e.g., D.I. Khan Class 10 Science Merit Grant (Demo)"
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
            error={errors.status?.message}
            options={[
              { label: 'Open', value: 'Open' },
              { label: 'Closing Soon', value: 'Closing Soon' },
              { label: 'Draft', value: 'Draft' },
              { label: 'Closed', value: 'Closed' },
            ]}
            {...register('status')}
          />
          <Select
            label="Institution Category"
            error={errors.institutionCategory?.message}
            options={[
              { label: 'All D.I. Khan Institutions', value: 'All D.I. Khan Institutions' },
              { label: 'Government Schools & Colleges', value: 'Government Schools & Colleges' },
              { label: 'Private & Semi-Govt Institutions', value: 'Private & Semi-Govt Institutions' },
              { label: 'Girls Institutions', value: 'Girls Institutions' },
              { label: 'Selected Institutions', value: 'Selected Institutions' },
            ]}
            {...register('institutionCategory')}
          />
          <Input
            label="Eligible Institution Scope Label"
            error={errors.institutionScope?.message}
            {...register('institutionScope')}
          />
          <Input
            label="Tehsil / Area"
            error={errors.tehsil?.message}
            {...register('tehsil')}
          />
          <Input
            label="Award Amount / Support Benefit"
            error={errors.awardAmount?.message}
            {...register('awardAmount')}
          />
          <Select
            label="Benefit Type"
            error={errors.benefitCategory?.message}
            options={[
              { label: 'Cash Stipend', value: 'Cash Stipend' },
              { label: 'Fee Waiver', value: 'Fee Waiver' },
              { label: 'Books & Materials', value: 'Books & Materials' },
              { label: 'Mixed Support', value: 'Mixed Support' },
            ]}
            {...register('benefitCategory')}
          />
          <Input
            label="Minimum Marks Percentage (%)"
            type="number"
            error={errors.minPercentage?.message}
            {...register('minPercentage')}
          />
          <Input
            label="Max Monthly Income PKR (leave empty if none)"
            type="number"
            placeholder="e.g., 45000"
            error={errors.maxMonthlyIncomePkr?.message}
            {...register('maxMonthlyIncomePkr')}
          />
          <Input
            label="Application Deadline"
            type="date"
            error={errors.deadline?.message}
            {...register('deadline')}
          />
          <Input
            label="Eligible Streams (comma-separated)"
            error={errors.streamsText?.message}
            {...register('streamsText')}
          />
        </div>

        {/* Eligible Classes Checkboxes */}
        <div>
          <p className="mb-2 text-sm font-medium text-[#14213D]">
            Eligible Classes (Select 9, 10, 11, 12)
          </p>
          <div className="flex flex-wrap gap-3">
            {ALL_CLASSES.map((cls) => (
              <label
                key={cls}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#E5EAF2] px-3.5 py-2 text-sm font-medium text-[#14213D]"
              >
                <input
                  type="checkbox"
                  checked={selectedClasses.includes(cls)}
                  onChange={() => toggleClass(cls)}
                  className="h-4 w-4 rounded border-[#CBD5E1] text-[#2F80ED]"
                />
                <span>{cls}</span>
              </label>
            ))}
          </div>
          {errors.classLevels && (
            <p className="mt-1 text-xs text-red-600">{errors.classLevels.message}</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Academic Requirement Summary"
            error={errors.academicRequirementNote?.message}
            {...register('academicRequirementNote')}
          />
          <Input
            label="Financial Criteria Summary"
            error={errors.financialCriteriaNote?.message}
            {...register('financialCriteriaNote')}
          />
        </div>

        {/* Configurable Document Requirements */}
        <div className="rounded-2xl border border-[#E5EAF2] bg-[#F5F9FF]/70 p-4 space-y-3">
          <p className="text-sm font-bold text-[#14213D]">
            Configurable Required &amp; Optional Documents ({docList.length})
          </p>
          <div className="grid gap-2 sm:grid-cols-[1fr_1fr_130px_auto] sm:items-end">
            <Select
              label="Document Category"
              value={newDocCat}
              onChange={(e) => setNewDocCat(e.target.value as DocumentCategory)}
              options={DOC_CATEGORIES.map((c) => ({ label: c, value: c }))}
            />
            <Input
              label="Display Label"
              placeholder="e.g., Attested 10th DMC"
              value={newDocLabel}
              onChange={(e) => setNewDocLabel(e.target.value)}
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
                  <strong>{doc.label}</strong> ({doc.category})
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

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#14213D]">
              Who Gets It (one rule per line)
            </label>
            <textarea
              rows={3}
              className="w-full rounded-xl border border-[#E5EAF2] bg-white px-3.5 py-2 text-sm text-[#14213D]"
              {...register('whoGetsItText')}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#14213D]">
              Who Does NOT Get It (one rule per line)
            </label>
            <textarea
              rows={3}
              className="w-full rounded-xl border border-[#E5EAF2] bg-white px-3.5 py-2 text-sm text-[#14213D]"
              {...register('whoDoesNotGetItText')}
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#14213D]">
            Description
          </label>
          <textarea
            rows={2}
            className="w-full rounded-xl border border-[#E5EAF2] bg-white px-3.5 py-2 text-sm text-[#14213D]"
            {...register('description')}
          />
          {errors.description && (
            <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>
          )}
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm text-[#14213D]">
            <input type="checkbox" {...register('featured')} />
            <span>Feature on Homepage</span>
          </label>
          <label className="flex items-center gap-2 text-sm text-[#14213D]">
            <input type="checkbox" {...register('verified')} />
            <span>Verified Demo Program</span>
          </label>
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
