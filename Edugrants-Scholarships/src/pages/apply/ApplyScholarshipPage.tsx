import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Eye,
  FileText,
  Send,
  ShieldCheck,
  Trash2,
  Upload,
  UserPlus,
} from 'lucide-react';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { useAppStore } from '@/store/useAppStore';
import type { UploadedApplicationDoc } from '@/types/application';
import type {
  ClassLevel,
  DocumentCategory,
  ScholarshipDocumentRequirement,
} from '@/types/scholarship';
import { cn } from '@/utils/cn';
import { processPersistentUpload, resolvePersistentUrl } from '@/utils/fileStorage';
import { calculatePercentage } from '@/utils/marks';

const STEP_LABELS = [
  'Personal Info',
  'Class & Matric',
  'Marks & Academic',
  'Support Info',
  'Documents',
  'Review',
  'Payment Proof',
  'Confirmation',
];

const CLASS_DISPLAY: Record<ClassLevel, string> = {
  'Class 9': 'Class 9 (Matric Part I)',
  'Class 10': 'Class 10 (Matric Part II)',
  'Class 11': '1st Year (Class 11)',
  'Class 12': '2nd Year (Class 12)',
};

export function ApplyScholarshipPage() {
  const studentUser = useAppStore((s) => s.studentUser);
  const location = useLocation();

  if (!studentUser) {
    const target = `${location.pathname}${location.search}`;
    return <Navigate to={`/signin?redirect=${encodeURIComponent(target)}`} replace />;
  }

  return <ApplyScholarshipWizard />;
}

