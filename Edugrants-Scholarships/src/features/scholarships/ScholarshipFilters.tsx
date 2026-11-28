import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import type { ScholarshipQueryParams } from '@/types/scholarship';

interface ScholarshipFiltersProps {
  filters: ScholarshipQueryParams;
  institutions: string[];
  onChange: (patch: Partial<ScholarshipQueryParams>) => void;
  onReset: () => void;
  activeCount: number;
}

const classOptions = [
  { label: 'All Classes (9–12)', value: 'all' },
  { label: 'Class 9', value: 'Class 9' },
  { label: 'Class 10', value: 'Class 10' },
  { label: 'Class 11', value: 'Class 11' },
  { label: 'Class 12', value: 'Class 12' },
];

const typeOptions = [
  { label: 'All Scholarship Types', value: 'all' },
  { label: 'Merit-based', value: 'Merit-based' },
  { label: 'Need-based', value: 'Need-based' },
  { label: 'Merit and need-based', value: 'Merit and need-based' },
  { label: 'Educational fee support', value: 'Educational fee support' },
  { label: 'Books and educational materials', value: 'Books and educational materials' },
  { label: 'Student support', value: 'Student support' },
];

const institutionCategoryOptions = [
  { label: 'All Schools & Colleges', value: 'all' },
  { label: 'All D.I. Khan Institutions', value: 'All D.I. Khan Institutions' },
  { label: 'Government Schools & Colleges', value: 'Government Schools & Colleges' },
  { label: 'Girls Institutions', value: 'Girls Institutions' },
  { label: 'Private & Semi-Govt Institutions', value: 'Private & Semi-Govt Institutions' },
];

const eligibilityOptions = [
  { label: 'All Eligibility Groups', value: 'all' },
  { label: 'Merit-Based (High Marks)', value: 'Merit-Based (High Marks)' },
  { label: 'Need-Based / Low Income', value: 'Need-Based / Low Income' },
  { label: 'Girls Education Support', value: 'Girls Education Support' },
  { label: 'Orphan / Special Support', value: 'Orphan / Special Support' },
  { label: 'Science & Tech Track', value: 'Science & Tech Track' },
  { label: 'BISE D.I. Khan Regular', value: 'BISE D.I. Khan Regular' },
];

const statusOptions = [
  { label: 'All Statuses', value: 'all' },
  { label: 'Open', value: 'Open' },
  { label: 'Closing Soon', value: 'Closing Soon' },
  { label: 'Closed', value: 'Closed' },
];

const deadlineOptions = [
  { label: 'Any Deadline', value: 'all' },
  { label: 'Next 30 Days', value: '30days' },
  { label: 'Next 60 Days', value: '60days' },
  { label: 'Next 90 Days', value: '90days' },
];

export function ScholarshipFilters({
  filters,
  institutions,
  onChange,
  onReset,
  activeCount,
}: ScholarshipFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-[#14213D]">Filter Grants</h2>
          <p className="text-xs text-[#64748B]">
            {activeCount > 0 ? `${activeCount} active filters` : 'D.I. Khan Class 9–12'}
          </p>
        </div>
        {activeCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
          >
            Clear
          </Button>
        )}
      </div>

      <Select
        label="Class Level"
        value={filters.classLevel ?? 'all'}
        onChange={(e) => onChange({ classLevel: e.target.value, page: 1 })}
        options={classOptions}
      />

      <Select
        label="Scholarship Type"
        value={filters.scholarshipType ?? 'all'}
        onChange={(e) => onChange({ scholarshipType: e.target.value, page: 1 })}
        options={typeOptions}
      />

      <Select
        label="School / College"
        value={filters.institution ?? 'all'}
        onChange={(e) => onChange({ institution: e.target.value, page: 1 })}
        options={[
          { label: 'Any D.I. Khan Institution', value: 'all' },
          ...institutions.map((name) => ({ label: name, value: name })),
        ]}
      />

      <Select
        label="Institution Category"
        value={filters.institutionCategory ?? 'all'}
        onChange={(e) => onChange({ institutionCategory: e.target.value, page: 1 })}
        options={institutionCategoryOptions}
      />

      <Select
        label="Academic / Student Eligibility"
        value={filters.eligibility ?? 'all'}
        onChange={(e) => onChange({ eligibility: e.target.value, page: 1 })}
        options={eligibilityOptions}
      />

      <Select
        label="Scholarship Status"
        value={filters.status ?? 'all'}
        onChange={(e) => onChange({ status: e.target.value, page: 1 })}
        options={statusOptions}
      />

      <Select
        label="Deadline Window"
        value={filters.deadlineWindow ?? 'all'}
        onChange={(e) =>
          onChange({
            deadlineWindow: e.target.value as ScholarshipQueryParams['deadlineWindow'],
            page: 1,
          })
        }
        options={deadlineOptions}
      />
    </div>
  );
}
