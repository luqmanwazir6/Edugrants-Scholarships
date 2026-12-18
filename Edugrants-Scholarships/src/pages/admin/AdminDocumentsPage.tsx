import { useState } from 'react';
import { CheckCircle2, Eye, FileCheck2, FileText, XCircle } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { useAppStore } from '@/store/useAppStore';

export function AdminDocumentsPage() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [reasonInput, setReasonInput] = useState('');
  const [previewDoc, setPreviewDoc] = useState<{
    name: string;
    url?: string;
    type?: string;
  } | null>(null);

  const applications = useAppStore((s) => s.submittedApplications);
  const verifyDoc = useAppStore((s) => s.verifyApplicationDocument);

  const flatDocs = applications.flatMap((app) =>
    app.documents.map((doc) => ({
      appId: app.id,
      refNum: app.referenceNumber,
      studentName: app.personal.fullName,
      classLevel: app.education.currentClass,
      doc,
    })),
  );

  const filtered = flatDocs.filter((item) =>
    statusFilter === 'all' ? true : item.doc.status === statusFilter,
  );

  return (
    <AdminLayout
      title="Documents Verification"
      subtitle="Verify or reject student marksheets, B-Forms, school certificates, and income proofs."
    >
      <div className="space-y-6">
        <Card className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex-1 max-w-md">
            <Input
              label="Rejection Reason (applied when clicking Reject)"
              placeholder="e.g., Stamp not clear — please re-upload"
              value={reasonInput}
              onChange={(e) => setReasonInput(e.target.value)}
            />
          </div>
          <div className="w-full sm:w-52">
            <Select
              label="Filter Status"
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
          {filtered.map(({ appId, refNum, studentName, classLevel, doc }) => (
            <Card
              key={`${appId}-${doc.id}`}
              className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-bold text-[#0B1F56]">{doc.fileName}</p>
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
                    {refNum} · {studentName} ({classLevel}) · {doc.label} ({doc.requirement})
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
                  onClick={() =>
                    setPreviewDoc({
                      name: doc.fileName,
                      url: doc.previewUrl,
                      type: doc.fileType,
                    })
                  }
                  leftIcon={<Eye className="h-4 w-4 text-[#1D4ED8]" />}
                >
                  View
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => verifyDoc(appId, doc.id, 'Verified')}
                  leftIcon={<CheckCircle2 className="h-4 w-4 text-[#16A34A]" />}
                >
                  Verify
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    verifyDoc(
                      appId,
                      doc.id,
                      'Rejected',
                      reasonInput.trim() ||
                        'Document unreadable or incomplete — please re-upload.',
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

      <Modal
        open={previewDoc !== null}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc?.name}
        size="md"
      >
        {previewDoc &&
          (previewDoc.url ? (
            previewDoc.type?.includes('pdf') ||
            previewDoc.name.toLowerCase().endsWith('.pdf') ? (
              <iframe
                src={previewDoc.url}
                title={previewDoc.name}
                className="h-80 w-full rounded-xl border border-[#E2E8F0]"
              />
            ) : (
              <img
                src={previewDoc.url}
                alt={previewDoc.name}
                className="max-h-96 w-full rounded-xl object-contain"
              />
            )
          ) : (
            <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center">
              <FileText className="mx-auto h-10 w-10 text-[#1D4ED8]" />
              <p className="mt-2 text-sm font-bold text-[#0B1F56]">
                {previewDoc.name}
              </p>
              <p className="text-xs text-[#64748B]">
                No image preview stored for this file.
              </p>
            </div>
          ))}
      </Modal>
    </AdminLayout>
  );
}