function ApplyScholarshipWizard() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [stepError, setStepError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmNewProfile, setConfirmNewProfile] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [paymentThumbUrl, setPaymentThumbUrl] = useState<string | undefined>(undefined);
  const [previewFile, setPreviewFile] = useState<{
    name: string;
    url?: string;
    type?: string;
  } | null>(null);

  const openPreview = async (name: string, url?: string, type?: string) => {
    const resolved = await resolvePersistentUrl(url);
    setPreviewFile({ name, url: resolved, type });
  };

  const scholarships = useAppStore((s) => s.scholarships);
  const adminSettings = useAppStore((s) => s.adminSettings);
  const studentUser = useAppStore((s) => s.studentUser);
  const logoutStudent = useAppStore((s) => s.logoutStudent);
  const draft = useAppStore((s) => s.applicationDraft);
  const step = useAppStore((s) => s.draftStep);
  const submittedRecord = useAppStore((s) => s.lastSubmittedApp);
  const setStep = useAppStore((s) => s.setDraftStep);
  const updateDraft = useAppStore((s) => s.updateDraft);
  const resetDraft = useAppStore((s) => s.resetDraft);
  const submitApplication = useAppStore((s) => s.submitApplication);
  const pushToast = useAppStore((s) => s.pushToast);

  useEffect(() => {
    const classParam = searchParams.get('class') as ClassLevel | null;
    if (
      classParam &&
      (['Class 9', 'Class 10', 'Class 11', 'Class 12'] as ClassLevel[]).includes(
        classParam,
      )
    ) {
      const matchingSch = scholarships.find((s) =>
        s.classLevels.includes(classParam),
      );
      updateDraft({
        currentClass: classParam,
        scholarshipId: matchingSch?.id ?? draft.scholarshipId,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let active = true;
    void resolvePersistentUrl(draft.paymentProofPreviewUrl).then((url) => {
      if (active) setPaymentThumbUrl(url);
    });
    return () => {
      active = false;
    };
  }, [draft.paymentProofPreviewUrl]);

  const scholarship =
    scholarships.find((s) => s.id === draft.scholarshipId) ?? scholarships[0];

  const livePercentage = useMemo(
    () =>
      calculatePercentage(
        Number(draft.obtainedMarks) || 0,
        Number(draft.totalMarks) || 0,
      ),
    [draft.obtainedMarks, draft.totalMarks],
  );

  const enabledPaymentMethods = adminSettings.paymentMethods.filter((m) => m.enabled);
  const selectedPaymentMethodObj =
    enabledPaymentMethods.find((m) => m.name === draft.paymentMethod) ??
    enabledPaymentMethods[0];

  const feeRequired = Boolean(
    scholarship?.paymentRequired && scholarship.applicationFeePkr > 0,
  );
  const feeAmount = scholarship?.applicationFeePkr ?? 0;

  const hasSavedProgress = Boolean(
    draft.fullName.trim() ||
      draft.phone.trim() ||
      draft.matricInstitutionName.trim() ||
      draft.obtainedMarks.trim() ||
      draft.documents.length > 0 ||
      draft.transactionRef.trim() ||
      step > 1,
  );

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(label);
      setTimeout(() => setCopiedText(null), 1800);
    } catch {
      pushToast({ title: `${label}: ${text}`, variant: 'info' });
    }
  };

  const handleStartAnotherProfile = () => {
    resetDraft();
    setStepError(null);
    setConfirmNewProfile(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    pushToast({
      title: 'Started a fresh application form',
      description: 'Previous saved draft cleared for the new profile.',
      variant: 'info',
    });
  };

  const validateAndNext = async () => {
    setStepError(null);
    if (step === 1) {
      if (
        !draft.fullName.trim() ||
        !draft.dateOfBirth ||
        !draft.phone.trim() ||
        !draft.address.trim() ||
        !draft.area.trim() ||
        !draft.guardianName.trim() ||
        !draft.guardianPhone.trim()
      ) {
        setStepError(
          'Please complete all required personal and guardian fields (Email is optional).',
        );
        return;
      }
    }

    if (step === 2) {
      if (
        !draft.matricInstitutionName.trim() ||
        !draft.currentClass ||
        !draft.board.trim()
      ) {
        setStepError(
          'Please select your Current Class (9–12), enter where Matric was completed from, and specify Board.',
        );
        return;
      }
    }

    if (step === 3) {
      const ob = Number(draft.obtainedMarks);
      const tot = Number(draft.totalMarks);
      if (
        !draft.previousExam.trim() ||
        !draft.obtainedMarks ||
        !draft.totalMarks ||
        tot <= 0 ||
        ob < 0 ||
        ob > tot
      ) {
        setStepError(
          'Enter valid Previous Exam name, Obtained Marks, and Total Marks (Obtained cannot exceed Total).',
        );
        return;
      }
    }

    if (step === 4 && scholarship?.collectSupportInfo) {
      if (
        scholarship.supportFieldKeys.includes('guardianOccupation') &&
        !draft.guardianOccupation.trim()
      ) {
        setStepError('Please enter guardian occupation for this need-based program.');
        return;
      }
    }

    if (step === 5 && scholarship) {
      const missingRequired = scholarship.requiredDocuments
        .filter((req) => req.requirement === 'Required')
        .filter(
          (req) => !draft.documents.some((doc) => doc.category === req.category),
        );
      if (missingRequired.length > 0) {
        setStepError(
          `Please upload required document(s): ${missingRequired.map((m) => m.label).join(', ')}`,
        );
        return;
      }
    }

    if (step === 6) {
      if (!draft.confirmedReview) {
        setStepError(
          'Please check the confirmation box after reviewing your application.',
        );
        return;
      }
    }

    if (step === 7) {
      if (feeRequired) {
        if (!draft.transactionRef.trim()) {
          setStepError('Please enter your Transaction ID (TID).');
          return;
        }
        if (!draft.senderPhone.trim()) {
          setStepError(
            'Please enter the Sender Mobile Number used to send the payment.',
          );
          return;
        }
        if (!draft.senderAccountTitle.trim()) {
          setStepError(
            'Please enter the Sender Account Title (account holder name).',
          );
          return;
        }
        if (!draft.paymentProofName) {
          setStepError('Please upload a clear screenshot of your payment receipt.');
          return;
        }
      }

      setIsSubmitting(true);
      try {
        await submitApplication();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        setStepError(
          err instanceof Error
            ? err.message
            : 'Unable to submit application right now. Please try again.',
        );
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    setStep(Math.min(8, step + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarksheetUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const processed = await processPersistentUpload(file);
    updateDraft({
      marksheetFileName: processed.fileName,
      marksheetPreviewUrl: processed.previewUrl,
    });
    e.target.value = '';
  };

  const handleDocUpload = async (
    req: ScholarshipDocumentRequirement,
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const processed = await processPersistentUpload(file);

    const newDoc: UploadedApplicationDoc = {
      id: `up-${Date.now()}`,
      category: req.category,
      label: req.label,
      requirement: req.requirement,
      fileName: processed.fileName,
      fileSize: processed.fileSize,
      fileType: processed.fileType,
      previewUrl: processed.previewUrl,
      status: 'Uploaded',
    };

    const nextDocs = [
      ...draft.documents.filter((d) => d.category !== req.category),
      newDoc,
    ];
    updateDraft({ documents: nextDocs });
    e.target.value = '';
  };

  const handleRemoveDoc = (category: DocumentCategory) => {
    updateDraft({
      documents: draft.documents.filter((d) => d.category !== category),
    });
  };

  const handlePaymentProofUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const processed = await processPersistentUpload(file);
    updateDraft({
      paymentProofName: processed.fileName,
      paymentProofPreviewUrl: processed.previewUrl,
    });
    e.target.value = '';
  };

  return (
    <PublicLayout>
      {/* Top Stepper Header with Persistent Progress & Fill Another Profile */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-6 sm:py-8">
        <div className="mx-auto max-w-2xl px-4">
          {/* Top Utility Bar: Signed-in Student, Auto-saved indicator + Fill Another Profile + Another Login */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DCE7F9] bg-[#F8FBFF] px-3.5 py-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0B1F56]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              <span>
                {studentUser?.fullName ? `${studentUser.fullName} · ` : ''}
                {step === 8
                  ? 'Application Submitted & Saved'
                  : hasSavedProgress
                    ? 'Progress & files auto-saved'
                    : 'Auto-saves as you type'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (hasSavedProgress && step < 8) {
                    setConfirmNewProfile(true);
                  } else {
                    handleStartAnotherProfile();
                  }
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-1.5 text-xs font-bold text-[#0B1F56] shadow-2xs transition hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <UserPlus className="h-3.5 w-3.5 text-[#1D4ED8]" />
                <span>Fill Another Profile</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  logoutStudent();
                  navigate('/signin?switch=1&redirect=/apply');
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#475569] transition hover:border-[#1D4ED8] hover:text-[#0B1F56]"
              >
                <span>Another Login</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full border border-[#DCE7F9] bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
              Step {step} of 8 · {STEP_LABELS[step - 1]}
            </span>
            <span className="text-xs font-semibold text-[#64748B]">
              {Math.round((step / 8) * 100)}% Complete
            </span>
          </div>

          <h1 className="mt-3 font-[var(--font-heading)] text-2xl font-bold text-[#0F172A] sm:text-3xl">
            Scholarship Application
          </h1>

          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
            <motion.div
              className="h-full rounded-full bg-[#1D4ED8]"
              initial={false}
              animate={{ width: `${(step / 8) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <div className="mt-3 grid grid-cols-8 gap-1.5">
            {STEP_LABELS.map((label, idx) => {
              const num = idx + 1;
              const isDone = num < step;
              const isCurrent = num === step;
              return (
                <button
                  key={label}
                  type="button"
                  disabled={step === 8 && num !== 8}
                  onClick={() => {
                    if (num <= step && step < 8) {
                      setStepError(null);
                      setStep(num);
                    }
                  }}
                  title={label}
                  className={cn(
                    'h-2 rounded-full transition-all',
                    isCurrent
                      ? 'bg-[#FFC928]'
                      : isDone
                        ? 'cursor-pointer bg-[#1D4ED8]'
                        : 'bg-[#E2E8F0]',
                  )}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Single-Column Application Card */}
      <section className="mx-auto max-w-2xl bg-[#FFFFFF] px-3 py-6 pb-28 sm:px-4 sm:py-8 sm:pb-14">
        <Card padding="lg" className="p-5 sm:p-8">
          {step === 1 && (
            <div className="mb-6 rounded-2xl border border-[#DCE7F9] bg-[#F8FBFF] p-4">
              <Select
                label="Select Scholarship Program (Classes 9–12 Only)"
                value={draft.scholarshipId}
                onChange={(e) =>
                  updateDraft({ scholarshipId: e.target.value, documents: [] })
                }
                options={scholarships.map((s) => ({
                  label: `${s.title}`,
                  value: s.id,
                }))}
              />
              {scholarship && (
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-[#64748B]">
                  <Badge variant="blue">{scholarship.scholarshipType}</Badge>
                  <Badge variant="sky">Min {scholarship.minPercentage}%</Badge>
                  <Badge variant={feeRequired ? 'yellow' : 'success'}>
                    {feeRequired
                      ? `Processing Fee: PKR ${scholarship.applicationFeePkr}`
                      : 'No Application Fee'}
                  </Badge>
                </div>
              )}
            </div>
          )}

          {stepError && (
            <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{stepError}</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* STEP 1 — PERSONAL INFORMATION */}
              {step === 1 && (
                <>
                  <div>
                    <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
                      Step 1 — Personal Information
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Enter student and guardian contact details accurately.
                    </p>
                  </div>

                  <Input
                    label="Full Name *"
                    placeholder="e.g., Bilal Ahmad"
                    value={draft.fullName}
                    onChange={(e) => updateDraft({ fullName: e.target.value })}
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Date of Birth *"
                      type="date"
                      value={draft.dateOfBirth}
                      onChange={(e) => updateDraft({ dateOfBirth: e.target.value })}
                    />
                    <Select
                      label="Gender"
                      value={draft.gender}
                      onChange={(e) =>
                        updateDraft({
                          gender: e.target.value as typeof draft.gender,
                        })
                      }
                      options={[
                        { label: 'Select gender (optional)', value: '' },
                        { label: 'Male', value: 'Male' },
                        { label: 'Female', value: 'Female' },
                        { label: 'Prefer not to say', value: 'Prefer not to say' },
                      ]}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Student Mobile Number *"
                      type="tel"
                      placeholder="03XX-XXXXXXX"
                      value={draft.phone}
                      onChange={(e) => updateDraft({ phone: e.target.value })}
                    />
                    <Input
                      label="Email (if available)"
                      type="email"
                      placeholder="optional@example.com"
                      value={draft.email}
                      onChange={(e) => updateDraft({ email: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Address *"
                      placeholder="Mohallah / Street / Village"
                      value={draft.address}
                      onChange={(e) => updateDraft({ address: e.target.value })}
                    />
                    <Input
                      label="Area / Tehsil (D.I. Khan) *"
                      placeholder="e.g., D.I. Khan City, Paharpur, Paroa"
                      value={draft.area}
                      onChange={(e) => updateDraft({ area: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Guardian / Father Name *"
                      placeholder="e.g., Tariq Mahmood"
                      value={draft.guardianName}
                      onChange={(e) => updateDraft({ guardianName: e.target.value })}
                    />
                    <Input
                      label="Guardian Mobile Number *"
                      type="tel"
                      placeholder="03XX-XXXXXXX"
                      value={draft.guardianPhone}
                      onChange={(e) => updateDraft({ guardianPhone: e.target.value })}
                    />
                  </div>
                </>
              )}

              {/* STEP 2 — EDUCATIONAL CLASS & MATRIC HISTORY */}
              {step === 2 && (
                <>
                  <div>
                    <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
                      Step 2 — Class &amp; Educational History
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Scholarships are strictly for Class 9, Class 10, 1st Year, and 2nd
                      Year students.
                    </p>
                  </div>

                  <Select
                    label="Current Class (9th, 10th, 1st Year, 2nd Year Only) *"
                    value={draft.currentClass}
                    onChange={(e) =>
                      updateDraft({ currentClass: e.target.value as ClassLevel })
                    }
                    options={[
                      { label: 'Class 9 (Matric Part I)', value: 'Class 9' },
                      { label: 'Class 10 (Matric Part II)', value: 'Class 10' },
                      { label: '1st Year (Class 11)', value: 'Class 11' },
                      { label: '2nd Year (Class 12)', value: 'Class 12' },
                    ]}
                  />

                  <Input
                    label="School / College Name (or Matric Completed From) *"
                    placeholder="Type your school or college name"
                    hint="e.g., Govt. High School No. 1 D.I. Khan"
                    value={draft.matricInstitutionName}
                    onChange={(e) =>
                      updateDraft({ matricInstitutionName: e.target.value })
                    }
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Academic Session *"
                      placeholder="2026–2027"
                      value={draft.academicSession}
                      onChange={(e) =>
                        updateDraft({ academicSession: e.target.value })
                      }
                    />
                    <Input
                      label="Board of Education *"
                      value={draft.board}
                      onChange={(e) => updateDraft({ board: e.target.value })}
                    />
                  </div>

                  <Input
                    label="Roll Number (if available)"
                    placeholder="e.g., 412890"
                    value={draft.rollNumber}
                    onChange={(e) => updateDraft({ rollNumber: e.target.value })}
                  />
                </>
              )}

              {/* STEP 3 — ACADEMIC INFORMATION */}
              {step === 3 && (
                <>
                  <div>
                    <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
                      Step 3 — Academic Information &amp; Marks
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Percentage is calculated automatically from Total and Obtained
                      Marks.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Previous Examination *"
                      placeholder="e.g., Matric Annual Exam 2026"
                      value={draft.previousExam}
                      onChange={(e) => updateDraft({ previousExam: e.target.value })}
                    />
                    <Select
                      label="Previous Class *"
                      value={draft.previousClass}
                      onChange={(e) => updateDraft({ previousClass: e.target.value })}
                      options={[
                        { label: 'Class 8', value: 'Class 8' },
                        { label: 'Class 9', value: 'Class 9' },
                        { label: 'Class 10 (Matric)', value: 'Class 10' },
                        { label: '1st Year (Class 11)', value: 'Class 11' },
                      ]}
                    />
                    <Input
                      label="Total Marks *"
                      type="number"
                      inputMode="numeric"
                      placeholder="1100"
                      value={draft.totalMarks}
                      onChange={(e) => updateDraft({ totalMarks: e.target.value })}
                    />
                    <Input
                      label="Obtained Marks *"
                      type="number"
                      inputMode="numeric"
                      placeholder="850"
                      value={draft.obtainedMarks}
                      onChange={(e) =>
                        updateDraft({ obtainedMarks: e.target.value })
                      }
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE7F9] bg-[#F8FBFF] p-4">
                    <div>
                      <p className="text-xs font-semibold text-[#64748B]">
                        Auto-Calculated Percentage
                      </p>
                      <p className="font-[var(--font-heading)] text-2xl font-bold text-[#1D4ED8]">
                        {livePercentage}%
                      </p>
                    </div>
                    {scholarship && (
                      <div className="text-right text-xs">
                        <p className="text-[#64748B]">
                          Program Minimum:{' '}
                          <strong className="text-[#0B1F56]">
                            {scholarship.minPercentage}%
                          </strong>
                        </p>
                        {draft.obtainedMarks && (
                          <Badge
                            variant={
                              livePercentage >= scholarship.minPercentage
                                ? 'success'
                                : 'yellow'
                            }
                          >
                            {livePercentage >= scholarship.minPercentage
                              ? 'Meets Marks Criteria'
                              : 'Below Minimum %'}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Grade (optional)"
                      placeholder="e.g., A1, A, B+"
                      value={draft.grade}
                      onChange={(e) => updateDraft({ grade: e.target.value })}
                    />
                    <Input
                      label="Academic Year"
                      placeholder="2026"
                      value={draft.academicYear}
                      onChange={(e) => updateDraft({ academicYear: e.target.value })}
                    />
                  </div>

                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-[#0B1F56]">
                          Upload Previous Marksheet / Result Card
                        </p>
                        <p className="text-xs text-[#64748B]">
                          {draft.marksheetFileName
                            ? `Saved: ${draft.marksheetFileName}`
                            : 'Optional here or upload in Step 5 Documents'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {draft.marksheetFileName && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              void openPreview(
                                draft.marksheetFileName,
                                draft.marksheetPreviewUrl,
                              )
                            }
                            leftIcon={<Eye className="h-3.5 w-3.5" />}
                          >
                            Preview
                          </Button>
                        )}
                        <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#1D4ED8] px-4 text-xs font-semibold text-white">
                          <Upload className="h-3.5 w-3.5" />
                          <span>
                            {draft.marksheetFileName ? 'Replace' : 'Upload File'}
                          </span>
                          <input
                            type="file"
                            accept=".pdf,.png,.jpg,.jpeg,.webp"
                            onChange={handleMarksheetUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* STEP 4 — SUPPORT INFORMATION */}
              {step === 4 && (
                <>
                  <div>
                    <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
                      Step 4 — Family &amp; Support Information
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Fields shown below help evaluate financial need where applicable.
                    </p>
                  </div>

                  {!scholarship?.collectSupportInfo && (
                    <div className="rounded-2xl border border-[#16A34A]/30 bg-[#16A34A]/10 p-4 text-xs font-medium text-[#16A34A]">
                      Financial support details are optional for{' '}
                      <strong>{scholarship?.title}</strong> (Merit-based).
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Select
                      label="Family Income Range"
                      value={draft.familyIncomeRange}
                      onChange={(e) =>
                        updateDraft({ familyIncomeRange: e.target.value })
                      }
                      options={[
                        {
                          label: 'Under PKR 25,000 / month',
                          value: 'Under PKR 25,000 / month',
                        },
                        {
                          label: 'PKR 25,000 – 45,000 / month',
                          value: 'PKR 25,000 – 45,000 / month',
                        },
                        {
                          label: 'PKR 45,000 – 75,000 / month',
                          value: 'PKR 45,000 – 75,000 / month',
                        },
                        {
                          label: 'Above PKR 75,000 / month',
                          value: 'Above PKR 75,000 / month',
                        },
                      ]}
                    />
                    <Input
                      label={
                        scholarship?.collectSupportInfo
                          ? 'Guardian Occupation *'
                          : 'Guardian Occupation (Optional)'
                      }
                      placeholder="e.g., Shopkeeper, Farmer, Teacher"
                      value={draft.guardianOccupation}
                      onChange={(e) =>
                        updateDraft({ guardianOccupation: e.target.value })
                      }
                    />
                    <Input
                      label="Number of Dependents"
                      type="number"
                      inputMode="numeric"
                      placeholder="e.g., 5"
                      value={draft.dependentsCount}
                      onChange={(e) =>
                        updateDraft({ dependentsCount: e.target.value })
                      }
                    />
                    <Input
                      label="Financial Support Need"
                      placeholder="e.g., Tuition fee / Books"
                      value={draft.financialSupportNeed}
                      onChange={(e) =>
                        updateDraft({ financialSupportNeed: e.target.value })
                      }
                    />
                  </div>
                </>
              )}

              {/* STEP 5 — DOCUMENTS */}
              {step === 5 && scholarship && (
                <>
                  <div>
                    <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
                      Step 5 — Upload Documents
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      All uploaded documents stay saved automatically while you finish.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {scholarship.requiredDocuments.map((req) => {
                      const uploaded = draft.documents.find(
                        (d) => d.category === req.category,
                      );
                      return (
                        <div
                          key={req.id}
                          className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <Badge
                                variant={
                                  req.requirement === 'Required'
                                    ? 'blue'
                                    : 'neutral'
                                }
                              >
                                {req.requirement}
                              </Badge>
                              <Badge variant={uploaded ? 'success' : 'yellow'}>
                                {uploaded ? 'Uploaded & Saved' : 'Pending'}
                              </Badge>
                            </div>
                          </div>

                          <p className="mt-2 text-sm font-bold text-[#0B1F56]">
                            {req.label}
                          </p>
                          {req.note && (
                            <p className="text-xs text-[#64748B]">{req.note}</p>
                          )}

                          {uploaded && (
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs">
                              <span className="flex items-center gap-2 font-medium text-[#0F172A]">
                                <FileText className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                                <span className="truncate max-w-[180px] sm:max-w-[280px]">
                                  {uploaded.fileName}
                                </span>{' '}
                                <span className="text-[#64748B]">
                                  ({uploaded.fileSize})
                                </span>
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    void openPreview(
                                      uploaded.fileName,
                                      uploaded.previewUrl,
                                      uploaded.fileType,
                                    )
                                  }
                                  className="cursor-pointer rounded-lg px-2 py-1 font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
                                >
                                  Preview
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveDoc(req.category)}
                                  className="cursor-pointer rounded-lg p-1 text-red-600 hover:bg-red-50"
                                  aria-label="Remove uploaded document"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          )}

                          <div className="mt-3">
                            <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-4 text-xs font-semibold text-[#0B1F56] transition hover:border-[#1D4ED8]">
                              <Upload className="h-3.5 w-3.5 text-[#1D4ED8]" />
                              <span>{uploaded ? 'Replace File' : 'Upload File'}</span>
                              <input
                                type="file"
                                accept=".pdf,.png,.jpg,.jpeg,.webp"
                                onChange={(e) => handleDocUpload(req, e)}
                                className="hidden"
                              />
                            </label>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {/* STEP 6 — REVIEW APPLICATION */}
              {step === 6 && (
                <>
                  <div>
                    <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
                      Step 6 — Review Application
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Review every section carefully. Tap Edit on any section without
                      losing your data.
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    {[
                      {
                        title: 'Personal Information',
                        targetStep: 1,
                        lines: [
                          `${draft.fullName} · DOB: ${draft.dateOfBirth}`,
                          `Phone: ${draft.phone} · Area: ${draft.area}`,
                          `Guardian: ${draft.guardianName} (${draft.guardianPhone})`,
                        ],
                      },
                      {
                        title: 'Class & School History',
                        targetStep: 2,
                        lines: [
                          `Class: ${CLASS_DISPLAY[draft.currentClass]} · ${draft.board}`,
                          `School/College: ${draft.matricInstitutionName}`,
                        ],
                      },
                      {
                        title: 'Marks & Academic Details',
                        targetStep: 3,
                        lines: [
                          `${draft.previousClass} (${draft.previousExam})`,
                          `Marks: ${draft.obtainedMarks} / ${draft.totalMarks} (${livePercentage}%)`,
                        ],
                      },
                      {
                        title: 'Support Information',
                        targetStep: 4,
                        lines: [
                          `Income: ${draft.familyIncomeRange}`,
                          `Occupation: ${draft.guardianOccupation || 'Not specified'} · Dependents: ${draft.dependentsCount || 'N/A'}`,
                        ],
                      },
                      {
                        title: `Uploaded Documents (${draft.documents.length})`,
                        targetStep: 5,
                        lines:
                          draft.documents.length > 0
                            ? draft.documents.map(
                                (d) => `${d.label}: ${d.fileName} (${d.requirement})`,
                              )
                            : ['No documents attached'],
                      },
                    ].map((block) => (
                      <div
                        key={block.title}
                        className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                            {block.title}
                          </h3>
                          <button
                            type="button"
                            onClick={() => setStep(block.targetStep)}
                            className="cursor-pointer text-xs font-semibold text-[#0B1F56] hover:text-[#1D4ED8] hover:underline"
                          >
                            Edit
                          </button>
                        </div>
                        <div className="mt-2 space-y-1 text-xs text-[#0F172A]">
                          {block.lines.map((l) => (
                            <p key={l}>{l}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FBFF] p-4 text-xs font-medium text-[#0B1F56]">
                    <input
                      type="checkbox"
                      checked={draft.confirmedReview}
                      onChange={(e) =>
                        updateDraft({ confirmedReview: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#1D4ED8]"
                    />
                    <span>
                      I confirm that all personal, educational, marks, and uploaded
                      document details above are accurate and complete.
                    </span>
                  </label>
                </>
              )}

              {/* STEP 7 — PAYMENT PROOF SUBMISSION */}
              {step === 7 && (
                <>
                  <div>
                    <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
                      Step 7 — Application Fee &amp; Payment Proof
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Send the fee to our official account and enter your Transaction ID,
                      Mobile Number, Account Title, and Screenshot below.
                    </p>
                  </div>

                  {!feeRequired ? (
                    <div className="space-y-3 rounded-2xl border border-[#16A34A]/35 bg-[#16A34A]/10 p-5 text-center">
                      <CheckCircle2 className="mx-auto h-9 w-9 text-[#16A34A]" />
                      <h3 className="text-base font-extrabold text-[#0B1F56]">
                        No Fee Required
                      </h3>
                      <p className="text-xs text-[#334155]">
                        <strong>{scholarship?.title}</strong> has no processing fee.
                        Tap below to submit your application.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="space-y-2 rounded-2xl border border-[#DCE7F9] bg-[#F8FBFF] p-4 text-sm">
                        <div className="flex justify-between gap-2">
                          <span className="text-[#64748B]">Program</span>
                          <span className="text-right font-bold text-[#0B1F56]">
                            {scholarship?.title}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#64748B]">Application Fee</span>
                          <span className="font-extrabold text-[#1D4ED8]">
                            PKR {feeAmount}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#64748B]">Verification</span>
                          <Badge variant="yellow">Admin Verified After Submit</Badge>
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#FFC928]/60 bg-[#FFC928]/15 p-3.5 text-xs leading-relaxed text-[#0B1F56]">
                        {adminSettings.globalPaymentInstructions}
                      </div>

                      <Select
                        label="Payment Method Used *"
                        value={draft.paymentMethod}
                        onChange={(e) =>
                          updateDraft({ paymentMethod: e.target.value })
                        }
                        options={enabledPaymentMethods.map((m) => ({
                          label: m.name,
                          value: m.name,
                        }))}
                      />

                      {selectedPaymentMethodObj && (
                        <div className="space-y-2 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 text-xs">
                          <p className="font-bold text-[#0B1F56]">
                            <CreditCard className="mr-1.5 inline h-4 w-4 text-[#1D4ED8]" />
                            Send PKR {feeAmount} to {selectedPaymentMethodObj.name}
                          </p>
                          <p className="text-[#334155]">
                            Account Title:{' '}
                            <strong className="text-[#0B1F56]">
                              {selectedPaymentMethodObj.accountTitle}
                            </strong>
                          </p>
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F8FAFC] px-3 py-2">
                            <span className="text-[#334155]">
                              Account / Number:{' '}
                              <strong className="font-mono text-sm text-[#0B1F56]">
                                {selectedPaymentMethodObj.accountNumber}
                              </strong>
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(
                                  selectedPaymentMethodObj.accountNumber,
                                  'Account Number',
                                )
                              }
                              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-[11px] font-bold text-[#1D4ED8] hover:border-[#1D4ED8]"
                            >
                              {copiedText === 'Account Number' ? (
                                <>
                                  <Check className="h-3 w-3 text-[#16A34A]" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                          <p className="text-[#64748B]">
                            {selectedPaymentMethodObj.instructions}
                          </p>
                        </div>
                      )}

                      {/* Required Student Payment Proof Fields */}
                      <div className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                          Your Payment Details
                        </p>

                        <Input
                          label="Transaction ID (TID / Reference Number) *"
                          placeholder="e.g., 34892019283 or EP-98234120"
                          value={draft.transactionRef}
                          onChange={(e) =>
                            updateDraft({ transactionRef: e.target.value })
                          }
                        />

                        <div className="grid gap-4 sm:grid-cols-2">
                          <Input
                            label="Sender Mobile Number *"
                            type="tel"
                            placeholder="03XX-XXXXXXX"
                            hint="Number you sent payment from"
                            value={draft.senderPhone}
                            onChange={(e) =>
                              updateDraft({ senderPhone: e.target.value })
                            }
                          />
                          <Input
                            label="Sender Account Title *"
                            placeholder="e.g., Tariq Mahmood"
                            hint="Name on your Easypaisa/JazzCash/Bank account"
                            value={draft.senderAccountTitle}
                            onChange={(e) =>
                              updateDraft({ senderAccountTitle: e.target.value })
                            }
                          />
                        </div>

                        <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <p className="text-sm font-bold text-[#0B1F56]">
                                Upload Payment Screenshot *
                              </p>
                              <p className="text-xs text-[#64748B]">
                                {draft.paymentProofName
                                  ? `Attached: ${draft.paymentProofName}`
                                  : 'Attach clear screenshot showing TID & amount'}
                              </p>
                            </div>
                            <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#1D4ED8] px-4 text-xs font-semibold text-white shadow-xs">
                              <Upload className="h-3.5 w-3.5" />
                              <span>
                                {draft.paymentProofName
                                  ? 'Replace Screenshot'
                                  : 'Upload Screenshot'}
                              </span>
                              <input
                                type="file"
                                accept="image/*,.pdf"
                                onChange={handlePaymentProofUpload}
                                className="hidden"
                              />
                            </label>
                          </div>

                          {draft.paymentProofName && (
                            <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white p-2.5">
                              {paymentThumbUrl ? (
                                <img
                                  src={paymentThumbUrl}
                                  alt="Payment screenshot preview"
                                  className="h-16 w-16 rounded-lg border border-[#E2E8F0] object-cover"
                                />
                              ) : (
                                <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#1D4ED8]">
                                  <FileText className="h-6 w-6" />
                                </div>
                              )}
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-bold text-[#0B1F56]">
                                  {draft.paymentProofName}
                                </p>
                                <button
                                  type="button"
                                  onClick={() =>
                                    void openPreview(
                                      draft.paymentProofName,
                                      draft.paymentProofPreviewUrl,
                                    )
                                  }
                                  className="mt-1 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
                                >
                                  <Eye className="h-3.5 w-3.5" />
                                  <span>View Full Screenshot</span>
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* STEP 8 — FINAL CONFIRMATION PAGE */}
              {step === 8 && submittedRecord && (
                <div className="space-y-5 py-2 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#16A34A]/15 text-[#16A34A]">
                    <ShieldCheck className="h-9 w-9" />
                  </div>
                  <div>
                    <Badge variant="success">Payment &amp; Form Submitted</Badge>
                    <h2 className="mt-3 font-[var(--font-heading)] text-2xl font-bold text-[#0B1F56]">
                      Application Confirmed
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      Your scholarship application and payment details have been saved.
                      Admin will verify your payment proof and review your application.
                    </p>
                  </div>

                  <div className="space-y-2.5 rounded-2xl border border-[#DCE7F9] bg-[#F8FBFF] p-5 text-left text-sm">
                    <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
                      <span className="text-xs font-semibold text-[#64748B]">
                        Reference Number
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-base font-extrabold text-[#1D4ED8]">
                          {submittedRecord.referenceNumber}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              submittedRecord.referenceNumber,
                              'Reference Number',
                            )
                          }
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-[11px] font-bold text-[#0B1F56]"
                        >
                          {copiedText === 'Reference Number' ? (
                            <Check className="h-3 w-3 text-[#16A34A]" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                          <span>
                            {copiedText === 'Reference Number' ? 'Copied' : 'Copy'}
                          </span>
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between gap-2 text-xs sm:text-sm">
                      <span className="text-[#64748B]">Applicant</span>
                      <span className="font-bold text-[#0B1F56]">
                        {submittedRecord.personal.fullName} (
                        {CLASS_DISPLAY[submittedRecord.education.currentClass]})
                      </span>
                    </div>
                    <div className="flex justify-between gap-2 text-xs sm:text-sm">
                      <span className="text-[#64748B]">Marks &amp; %</span>
                      <span className="font-bold text-[#0B1F56]">
                        {submittedRecord.academic.obtainedMarks}/
                        {submittedRecord.academic.totalMarks} (
                        {submittedRecord.academic.percentage}%)
                      </span>
                    </div>
                    {submittedRecord.payment.required && (
                      <>
                        <div className="flex justify-between gap-2 text-xs sm:text-sm">
                          <span className="text-[#64748B]">TID &amp; Method</span>
                          <span className="font-mono font-bold text-[#0B1F56]">
                            {submittedRecord.payment.method} ·{' '}
                            {submittedRecord.payment.transactionRef}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2 text-xs sm:text-sm">
                          <span className="text-[#64748B]">Sender Title &amp; Mobile</span>
                          <span className="text-right font-semibold text-[#0B1F56]">
                            {submittedRecord.payment.senderAccountTitle} (
                            {submittedRecord.payment.senderPhone})
                          </span>
                        </div>
                      </>
                    )}
                    <div className="flex justify-between gap-2 text-xs sm:text-sm">
                      <span className="text-[#64748B]">Payment Status</span>
                      <Badge
                        variant={
                          submittedRecord.payment.status === 'Paid'
                            ? 'success'
                            : 'yellow'
                        }
                      >
                        {submittedRecord.payment.status}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-1 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 text-left text-xs text-[#334155]">
                    <p className="font-bold text-[#0B1F56]">How to Check Approval</p>
                    <p>
                      Save your reference number{' '}
                      <strong>{submittedRecord.referenceNumber}</strong>. Visit the{' '}
                      <strong>Check Status</strong> page anytime with your Reference
                      Number and Phone Number to see whether your payment and
                      scholarship are approved.
                    </p>
                    <p className="pt-1 text-[#64748B]">
                      Helpline: {adminSettings.contactPhone} ·{' '}
                      {adminSettings.contactEmail}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-center">
                    <Link to="/status" className="w-full sm:w-auto">
                      <Button className="w-full sm:w-auto">
                        Check Approval Status
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      className="w-full sm:w-auto"
                      leftIcon={<UserPlus className="h-4 w-4" />}
                      onClick={handleStartAnotherProfile}
                    >
                      Fill Another Profile
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {step < 8 && (
            <div className="mt-8 hidden items-center justify-between border-t border-[#E2E8F0] pt-5 sm:flex">
              <Button
                variant="outline"
                disabled={step === 1 || isSubmitting}
                onClick={() => {
                  setStepError(null);
                  setStep(Math.max(1, step - 1));
                }}
                leftIcon={<ArrowLeft className="h-4 w-4" />}
              >
                Back
              </Button>
              <Button
                variant={step === 7 ? 'accent' : 'primary'}
                isLoading={isSubmitting}
                onClick={() => void validateAndNext()}
                rightIcon={
                  step === 7 ? (
                    <Send className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )
                }
              >
                {step === 7 ? 'Submit Payment & Application' : 'Continue'}
              </Button>
            </div>
          )}
        </Card>
      </section>

      {/* Mobile Sticky Bottom Action Bar */}
      {step < 8 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E2E8F0] bg-[#FFFFFF]/95 p-3 shadow-[0_-8px_24px_-12px_rgba(11,31,86,0.12)] backdrop-blur-md sm:hidden">
          <div className="mx-auto flex max-w-2xl items-center gap-3">
            <Button
              variant="outline"
              className="flex-1"
              disabled={step === 1 || isSubmitting}
              onClick={() => {
                setStepError(null);
                setStep(Math.max(1, step - 1));
              }}
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Back
            </Button>
            <Button
              variant={step === 7 ? 'accent' : 'primary'}
              className="flex-[1.7]"
              isLoading={isSubmitting}
              onClick={() => void validateAndNext()}
              rightIcon={
                step === 7 ? (
                  <Send className="h-4 w-4" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )
              }
            >
              {step === 7 ? 'Submit Application' : 'Continue'}
            </Button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmNewProfile}
        onClose={() => setConfirmNewProfile(false)}
        onConfirm={handleStartAnotherProfile}
        title="Fill another profile?"
        description="This will clear the currently saved draft fields so you can start a brand new scholarship application for another student."
        confirmLabel="Start New Form"
      />

      <Modal
        open={previewFile !== null}
        onClose={() => setPreviewFile(null)}
        title={previewFile?.name}
        size="md"
      >
        {previewFile &&
          (previewFile.url ? (
            previewFile.type?.includes('pdf') ||
            previewFile.name.toLowerCase().endsWith('.pdf') ? (
              <div className="space-y-3 text-center">
                <iframe
                  src={previewFile.url}
                  title={previewFile.name}
                  className="h-80 w-full rounded-xl border border-[#E2E8F0]"
                />
              </div>
            ) : (
              <img
                src={previewFile.url}
                alt={previewFile.name}
                className="max-h-96 w-full rounded-xl object-contain"
              />
            )
          ) : (
            <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center">
              <FileText className="mx-auto h-10 w-10 text-[#1D4ED8]" />
              <p className="mt-2 text-sm font-bold text-[#0B1F56]">
                {previewFile.name}
              </p>
              <p className="text-xs text-[#64748B]">
                File attached ({previewFile.type ?? 'Document'})
              </p>
            </div>
          ))}
      </Modal>
    </PublicLayout>
  );
}
