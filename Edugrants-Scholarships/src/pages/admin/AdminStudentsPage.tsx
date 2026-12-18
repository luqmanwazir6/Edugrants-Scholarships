import { useMemo, useState } from 'react';
import { Eye, Search } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { StatusBadge } from '@/features/applications/StatusBadge';
import { useAppStore } from '@/store/useAppStore';
import type { SubmittedApplication } from '@/types/application';

export function AdminStudentsPage() {
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [selectedApp, setSelectedApp] = useState<SubmittedApplication | null>(null);

  const applications = useAppStore((s) => s.submittedApplications);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return applications.filter((app) => {
      if (classFilter !== 'all' && app.education.currentClass !== classFilter)
        return false;
      if (!q) return true;
      return (
        app.personal.fullName.toLowerCase().includes(q) ||
        app.personal.phone.toLowerCase().includes(q) ||
        app.education.matricInstitutionName.toLowerCase().includes(q)
      );
    });
  }, [applications, search, classFilter]);

  return (
    <AdminLayout
      title="Students Directory"
      subtitle="View student records, educational history, marks, documents, and applications."
    >
      <div className="space-y-6">
        <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student name, phone, or school..."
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
        </Card>

        {filtered.length === 0 ? (
          <EmptyState
            title="No student records found"
            description="Reset search or class filters to view all student records."
            action={
              <Button
                onClick={() => {
                  setSearch('');
                  setClassFilter('all');
                }}
              >
                Reset Filters
              </Button>
            }
          />
        ) : (
          <>
            <div className="space-y-3 md:hidden">
              {filtered.map((app) => (
                <Card key={app.id} padding="sm" className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-[#0B1F56]">
                        {app.personal.fullName}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {app.personal.phone} · {app.education.currentClass}
                      </p>
                    </div>
                    <StatusBadge status={app.status} />
                  </div>
                  <p className="text-xs text-[#334155]">
                    {app.education.matricInstitutionName} ·{' '}
                    <strong className="text-[#1D4ED8]">
                      {app.academic.percentage}%
                    </strong>
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full"
                    onClick={() => setSelectedApp(app)}
                    leftIcon={<Eye className="h-3.5 w-3.5" />}
                  >
                    View Student Details
                  </Button>
                </Card>
              ))}
            </div>

            <Card padding="none" className="hidden overflow-hidden md:block">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-sm">
                  <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold uppercase text-[#64748B]">
                    <tr>
                      <th className="px-6 py-3.5">Student &amp; Guardian</th>
                      <th className="px-4 py-3.5">Class</th>
                      <th className="px-4 py-3.5">School / College</th>
                      <th className="px-4 py-3.5">Marks (%)</th>
                      <th className="px-4 py-3.5">Docs</th>
                      <th className="px-4 py-3.5">Application</th>
                      <th className="px-6 py-3.5 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {filtered.map((app) => (
                      <tr key={app.id} className="hover:bg-[#F8FAFC]">
                        <td className="px-6 py-4">
                          <p className="font-bold text-[#0B1F56]">
                            {app.personal.fullName}
                          </p>
                          <p className="text-xs text-[#64748B]">
                            {app.personal.phone} · Guardian: {app.personal.guardianName}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <Badge variant="sky">{app.education.currentClass}</Badge>
                        </td>
                        <td className="px-4 py-4 text-xs text-[#334155]">
                          {app.education.matricInstitutionName}
                        </td>
                        <td className="px-4 py-4 font-bold text-[#1D4ED8]">
                          {app.academic.percentage}%
                        </td>
                        <td className="px-4 py-4 text-xs font-semibold text-[#0B1F56]">
                          {app.documents.length} uploaded
                        </td>
                        <td className="px-4 py-4">
                          <StatusBadge status={app.status} />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setSelectedApp(app)}
                            leftIcon={<Eye className="h-3.5 w-3.5" />}
                          >
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </>
        )}
      </div>

      <Modal
        open={selectedApp !== null}
        onClose={() => setSelectedApp(null)}
        title={selectedApp?.personal.fullName}
        description={`${selectedApp?.education.currentClass ?? ''} · ${selectedApp?.education.matricInstitutionName ?? ''}`}
        size="md"
      >
        {selectedApp && (
          <div className="space-y-4 text-sm">
            <div className="grid gap-3 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 text-xs sm:grid-cols-2">
              <div>
                <p className="text-[#64748B]">Phone &amp; Area</p>
                <p className="font-bold text-[#0B1F56]">
                  {selectedApp.personal.phone} · {selectedApp.personal.area}
                </p>
              </div>
              <div>
                <p className="text-[#64748B]">Guardian</p>
                <p className="font-bold text-[#0B1F56]">
                  {selectedApp.personal.guardianName} (
                  {selectedApp.personal.guardianPhone})
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-[#64748B]">School / College Name</p>
                <p className="font-bold text-[#0B1F56]">
                  {selectedApp.education.matricInstitutionName}
                </p>
              </div>
              <div>
                <p className="text-[#64748B]">Academic Result</p>
                <p className="font-bold text-[#1D4ED8]">
                  {selectedApp.academic.obtainedMarks}/{selectedApp.academic.totalMarks} (
                  {selectedApp.academic.percentage}%)
                </p>
              </div>
              <div>
                <p className="text-[#64748B]">Application Status</p>
                <p className="font-bold text-[#0B1F56]">
                  {selectedApp.referenceNumber} ({selectedApp.status})
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase text-[#64748B]">
                Submitted Documents ({selectedApp.documents.length})
              </p>
              <div className="mt-2 space-y-1.5">
                {selectedApp.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-[#0B1F56]">
                      {doc.label} ({doc.fileName})
                    </span>
                    <Badge
                      variant={
                        doc.status === 'Verified'
                          ? 'success'
                          : doc.status === 'Rejected'
                            ? 'danger'
                            : 'yellow'
                      }
                    >
                      {doc.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
