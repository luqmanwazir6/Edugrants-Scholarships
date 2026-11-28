import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  Send,
  Upload,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { useAppStore } from '@/store/useAppStore';
import type { ClassLevel, DocumentCategory } from '@/types/scholarship';
import { cn } from '@/utils/cn';
import { calculatePercentage, evaluateStudentEligibility } from '@/utils/eligibility';

const WIZARD_STEPS = [
  'Select Scholarship',
  'Check Eligibility',
  'Student Info',
  'Academic & Marks',
  'Documents',
  'Review',
  'Demo Submit',
  'Track Status',
];

export function ApplyScholarshipPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const scholarships = useAppStore((s) => s.scholarships);
  const institutions = useAppStore((s) => s.institutions);
  const studentProfile = useAppStore((s) => s.studentProfile);
  const updateProfile = useAppStore((s) => s.updateStudentProfile);
  const addDocument = useAppStore((s) => s.addStudentDocument);
  const submitDemoApplication = useAppStore((s) => s.submitDemoApplication);

  const [selectedScholarshipId, setSelectedScholarshipId] = useState<string>(() => {
    const match = scholarships.find((s) => s.slug === slug || s.id === slug);
    return match?.id ?? scholarships[0]?.id ?? '';
  });

  const [step, setStep] = useState<number>(slug ? 2 : 1);
  const [notes, setNotes] = useState('');
  const [submittedDone, setSubmittedDone] = useState(false);

  const scholarship =
    scholarships.find((s) => s.id === selectedScholarshipId) ?? scholarships[0];

  const [selectedDocIds, setSelectedDocIds] = useState<string[]>(() =>
    studentProfile.documents.map((d) => d.id),
  );

  // Local editable form bindings synced to profile on step transitions
  const [fullName, setFullName] = useState(studentProfile.fullName);
  const [phone, setPhone] = useState(studentProfile.phone);
  const [guardianName, setGuardianName] = useState(studentProfile.guardianName);
  const [incomePkr, setIncomePkr] = useState(
    String(studentProfile.monthlyFamilyIncomePkr),
  );

  const [currentClass, setCurrentClass] = useState<ClassLevel>(
    studentProfile.currentClass,
  );
  const [schoolOrCollege, setSchoolOrCollege] = useState(
    studentProfile.schoolOrCollege,
  );
  const [obtainedMarks, setObtainedMarks] = useState(
    String(studentProfile.obtainedMarks),
  );
  const [totalMarks, setTotalMarks] = useState(String(studentProfile.totalMarks));
  const [board, setBoard] = useState(studentProfile.boardOfEducation);

  const livePercentage = useMemo(
    () => calculatePercentage(Number(obtainedMarks) || 0, Number(totalMarks) || 1),
    [obtainedMarks, totalMarks],
  );

  const simulatedProfile = useMemo(
    () => ({
      ...studentProfile,
      fullName,
      phone,
      guardianName,
      monthlyFamilyIncomePkr: Number(incomePkr) || 0,
      currentClass,
      schoolOrCollege,
      obtainedMarks: Number(obtainedMarks) || 0,
      totalMarks: Number(totalMarks) || 100,
      boardOfEducation: board,
    }),
    [
      studentProfile,
      fullName,
      phone,
      guardianName,
      incomePkr,
      currentClass,
      schoolOrCollege,
      obtainedMarks,
      totalMarks,
      board,
    ],
  );

  if (!scholarship) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-3xl px-4 py-16">
          <EmptyState
            title="No scholarships available"
            description="Return to the Scholarship Explorer to pick a grant."
            action={
              <Button onClick={() => navigate('/scholarships')}>
                Explore Scholarships
              </Button>
            }
          />
        </div>
      </PublicLayout>
    );
  }

  const eligibility = evaluateStudentEligibility(simulatedProfile, scholarship);

  const saveStudentEdits = () => {
    updateProfile({
      fullName,
      phone,
      guardianName,
      monthlyFamilyIncomePkr: Number(incomePkr) || 0,
      currentClass,
      schoolOrCollege,
      obtainedMarks: Number(obtainedMarks) || 0,
      totalMarks: Number(totalMarks) || 100,
      boardOfEducation: board,
    });
  };

  const handleUploadForCategory = (
    category: DocumentCategory,
    file: File | undefined,
  ) => {
    if (!file) return;
    const newId = `doc-${Date.now()}`;
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    addDocument({
      id: newId,
      name: file.name,
      category,
      fileSize: sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`,
      fileType: file.type || 'application/pdf',
      uploadedAt: new Date().toISOString().slice(0, 10),
      status: 'Uploaded',
    });
    setSelectedDocIds((prev) => [...prev, newId]);
  };

  const handleSubmitApplication = (asDraft: boolean) => {
    saveStudentEdits();
    submitDemoApplication({
      scholarshipId: scholarship.id,
      notes,
      attachedDocIds: selectedDocIds,
      asDraft,
    });
    setSubmittedDone(true);
    setStep(8);
  };

  return (
    <PublicLayout>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <Link
          to={`/scholarships/${scholarship.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] hover:text-[#2F80ED]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Scholarship Details</span>
        </Link>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge variant="yellow">Frontend Demo Application Flow</Badge>
            <h1 className="mt-2 text-2xl font-extrabold text-[#14213D] sm:text-3xl">
              Apply: {scholarship.title}
            </h1>
          </div>
          <span className="rounded-full bg-[#2F80ED]/10 px-4 py-1.5 text-xs font-bold text-[#2F80ED]">
            Step {step} of 8 · {WIZARD_STEPS[step - 1]}
          </span>
        </div>

        {/* 8-Step Progress Bar */}
        <div className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-8">
          {WIZARD_STEPS.map((label, idx) => {
            const num = idx + 1;
            const active = num === step;
            const done = num < step || submittedDone;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  if (!submittedDone || num === 8) setStep(num);
                }}
                className={cn(
                  'cursor-pointer rounded-xl border p-2 text-left transition',
                  active
                    ? 'border-[#2F80ED] bg-[#2F80ED] text-white shadow-sm'
                    : done
                      ? 'border-[#16A34A]/30 bg-[#16A34A]/10 text-[#14213D]'
                      : 'border-[#E5EAF2] bg-white text-[#64748B]',
                )}
              >
                <p className="text-[10px] font-bold">Step {num}</p>
                <p className="truncate text-[11px] font-semibold">{label}</p>
              </button>
            );
          })}
        </div>

        <Card padding="lg" className="mt-6">
          {/* Step 1: Select Scholarship */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#14213D]">
                Step 1: Select Scholarship
              </h2>
              <Select
                label="Choose Scholarship Program (D.I. Khan Classes 9–12)"
                value={selectedScholarshipId}
                onChange={(e) => setSelectedScholarshipId(e.target.value)}
                options={scholarships.map((s) => ({
                  label: `${s.title} (${s.classLevels.join(', ')} · Min ${s.minPercentage}%)`,
                  value: s.id,
                }))}
              />
              <div className="rounded-xl bg-[#F5F9FF] p-4 text-sm text-[#64748B]">
                <p className="font-bold text-[#14213D]">{scholarship.title}</p>
                <p className="mt-1">{scholarship.description}</p>
              </div>
            </div>
          )}

          {/* Step 2: Check Eligibility */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-[#14213D]">
                Step 2: Eligibility &amp; Requirements Check
              </h2>
              <div
                className={cn(
                  'rounded-2xl border p-5',
                  eligibility.eligible
                    ? 'border-[#16A34A]/35 bg-[#16A34A]/10'
                    : 'border-[#FFC928] bg-[#FFC928]/15',
                )}
              >
                <div className="flex items-center gap-2.5">
                  {eligibility.eligible ? (
                    <CheckCircle2 className="h-6 w-6 text-[#16A34A]" />
                  ) : (
                    <AlertTriangle className="h-6 w-6 text-[#9A6B00]" />
                  )}
                  <h3 className="text-base font-extrabold text-[#14213D]">
                    {eligibility.eligible
                      ? 'You currently meet all eligibility criteria!'
                      : 'Some eligibility requirements are unmet — review details below'}
                  </h3>
                </div>

                {eligibility.reasonsFail.length > 0 && (
                  <div className="mt-4 space-y-1.5">
                    <p className="text-xs font-bold uppercase text-[#9A6B00]">
                      Missing / Unmet Requirements:
                    </p>
                    {eligibility.reasonsFail.map((f) => (
                      <p key={f} className="text-sm font-medium text-[#14213D]">
                        • {f}
                      </p>
                    ))}
                    <p className="pt-2 text-xs text-[#64748B]">
                      You can still update your details in Steps 3–4 or save a Draft to
                      complete later.
                    </p>
                  </div>
                )}

                {eligibility.reasonsPass.length > 0 && (
                  <div className="mt-4 space-y-1">
                    <p className="text-xs font-bold uppercase text-[#16A34A]">
                      Criteria Met:
                    </p>
                    {eligibility.reasonsPass.map((p) => (
                      <p key={p} className="text-xs text-[#14213D]">
                        ✓ {p}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Student Info */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#14213D]">
                Step 3: Student &amp; Guardian Information
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Student Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <Input
                  label="Student Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <Input
                  label="Father / Guardian Name"
                  value={guardianName}
                  onChange={(e) => setGuardianName(e.target.value)}
                />
                <Input
                  label="Monthly Family Income (PKR)"
                  type="number"
                  value={incomePkr}
                  onChange={(e) => setIncomePkr(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 4: Academic & Marks */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#14213D]">
                Step 4: Academic Information &amp; Marks (Numbers)
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Select
                  label="Current Class"
                  value={currentClass}
                  onChange={(e) => setCurrentClass(e.target.value as ClassLevel)}
                  options={[
                    { label: 'Class 9', value: 'Class 9' },
                    { label: 'Class 10', value: 'Class 10' },
                    { label: 'Class 11', value: 'Class 11' },
                    { label: 'Class 12', value: 'Class 12' },
                  ]}
                />
                <Select
                  label="School / College in D.I. Khan"
                  value={schoolOrCollege}
                  onChange={(e) => setSchoolOrCollege(e.target.value)}
                  options={institutions.map((inst) => ({
                    label: inst.name,
                    value: inst.name,
                  }))}
                />
                <Input
                  label="Previous Exam Obtained Marks"
                  type="number"
                  value={obtainedMarks}
                  onChange={(e) => setObtainedMarks(e.target.value)}
                />
                <Input
                  label="Total Marks"
                  type="number"
                  value={totalMarks}
                  onChange={(e) => setTotalMarks(e.target.value)}
                />
                <Input
                  label="Examination Board"
                  value={board}
                  onChange={(e) => setBoard(e.target.value)}
                />
                <div className="rounded-xl border border-[#2F80ED]/30 bg-[#F5F9FF] p-3.5">
                  <p className="text-xs font-semibold text-[#64748B]">
                    Auto-Calculated Percentage
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-[#2F80ED]">
                    {livePercentage}%
                  </p>
                  <p className="text-[11px] text-[#64748B]">
                    Required minimum: {scholarship.minPercentage}%
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Dynamic Documents */}
          {step === 5 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#14213D]">
                Step 5: Submit Required &amp; Optional Documents
              </h2>
              <p className="text-xs text-[#64748B]">
                Simulated frontend document attachment for{' '}
                <strong>{scholarship.title}</strong>.
              </p>

              <div className="space-y-3">
                {scholarship.requiredDocuments.map((req) => {
                  const matched = studentProfile.documents.find(
                    (d) => d.category === req.category,
                  );
                  return (
                    <div
                      key={req.id}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={
                              req.requirement === 'Required' ? 'blue' : 'neutral'
                            }
                          >
                            {req.requirement}
                          </Badge>
                          {matched ? (
                            <Badge
                              variant={
                                matched.status === 'Rejected' ? 'danger' : 'success'
                              }
                            >
                              {matched.status}: {matched.name}
                            </Badge>
                          ) : (
                            <Badge variant="yellow">Missing</Badge>
                          )}
                        </div>
                        <p className="text-sm font-bold text-[#14213D]">{req.label}</p>
                        {matched?.rejectionReason && (
                          <p className="text-xs text-red-600">
                            Rejection reason: {matched.rejectionReason}
                          </p>
                        )}
                      </div>

                      <label className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[#E5EAF2] bg-white px-4 text-xs font-semibold text-[#14213D] shadow-xs transition hover:border-[#2F80ED]">
                        <Upload className="h-3.5 w-3.5 text-[#2F80ED]" />
                        <span>{matched ? 'Replace File' : 'Upload Demo File'}</span>
                        <input
                          type="file"
                          className="hidden"
                          onChange={(e) =>
                            handleUploadForCategory(req.category, e.target.files?.[0])
                          }
                        />
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 6: Review Application */}
          {step === 6 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#14213D]">
                Step 6: Review Your Application
              </h2>
              <div className="grid gap-4 rounded-2xl bg-[#F5F9FF] p-5 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#64748B]">Applicant</p>
                  <p className="font-bold text-[#14213D]">{fullName}</p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Class &amp; Institution</p>
                  <p className="font-bold text-[#14213D]">
                    {currentClass} · {schoolOrCollege}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Marks &amp; Percentage</p>
                  <p className="font-bold text-[#2F80ED]">
                    {obtainedMarks} / {totalMarks} ({livePercentage}%)
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Attached Documents</p>
                  <p className="font-bold text-[#14213D]">
                    {selectedDocIds.length} files staged
                  </p>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#14213D]">
                  Additional Student Note (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any helpful context for the D.I. Khan scholarship committee..."
                  className="w-full rounded-xl border border-[#E5EAF2] bg-white px-3.5 py-2.5 text-sm text-[#14213D] focus:border-[#2F80ED] focus:outline-none focus:ring-4 focus:ring-[#2F80ED]/15"
                />
              </div>
            </div>
          )}

          {/* Step 7: Demo Submit */}
          {step === 7 && (
            <div className="space-y-5 text-center py-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2F80ED]/10 text-[#2F80ED]">
                <FileText className="h-7 w-7" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#14213D]">
                Step 7: Submit Demo Application
              </h2>
              <p className="mx-auto max-w-lg text-sm text-[#64748B]">
                Notice: This is a frontend-only demonstration. Clicking Submit saves
                your application locally and adds it to the Admin Review queue — it
                does not transmit to an external real-world organization yet.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={() => handleSubmitApplication(true)}
                >
                  Save as Draft
                </Button>
                <Button
                  variant="accent"
                  onClick={() => handleSubmitApplication(false)}
                  leftIcon={<Send className="h-4 w-4" />}
                >
                  Submit Demo Application
                </Button>
              </div>
            </div>
          )}

          {/* Step 8: Track Status */}
          {step === 8 && (
            <div className="space-y-5 text-center py-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#16A34A]/15 text-[#16A34A]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#14213D]">
                Step 8: Track Your Application Status
              </h2>
              <p className="mx-auto max-w-lg text-sm text-[#64748B]">
                Your demo application is now visible in <strong>My Applications</strong>{' '}
                and in the <strong>Admin Applications Review</strong> console for
                verification testing.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button onClick={() => navigate('/dashboard/applications')}>
                  Go to My Applications
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate('/admin/applications')}
                >
                  Inspect in Admin Review UI
                </Button>
              </div>
            </div>
          )}

          {/* Footer Wizard Navigation */}
          {step < 7 && (
            <div className="mt-8 flex items-center justify-between border-t border-[#E5EAF2] pt-5">
              <Button
                variant="outline"
                disabled={step <= 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
              >
                Previous
              </Button>
              <Button
                onClick={() => {
                  if (step === 3 || step === 4) saveStudentEdits();
                  setStep((s) => Math.min(8, s + 1));
                }}
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Continue to Step {step + 1}
              </Button>
            </div>
          )}
        </Card>
      </div>
    </PublicLayout>
  );
}
