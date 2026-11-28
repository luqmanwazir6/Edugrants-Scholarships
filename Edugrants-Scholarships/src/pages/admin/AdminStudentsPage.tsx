import { useMemo, useState } from 'react';
import { Eye, Search } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Modal } from '@/components/ui/Modal';
import { Pagination } from '@/components/ui/Pagination';
import { Select } from '@/components/ui/Select';
import { ADMIN_STUDENTS } from '@/data/admin';
import type { AdminStudentRecord } from '@/types/admin';

export function AdminStudentsPage() {
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [selectedStudent, setSelectedStudent] =
    useState<AdminStudentRecord | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ADMIN_STUDENTS.filter((stu) => {
      if (classFilter !== 'all' && stu.classLevel !== classFilter) return false;
      if (statusFilter !== 'all' && stu.verificationStatus !== statusFilter)
        return false;
      if (!q) return true;
      return (
        stu.fullName.toLowerCase().includes(q) ||
        stu.schoolOrCollege.toLowerCase().includes(q) ||
        stu.email.toLowerCase().includes(q)
      );
    });
  }, [search, classFilter, statusFilter]);

  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <AdminLayout
      title="Students Registry (Classes 9–12)"
      subtitle="Review demo student marks, D.I. Khan institutions, and verification readiness."
    >
      <div className="space-y-6">
        <Card className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search student name or D.I. Khan school/college..."
              aria-label="Search students"
              className="h-11 w-full rounded-xl border border-[#E5EAF2] bg-white pl-10 pr-4 text-sm text-[#14213D] focus:border-[#2F80ED] focus:outline-none focus:ring-4 focus:ring-[#2F80ED]/15"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="w-40">
              <Select
                aria-label="Filter by class"
                value={classFilter}
                onChange={(e) => {
                  setClassFilter(e.target.value);
                  setPage(1);
                }}
                options={[
                  { label: 'All Classes', value: 'all' },
                  { label: 'Class 9', value: 'Class 9' },
                  { label: 'Class 10', value: 'Class 10' },
                  { label: 'Class 11', value: 'Class 11' },
                  { label: 'Class 12', value: 'Class 12' },
                ]}
              />
            </div>
            <div className="w-48">
              <Select
                aria-label="Filter by verification status"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                options={[
                  { label: 'All Statuses', value: 'all' },
                  { label: 'Verified', value: 'Verified' },
                  { label: 'Pending Review', value: 'Pending Review' },
                  { label: 'Documents Missing', value: 'Documents Missing' },
                ]}
              />
            </div>
          </div>
        </Card>

        {paged.length === 0 ? (
          <EmptyState
            title="No matching demo students"
            description="Clear filters to inspect all registered students."
            action={
              <Button
                onClick={() => {
                  setSearch('');
                  setClassFilter('all');
                  setStatusFilter('all');
                }}
              >
                Reset Filters
              </Button>
            }
          />
        ) : (
          <Card padding="none" className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-sm">
                <thead className="border-b border-[#E5EAF2] bg-[#F5F9FF] text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  <tr>
                    <th className="px-6 py-3.5">Student &amp; Guardian</th>
                    <th className="px-4 py-3.5">Class</th>
                    <th className="px-4 py-3.5">School / College</th>
                    <th className="px-4 py-3.5">Marks (%)</th>
                    <th className="px-4 py-3.5">Docs</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">Inspect</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF2]">
                  {paged.map((stu) => (
                    <tr key={stu.id} className="hover:bg-[#F5F9FF]/50">
                      <td className="px-6 py-4">
                        <p className="font-bold text-[#14213D]">{stu.fullName}</p>
                        <p className="text-xs text-[#64748B]">
                          S/D of {stu.guardianName}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <Badge variant="sky">{stu.classLevel}</Badge>
                      </td>
                      <td className="px-4 py-4 text-xs font-medium text-[#14213D]">
                        {stu.schoolOrCollege}
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-bold text-[#2F80ED]">{stu.percentage}%</p>
                        <p className="text-[11px] text-[#64748B]">
                          {stu.obtainedMarks}/{stu.totalMarks}
                        </p>
                      </td>
                      <td className="px-4 py-4 text-xs font-semibold text-[#14213D]">
                        {stu.documentsSubmitted}/{stu.documentsRequired}
                      </td>
                      <td className="px-4 py-4">
                        <Badge
                          variant={
                            stu.verificationStatus === 'Verified'
                              ? 'success'
                              : stu.verificationStatus === 'Pending Review'
                                ? 'yellow'
                                : 'danger'
                          }
                        >
                          {stu.verificationStatus}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedStudent(stu)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E5EAF2] px-3 py-1.5 text-xs font-semibold text-[#14213D] transition hover:border-[#2F80ED] hover:text-[#2F80ED]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Inspect</span>
                        </button>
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

      <Modal
        open={selectedStudent !== null}
        onClose={() => setSelectedStudent(null)}
        title={selectedStudent?.fullName}
        description={`${selectedStudent?.classLevel ?? ''} · ${selectedStudent?.schoolOrCollege ?? ''}`}
        size="sm"
      >
        {selectedStudent && (
          <div className="space-y-3 text-sm">
            <div className="flex justify-between border-b border-[#E5EAF2] pb-2">
              <span className="text-[#64748B]">Guardian</span>
              <span className="font-semibold text-[#14213D]">
                {selectedStudent.guardianName}
              </span>
            </div>
            <div className="flex justify-between border-b border-[#E5EAF2] pb-2">
              <span className="text-[#64748B]">Phone</span>
              <span className="font-semibold text-[#14213D]">
                {selectedStudent.phone}
              </span>
            </div>
            <div className="flex justify-between border-b border-[#E5EAF2] pb-2">
              <span className="text-[#64748B]">Marks &amp; %</span>
              <span className="font-bold text-[#2F80ED]">
                {selectedStudent.obtainedMarks}/{selectedStudent.totalMarks} (
                {selectedStudent.percentage}%)
              </span>
            </div>
            <div className="flex justify-between border-b border-[#E5EAF2] pb-2">
              <span className="text-[#64748B]">Monthly Income</span>
              <span className="font-semibold text-[#14213D]">
                PKR {selectedStudent.monthlyIncomePkr.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Documents</span>
              <span className="font-semibold text-[#14213D]">
                {selectedStudent.documentsSubmitted} / {selectedStudent.documentsRequired}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
