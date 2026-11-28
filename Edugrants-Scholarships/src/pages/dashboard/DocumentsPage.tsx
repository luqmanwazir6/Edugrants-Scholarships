import { useState, type ChangeEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  FileText,
  Trash2,
  Upload,
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { useAppStore } from '@/store/useAppStore';
import type { DocumentCategory } from '@/types/scholarship';
import type { DocumentStatus, StudentDocument } from '@/types/student';

const ALL_DOC_CATEGORIES: DocumentCategory[] = [
  'Student Photograph',
  'Student B-Form / ID',
  'Parent / Guardian ID',
  'Previous Exam Marksheet',
  'Current Exam Marksheet',
  'School / College Certificate',
  'Bonafide Certificate',
  'Fee Certificate',
  'Income Certificate',
  'Financial Assistance Document',
  'Orphan / Special Certificate',
];

const statusBadgeVariant: Record<
  DocumentStatus,
  'blue' | 'yellow' | 'success' | 'danger'
> = {
  Uploaded: 'blue',
  Pending: 'yellow',
  Verified: 'success',
  Rejected: 'danger',
};

export function DocumentsPage() {
  const [category, setCategory] = useState<DocumentCategory>('Bonafide Certificate');
  const [selectedScholarshipId, setSelectedScholarshipId] = useState<string>('');
  const [previewDoc, setPreviewDoc] = useState<StudentDocument | null>(null);

  const profile = useAppStore((s) => s.studentProfile);
  const scholarships = useAppStore((s) => s.scholarships);
  const addDocument = useAppStore((s) => s.addStudentDocument);
  const removeDocument = useAppStore((s) => s.removeStudentDocument);

  const activeScholarship =
    scholarships.find((s) => s.id === selectedScholarshipId) ?? scholarships[0];

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const formattedSize =
      sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;

    const isImage = file.type.startsWith('image/');
    const previewUrl = isImage ? URL.createObjectURL(file) : undefined;

    addDocument({
      id: `doc-${Date.now()}`,
      name: file.name,
      category,
      fileSize: formattedSize,
      fileType: file.type || 'application/pdf',
      previewUrl,
      uploadedAt: new Date().toISOString().slice(0, 10),
      status: 'Uploaded',
    });
    e.target.value = '';
  };

  return (
    <DashboardLayout
      title="Student Document Vault"
      subtitle="Simulated document uploads, status tracking (Verified, Pending, Rejected, Missing), and per-scholarship checklists."
    >
      <div className="space-y-6">
        {/* Upload Controls */}
        <Card>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-lg font-bold text-[#14213D]">
                Upload Document (Frontend Demo Simulation)
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Only upload documents requested by your chosen scholarship. Real
                storage will be connected in the backend phase.
              </p>
            </div>
            <div className="flex flex-wrap items-end gap-3">
              <div className="w-60">
                <Select
                  label="Document Type"
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as DocumentCategory)
                  }
                  options={ALL_DOC_CATEGORIES.map((c) => ({ label: c, value: c }))}
                />
              </div>
              <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#2F80ED] px-5 text-sm font-medium text-white shadow-sm transition hover:bg-[#256FD6]">
                <Upload className="h-4 w-4" />
                <span>Select File</span>
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </Card>

        {/* Per-Scholarship Dynamic Required vs Optional Checklist */}
        {activeScholarship && (
          <Card>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-[#14213D]">
                  Per-Scholarship Checklist
                </h2>
                <p className="text-xs text-[#64748B]">
                  Compare your uploaded files against Required vs Optional items for
                  any scholarship.
                </p>
              </div>
              <div className="w-full sm:w-80">
                <Select
                  aria-label="Select scholarship to check documents"
                  value={activeScholarship.id}
                  onChange={(e) => setSelectedScholarshipId(e.target.value)}
                  options={scholarships.map((s) => ({
                    label: s.title,
                    value: s.id,
                  }))}
                />
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {activeScholarship.requiredDocuments.map((req) => {
                const match = profile.documents.find(
                  (d) => d.category === req.category,
                );
                return (
                  <div
                    key={req.id}
                    className="rounded-xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge
                        variant={
                          req.requirement === 'Required' ? 'blue' : 'neutral'
                        }
                      >
                        {req.requirement}
                      </Badge>
                      {match ? (
                        <Badge variant={statusBadgeVariant[match.status]}>
                          {match.status}
                        </Badge>
                      ) : (
                        <Badge variant="yellow">Missing</Badge>
                      )}
                    </div>
                    <p className="mt-2 text-sm font-bold text-[#14213D]">
                      {req.label}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Category: {req.category}
                    </p>
                    {match?.rejectionReason && (
                      <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{match.rejectionReason}</span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        {/* Uploaded Documents List */}
        <Card>
          <h2 className="text-lg font-bold text-[#14213D]">
            Your Uploaded Documents ({profile.documents.length})
          </h2>
          <div className="mt-4 space-y-3">
            {profile.documents.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[#E5EAF2] bg-white p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F9FF] text-[#2F80ED]">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold text-[#14213D]">{doc.name}</p>
                      <Badge variant={statusBadgeVariant[doc.status]}>
                        {doc.status === 'Verified' && (
                          <CheckCircle2 className="h-3 w-3" />
                        )}
                        {doc.status}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      {doc.category} · {doc.fileSize} · Uploaded {doc.uploadedAt}
                    </p>
                    {doc.rejectionReason && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        Rejection reason: {doc.rejectionReason}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setPreviewDoc(doc)}
                    leftIcon={<Eye className="h-3.5 w-3.5" />}
                  >
                    Preview
                  </Button>
                  <button
                    type="button"
                    onClick={() => removeDocument(doc.id)}
                    aria-label={`Delete ${doc.name}`}
                    className="cursor-pointer rounded-lg border border-[#E5EAF2] p-2 text-[#64748B] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Document Preview Modal */}
      <Modal
        open={previewDoc !== null}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc?.name}
        description={`${previewDoc?.category ?? ''} · Status: ${previewDoc?.status ?? ''}`}
        size="md"
      >
        {previewDoc && (
          <div className="space-y-4">
            {previewDoc.previewUrl ? (
              <img
                src={previewDoc.previewUrl}
                alt={previewDoc.name}
                className="max-h-80 w-full rounded-xl border border-[#E5EAF2] object-contain"
              />
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F5F9FF] py-12 text-center">
                <FileText className="h-10 w-10 text-[#2F80ED]" />
                <p className="mt-3 text-sm font-bold text-[#14213D]">
                  {previewDoc.name}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Simulated file preview ({previewDoc.fileType} · {previewDoc.fileSize})
                </p>
              </div>
            )}
            {previewDoc.rejectionReason && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                <strong>Rejection Reason:</strong> {previewDoc.rejectionReason}
              </div>
            )}
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}
