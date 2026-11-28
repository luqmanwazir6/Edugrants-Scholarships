import { useState } from 'react';
import { CheckCircle2, FileCheck2, XCircle } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { useAppStore } from '@/store/useAppStore';

export function AdminDocumentsPage() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [reasonInput, setReasonInput] = useState('');

  const studentProfile = useAppStore((s) => s.studentProfile);
  const reviewStudentDoc = useAppStore((s) => s.reviewStudentDocument);

  const docs = studentProfile.documents.filter((d) =>
    statusFilter === 'all' ? true : d.status === statusFilter,
  );

  return (
    <AdminLayout
      title="Document Verification Queue"
      subtitle="Verify student-uploaded marksheets, B-Forms, Bonafide letters, and Income Certificates."
    >
      <div className="space-y-6">
        <Card className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex-1 max-w-md">
            <Input
              label="Rejection Reason (used when clicking Reject)"
              placeholder="e.g., Principal signature missing on Bonafide Certificate"
              value={reasonInput}
              onChange={(e) => setReasonInput(e.target.value)}
            />
          </div>
          <div className="w-52">
            <Select
              label="Filter by Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { label: 'All Documents', value: 'all' },
                { label: 'Uploaded', value: 'Uploaded' },
                { label: 'Pending', value: 'Pending' },
                { label: 'Verified', value: 'Verified' },
                { label: 'Rejected', value: 'Rejected' },
              ]}
            />
          </div>
        </Card>

        <div className="space-y-3">
          {docs.map((doc) => (
            <Card
              key={doc.id}
              className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F9FF] text-[#2F80ED]">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-bold text-[#14213D]">{doc.name}</p>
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
                  <p className="text-xs text-[#64748B]">
                    Student: {studentProfile.fullName} ({studentProfile.currentClass}) ·{' '}
                    {doc.category} · {doc.fileSize}
                  </p>
                  {doc.rejectionReason && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      Rejection reason: {doc.rejectionReason}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => reviewStudentDoc(doc.id, 'Verified')}
                  leftIcon={<CheckCircle2 className="h-4 w-4 text-[#16A34A]" />}
                >
                  Verify
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    reviewStudentDoc(
                      doc.id,
                      'Rejected',
                      reasonInput.trim() ||
                        'Document unreadable or unverified — please re-upload.',
                    )
                  }
                  leftIcon={<XCircle className="h-4 w-4 text-red-600" />}
                >
                  Reject
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
