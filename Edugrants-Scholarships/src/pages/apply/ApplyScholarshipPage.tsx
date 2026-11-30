import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  Eye,
  FileText,
  PlusCircle,
  Search,
  Send,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { useAppStore } from '@/store/useAppStore';
import type { SubmittedApplication, UploadedApplicationDoc } from '@/types/application';
import type {
  ClassLevel,
  DocumentCategory,
  InstitutionType,
  ScholarshipDocumentRequirement,
} from '@/types/scholarship';
import { cn } from '@/utils/cn';
import { calculatePercentage } from '@/utils/marks';

const STEP_LABELS = [
  'Personal Info',
  'School / College',
  'Academic & Marks',
  'Support Info',
  'Documents',
  'Review',
  'Payment',
  'Confirmation',
];

export function ApplyScholarshipPage() {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [stepError, setStepError] = useState<string | null>(null);
  const [instSearch, setInstSearch] = useState('');
  const [reqModalOpen, setReqModalOpen] = useState(false);
  const [reqInstName, setReqInstName] = useState('');
  const [reqInstType, setReqInstType] = useState<InstitutionType>('Government School');
  const [reqInstArea, setReqInstArea] = useState('');
  const [previewFile, setPreviewFile] = useState<{
    name: string;
    url?: string;
    type?: string;
  } | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedApplication | null>(
    null,
  );

  const scholarships = useAppStore((s) => s.scholarships);
  const institutions = useAppStore((s) => s.institutions);
  const adminSettings = useAppStore((s) => s.adminSettings);
  const draft = useAppStore((s) => s.applicationDraft);
  const updateDraft = useAppStore((s) => s.updateDraft);
  const resetDraft = useAppStore((s) => s.resetDraft);
  const submitApplication = useAppStore((s) => s.submitApplication);
  const requestInstitution = useAppStore((s) => s.requestInstitution);

  // Respect optional ?class=Class%209 query param from Homepage class cards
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

  const filteredInstitutions = useMemo(() => {
    const q = instSearch.trim().toLowerCase();
    return institutions.filter(
      (inst) =>
        !q ||
        inst.name.toLowerCase().includes(q) ||
        inst.area.toLowerCase().includes(q) ||
        inst.type.toLowerCase().includes(q),
    );
  }, [institutions, instSearch]);

  const enabledPaymentMethods = adminSettings.paymentMethods.filter((m) => m.enabled);
  const selectedPaymentMethodObj =
    enabledPaymentMethods.find((m) => m.name === draft.paymentMethod) ??
    enabledPaymentMethods[0];

  const feeRequired = Boolean(scholarship?.paymentRequired && scholarship.applicationFeePkr > 0);
  const feeAmount = scholarship?.applicationFeePkr ?? 0;

  const validateAndNext = () => {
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
      if (!draft.schoolOrCollege.trim() || !draft.currentClass || !draft.board.trim()) {
        setStepError(
          'Please select your School or College in D.I. Khan, Current Class (9–12), and Board.',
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
        setStepError('Please check the confirmation box after reviewing your application.');
        return;
      }
    }

    if (step === 7) {
      if (feeRequired && (!draft.transactionRef.trim() || !draft.paymentProofName)) {
        setStepError(
          'Please enter your Transaction / Reference Number and upload payment proof (or switch to a no-fee scholarship).',
        );
        return;
      }
      const created = submitApplication();
      setSubmittedRecord(created);
      setStep(8);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setStep((s) => Math.min(8, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarksheetUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = file.type.startsWith('image/')
      ? URL.createObjectURL(file)
      : undefined;
    updateDraft({
      marksheetFileName: file.name,
      marksheetPreviewUrl: previewUrl,
    });
    e.target.value = '';
  };

  const handleDocUpload = (
    req: ScholarshipDocumentRequirement,
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const fileSize =
      sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
    const previewUrl = file.type.startsWith('image/')
      ? URL.createObjectURL(file)
      : undefined;

    const newDoc: UploadedApplicationDoc = {
      id: `up-${Date.now()}`,
      category: req.category,
      label: req.label,
      requirement: req.requirement,
      fileName: file.name,
      fileSize,
      fileType: file.type || 'application/pdf',
      previewUrl,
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

  const handlePaymentProofUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = file.type.startsWith('image/')
      ? URL.createObjectURL(file)
      : undefined;
    updateDraft({
      paymentProofName: file.name,
      paymentProofPreviewUrl: previewUrl,
    });
    e.target.value = '';
  };

  const handleRequestInstitution = () => {
    if (!reqInstName.trim() || !reqInstArea.trim()) return;
    requestInstitution({
      institutionName: reqInstName.trim(),
      type: reqInstType,
      area: reqInstArea.trim(),
      requestedBy: draft.fullName || 'Student Applicant',
    });
    updateDraft({
      schoolOrCollege: `${reqInstName.trim()} (Pending Verification)`,
      institutionType: reqInstType,
    });
    setReqInstName('');
    setReqInstArea('');
    setReqModalOpen(false);
  };

  return (
    <PublicLayout>
      {/* Compact Blue App Header */}
      <section className="bg-gradient-to-r from-[#2F80ED] via-[#5BA6EE] to-[#69B3F0] pb-10 pt-8 text-white">
        <div className="mx-auto max-w-2xl px-4">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
              Step {step} of 8 · {STEP_LABELS[step - 1]}
            </span>
            <span className="text-xs font-semibold text-white/90">
              {Math.round((step / 8) * 100)}% Complete
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            Scholarship Application
          </h1>

          {/* Smooth Progress Bar */}
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/25">
            <motion.div
              className="h-full rounded-full bg-[#FFC928]"
              initial={false}
              animate={{ width: `${(step / 8) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Clickable Step Dots */}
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
                    'h-1.5 rounded-full transition-all',
                    isCurrent
                      ? 'bg-[#FFC928]'
                      : isDone
                        ? 'cursor-pointer bg-white'
                        : 'bg-white/30',
                  )}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Mobile-First Single-Column Wizard Card */}
      <section className="mx-auto -mt-5 max-w-2xl px-4 pb-28 sm:pb-14">
        <Card padding="lg" className="shadow-[0_20px_50px_-15px_rgba(20,33,61,0.12)]">
          {/* Program Selector on Step 1 */}
          {step === 1 && (
            <div className="mb-6 rounded-2xl border border-[#69B3F0]/40 bg-[#F5F9FF] p-4">
              <Select
                label="Select Scholarship Program (D.I. Khan Classes 9–12)"
                value={draft.scholarshipId}
                onChange={(e) =>
                  updateDraft({ scholarshipId: e.target.value, documents: [] })
                }
                options={scholarships.map((s) => ({
                  label: `${s.title} (${s.classLevels.join(', ')})`,
                  value: s.id,
                }))}
              />
              {scholarship && (
                <div className="mt-2.5 flex flex-wrap gap-2 text-xs text-[#64748B]">
                  <Badge variant="blue">{scholarship.scholarshipType}</Badge>
                  <Badge variant="sky">Min {scholarship.minPercentage}%</Badge>
                  <Badge variant={scholarship.paymentRequired ? 'yellow' : 'success'}>
                    {scholarship.paymentRequired && scholarship.applicationFeePkr > 0
                      ? `Fee: PKR ${scholarship.applicationFeePkr}`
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
                    <h2 className="text-lg font-extrabold text-[#14213D]">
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
                      label="Gender (where relevant)"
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
                      label="Phone Number *"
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
                      label="Guardian / Parent Name *"
                      placeholder="e.g., Tariq Mahmood"
                      value={draft.guardianName}
                      onChange={(e) => updateDraft({ guardianName: e.target.value })}
                    />
                    <Input
                      label="Guardian Phone Number *"
                      placeholder="03XX-XXXXXXX"
                      value={draft.guardianPhone}
                      onChange={(e) => updateDraft({ guardianPhone: e.target.value })}
                    />
                  </div>
                </>
              )}

              {/* STEP 2 — SCHOOL OR COLLEGE INFORMATION */}
              {step === 2 && (
                <>
                  <div>
                    <h2 className="text-lg font-extrabold text-[#14213D]">
                      Step 2 — School or College Information
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Search and pick your D.I. Khan institution (Classes 9–12 only).
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#14213D]">
                      Search School or College in D.I. Khan *
                    </label>
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                      <input
                        type="text"
                        value={instSearch}
                        onChange={(e) => setInstSearch(e.target.value)}
                        placeholder="Type school/college name or area..."
                        className="h-11 w-full rounded-xl border border-[#E5EAF2] bg-white pl-10 pr-4 text-sm text-[#14213D] focus:border-[#2F80ED] focus:outline-none focus:ring-4 focus:ring-[#2F80ED]/15"
                      />
                    </div>

                    <div className="max-h-44 space-y-1.5 overflow-y-auto rounded-xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-2">
                      {filteredInstitutions.map((inst) => {
                        const selected = draft.schoolOrCollege === inst.name;
                        return (
                          <button
                            key={inst.id}
                            type="button"
                            onClick={() =>
                              updateDraft({
                                schoolOrCollege: inst.name,
                                institutionType: inst.type,
                              })
                            }
                            className={cn(
                              'flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs transition',
                              selected
                                ? 'bg-[#2F80ED] text-white shadow-xs'
                                : 'bg-white text-[#14213D] hover:bg-[#F5F9FF]',
                            )}
                          >
                            <div className="min-w-0">
                              <p className="truncate font-bold">{inst.name}</p>
                              <p
                                className={cn(
                                  'truncate text-[11px]',
                                  selected ? 'text-white/85' : 'text-[#64748B]',
                                )}
                              >
                                {inst.type} · {inst.area}
                              </p>
                            </div>
                            <Building2 className="h-4 w-4 shrink-0" />
                          </button>
                        );
                      })}
                      {filteredInstitutions.length === 0 && (
                        <p className="py-3 text-center text-xs text-[#64748B]">
                          No matching institution found.
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setReqModalOpen(true)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#2F80ED] hover:underline"
                    >
                      <PlusCircle className="h-3.5 w-3.5" />
                      <span>Missing your school or college? Request to add it</span>
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Select
                      label="Current Class (9–12 only) *"
                      value={draft.currentClass}
                      onChange={(e) =>
                        updateDraft({ currentClass: e.target.value as ClassLevel })
                      }
                      options={[
                        { label: 'Class 9', value: 'Class 9' },
                        { label: 'Class 10', value: 'Class 10' },
                        { label: 'Class 11', value: 'Class 11' },
                        { label: 'Class 12', value: 'Class 12' },
                      ]}
                    />
                    <Input
                      label="Institution Type"
                      value={draft.institutionType}
                      onChange={(e) =>
                        updateDraft({ institutionType: e.target.value })
                      }
                    />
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
                    label="Roll Number (if relevant)"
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
                    <h2 className="text-lg font-extrabold text-[#14213D]">
                      Step 3 — Academic Information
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
                        { label: 'Class 10', value: 'Class 10' },
                        { label: 'Class 11', value: 'Class 11' },
                      ]}
                    />
                    <Input
                      label="Total Marks *"
                      type="number"
                      placeholder="1100"
                      value={draft.totalMarks}
                      onChange={(e) => updateDraft({ totalMarks: e.target.value })}
                    />
                    <Input
                      label="Obtained Marks *"
                      type="number"
                      placeholder="850"
                      value={draft.obtainedMarks}
                      onChange={(e) =>
                        updateDraft({ obtainedMarks: e.target.value })
                      }
                    />
                  </div>

                  {/* Auto-calculated Percentage Display */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2F80ED]/25 bg-[#F5F9FF] p-4">
                    <div>
                      <p className="text-xs font-semibold text-[#64748B]">
                        Auto-Calculated Percentage
                      </p>
                      <p className="text-2xl font-extrabold text-[#2F80ED]">
                        {livePercentage}%
                      </p>
                    </div>
                    {scholarship && (
                      <div className="text-right text-xs">
                        <p className="text-[#64748B]">
                          Program Minimum: <strong>{scholarship.minPercentage}%</strong>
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
                      label="Grade (where applicable)"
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

                  {/* Upload Marksheet */}
                  <div className="rounded-2xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-[#14213D]">
                          Upload Previous Marksheet (Demo)
                        </p>
                        <p className="text-xs text-[#64748B]">
                          {draft.marksheetFileName
                            ? `Uploaded: ${draft.marksheetFileName}`
                            : 'Optional here or attach in Step 5 Documents'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {draft.marksheetFileName && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              setPreviewFile({
                                name: draft.marksheetFileName,
                                url: draft.marksheetPreviewUrl,
                              })
                            }
                            leftIcon={<Eye className="h-3.5 w-3.5" />}
                          >
                            Preview
                          </Button>
                        )}
                        <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#2F80ED] px-4 text-xs font-semibold text-white">
                          <Upload className="h-3.5 w-3.5" />
                          <span>
                            {draft.marksheetFileName ? 'Replace' : 'Upload File'}
                          </span>
                          <input
                            type="file"
                            accept=".pdf,.png,.jpg,.jpeg"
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
                    <h2 className="text-lg font-extrabold text-[#14213D]">
                      Step 4 — Support Information
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Fields shown below depend on your selected scholarship program.
                    </p>
                  </div>

                  {!scholarship?.collectSupportInfo && (
                    <div className="rounded-2xl border border-[#16A34A]/30 bg-[#16A34A]/10 p-4 text-xs font-medium text-[#16A34A]">
                      Financial support details are optional for{' '}
                      <strong>{scholarship?.title}</strong> (Merit-based). You may
                      skip or add optional notes below.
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
                        { label: 'Under PKR 25,000 / month', value: 'Under PKR 25,000 / month' },
                        { label: 'PKR 25,000 – 45,000 / month', value: 'PKR 25,000 – 45,000 / month' },
                        { label: 'PKR 45,000 – 75,000 / month', value: 'PKR 45,000 – 75,000 / month' },
                        { label: 'Above PKR 75,000 / month', value: 'Above PKR 75,000 / month' },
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
                    <h2 className="text-lg font-extrabold text-[#14213D]">
                      Step 5 — Documents Upload (Demo)
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Configured dynamically for <strong>{scholarship.title}</strong>.
                      Only upload what is listed below.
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
                          className="rounded-2xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-4"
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
                                {uploaded ? 'Uploaded' : 'Not Uploaded'}
                              </Badge>
                            </div>
                          </div>

                          <p className="mt-2 text-sm font-bold text-[#14213D]">
                            {req.label}
                          </p>
                          {req.note && (
                            <p className="text-xs text-[#64748B]">{req.note}</p>
                          )}

                          {uploaded && (
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5EAF2] bg-white px-3 py-2 text-xs">
                              <span className="flex items-center gap-2 font-medium text-[#14213D]">
                                <FileText className="h-4 w-4 text-[#2F80ED]" />
                                {uploaded.fileName} ({uploaded.fileSize})
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setPreviewFile({
                                      name: uploaded.fileName,
                                      url: uploaded.previewUrl,
                                      type: uploaded.fileType,
                                    })
                                  }
                                  className="cursor-pointer rounded-lg px-2 py-1 font-semibold text-[#2F80ED] hover:bg-[#F5F9FF]"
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
                            <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#E5EAF2] bg-white px-4 text-xs font-semibold text-[#14213D] shadow-2xs transition hover:border-[#2F80ED]">
                              <Upload className="h-3.5 w-3.5 text-[#2F80ED]" />
                              <span>{uploaded ? 'Replace File' : 'Upload File'}</span>
                              <input
                                type="file"
                                accept=".pdf,.png,.jpg,.jpeg"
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
                    <h2 className="text-lg font-extrabold text-[#14213D]">
                      Step 6 — Review Application
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Review every section carefully. Tap Edit on any section to
                      make changes.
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
                        title: 'Institution & Class',
                        targetStep: 2,
                        lines: [
                          `${draft.currentClass} · ${draft.schoolOrCollege}`,
                          `${draft.board} · Session: ${draft.academicSession}`,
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
                        className="rounded-2xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-[#2F80ED]">
                            {block.title}
                          </h3>
                          <button
                            type="button"
                            onClick={() => setStep(block.targetStep)}
                            className="cursor-pointer text-xs font-semibold text-[#14213D] hover:text-[#2F80ED] hover:underline"
                          >
                            Edit
                          </button>
                        </div>
                        <div className="mt-2 space-y-1 text-xs text-[#14213D]">
                          {block.lines.map((l) => (
                            <p key={l}>{l}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#2F80ED]/30 bg-[#F5F9FF] p-4 text-xs font-medium text-[#14213D]">
                    <input
                      type="checkbox"
                      checked={draft.confirmedReview}
                      onChange={(e) =>
                        updateDraft({ confirmedReview: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#2F80ED]"
                    />
                    <span>
                      I confirm that I have reviewed my personal, academic, marks,
                      and document information above before proceeding.
                    </span>
                  </label>
                </>
              )}

              {/* STEP 7 — PAYMENT */}
              {step === 7 && (
                <>
                  <div>
                    <h2 className="text-lg font-extrabold text-[#14213D]">
                      Step 7 — Application Payment (Demo)
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Fee rules and payment instructions are configurable by Admin.
                    </p>
                  </div>

                  {!feeRequired ? (
                    <div className="space-y-3 rounded-2xl border border-[#16A34A]/35 bg-[#16A34A]/10 p-5 text-center">
                      <CheckCircle2 className="mx-auto h-9 w-9 text-[#16A34A]" />
                      <h3 className="text-base font-extrabold text-[#14213D]">
                        No Payment Required
                      </h3>
                      <p className="text-xs text-[#64748B]">
                        <strong>{scholarship?.title}</strong> does not require an
                        application fee. Click below to submit your demo application.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Payment Summary */}
                      <div className="rounded-2xl border border-[#E5EAF2] bg-[#F5F9FF] p-4 space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-[#64748B]">Scholarship</span>
                          <span className="font-bold text-[#14213D] text-right">
                            {scholarship?.title}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#64748B]">Application Fee</span>
                          <span className="font-extrabold text-[#2F80ED]">
                            PKR {feeAmount}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#64748B]">Payment Status</span>
                          <Badge variant="yellow">Pending Verification (Demo)</Badge>
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#FFC928]/60 bg-[#FFC928]/15 p-3.5 text-xs text-[#14213D]">
                        {adminSettings.globalPaymentInstructions}
                      </div>

                      <Select
                        label="Select Payment Method *"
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
                        <div className="rounded-2xl border border-[#E5EAF2] bg-white p-4 text-xs space-y-1">
                          <p className="font-bold text-[#14213D]">
                            <CreditCard className="mr-1.5 inline h-4 w-4 text-[#2F80ED]" />
                            {selectedPaymentMethodObj.name} Instructions
                          </p>
                          <p className="text-[#64748B]">
                            Title: <strong>{selectedPaymentMethodObj.accountTitle}</strong>
                          </p>
                          <p className="text-[#64748B]">
                            Account / Number:{' '}
                            <strong className="text-[#14213D]">
                              {selectedPaymentMethodObj.accountNumber}
                            </strong>
                          </p>
                          <p className="text-[#64748B]">
                            {selectedPaymentMethodObj.instructions}
                          </p>
                        </div>
                      )}

                      <Input
                        label="Transaction / Reference Number (TID) *"
                        placeholder="e.g., EP-98234120"
                        value={draft.transactionRef}
                        onChange={(e) =>
                          updateDraft({ transactionRef: e.target.value })
                        }
                      />

                      <div className="rounded-2xl border border-[#E5EAF2] bg-[#F5F9FF]/60 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="text-sm font-bold text-[#14213D]">
                              Upload Payment Proof *
                            </p>
                            <p className="text-xs text-[#64748B]">
                              {draft.paymentProofName
                                ? `Uploaded: ${draft.paymentProofName}`
                                : 'Attach screenshot or receipt photo (Demo only)'}
                            </p>
                          </div>
                          <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#2F80ED] px-4 text-xs font-semibold text-white">
                            <Upload className="h-3.5 w-3.5" />
                            <span>
                              {draft.paymentProofName ? 'Replace' : 'Upload Proof'}
                            </span>
                            <input
                              type="file"
                              accept=".pdf,.png,.jpg,.jpeg"
                              onChange={handlePaymentProofUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>

                      <p className="text-[11px] text-[#64748B]">
                        Frontend Demo Note: No real money is charged and payment is
                        marked <strong>Pending Verification</strong> until backend &amp;
                        admin confirmation.
                      </p>
                    </div>
                  )}
                </>
              )}

              {/* STEP 8 — APPLICATION SUBMISSION CONFIRMATION */}
              {step === 8 && submittedRecord && (
                <div className="space-y-5 py-2 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#16A34A]/15 text-[#16A34A]">
                    <ShieldCheck className="h-8 w-8" />
                  </div>
                  <div>
                    <Badge variant="yellow">Submission Confirmation (Demo Mode)</Badge>
                    <h2 className="mt-3 text-2xl font-extrabold text-[#14213D]">
                      Application Recorded Successfully
                    </h2>
                    <p className="mt-1 text-xs text-[#64748B]">
                      This is a frontend demonstration submission saved locally for
                      admin review testing.
                    </p>
                  </div>

                  <div className="space-y-2.5 rounded-2xl border border-[#E5EAF2] bg-[#F5F9FF] p-5 text-left text-sm">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#64748B]">Reference Number</span>
                      <span className="font-mono font-extrabold text-[#2F80ED]">
                        {submittedRecord.referenceNumber}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#64748B]">Applicant</span>
                      <span className="font-bold text-[#14213D]">
                        {submittedRecord.personal.fullName} ({submittedRecord.school.currentClass})
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#64748B]">Marks &amp; %</span>
                      <span className="font-bold text-[#14213D]">
                        {submittedRecord.academic.obtainedMarks}/
                        {submittedRecord.academic.totalMarks} (
                        {submittedRecord.academic.percentage}%)
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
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

                  <div className="rounded-2xl border border-[#E5EAF2] bg-white p-4 text-left text-xs text-[#64748B] space-y-1">
                    <p className="font-bold text-[#14213D]">Next Steps &amp; Support</p>
                    <p>
                      Save your reference number{' '}
                      <strong>{submittedRecord.referenceNumber}</strong>. You can
                      check status anytime on the Lookup page using your reference
                      number and phone number.
                    </p>
                    <p>
                      Contact: {adminSettings.contactPhone} ·{' '}
                      {adminSettings.contactEmail}
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <Link to="/status">
                      <Button>Check Status Lookup</Button>
                    </Link>
                    <Button
                      variant="outline"
                      onClick={() => {
                        resetDraft();
                        setSubmittedRecord(null);
                        setStep(1);
                      }}
                    >
                      Start Another Application
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Desktop Action Footer */}
          {step < 8 && (
            <div className="mt-8 hidden items-center justify-between border-t border-[#E5EAF2] pt-5 sm:flex">
              <Button
                variant="outline"
                disabled={step === 1}
                onClick={() => {
                  setStepError(null);
                  setStep((s) => Math.max(1, s - 1));
                }}
                leftIcon={<ArrowLeft className="h-4 w-4" />}
              >
                Back
              </Button>
              <Button
                variant={step === 7 ? 'accent' : 'primary'}
                onClick={validateAndNext}
                rightIcon={
                  step === 7 ? (
                    <Send className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )
                }
              >
                {step === 7 ? 'Submit Demo Application' : 'Continue'}
              </Button>
            </div>
          )}
        </Card>
      </section>

      {/* Mobile Sticky Bottom Action Bar */}
      {step < 8 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E5EAF2] bg-white/95 p-3 backdrop-blur-md sm:hidden">
          <div className="mx-auto flex max-w-2xl items-center gap-3">
            <Button
              variant="outline"
              className="flex-1"
              disabled={step === 1}
              onClick={() => {
                setStepError(null);
                setStep((s) => Math.max(1, s - 1));
              }}
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Back
            </Button>
            <Button
              variant={step === 7 ? 'accent' : 'primary'}
              className="flex-[1.6]"
              onClick={validateAndNext}
              rightIcon={
                step === 7 ? (
                  <Send className="h-4 w-4" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )
              }
            >
              {step === 7 ? 'Submit (Demo)' : 'Continue'}
            </Button>
          </div>
        </div>
      )}

      {/* Missing Institution Request Modal */}
      <Modal
        open={reqModalOpen}
        onClose={() => setReqModalOpen(false)}
        title="Request Missing School / College"
        description="Submitted to Admin directory (Demo flow)."
        size="sm"
      >
        <div className="space-y-4">
          <Input
            label="School / College Name"
            placeholder="e.g., Govt. High School Kirri Khasor"
            value={reqInstName}
            onChange={(e) => setReqInstName(e.target.value)}
          />
          <Select
            label="Institution Type"
            value={reqInstType}
            onChange={(e) => setReqInstType(e.target.value as InstitutionType)}
            options={[
              { label: 'Government School', value: 'Government School' },
              { label: 'Private School', value: 'Private School' },
              { label: 'Government College', value: 'Government College' },
              { label: 'Private College', value: 'Private College' },
              { label: 'Higher Secondary School', value: 'Higher Secondary School' },
              { label: 'Technical / Commerce', value: 'Technical / Commerce' },
            ]}
          />
          <Input
            label="Area in D.I. Khan"
            placeholder="e.g., Paharpur / Paroa / City"
            value={reqInstArea}
            onChange={(e) => setReqInstArea(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setReqModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleRequestInstitution}>Add &amp; Select</Button>
          </div>
        </div>
      </Modal>

      {/* File Preview Modal */}
      <Modal
        open={previewFile !== null}
        onClose={() => setPreviewFile(null)}
        title={previewFile?.name}
        size="md"
      >
        {previewFile && (
          previewFile.url ? (
            <img
              src={previewFile.url}
              alt={previewFile.name}
              className="max-h-80 w-full rounded-xl object-contain"
            />
          ) : (
            <div className="rounded-xl bg-[#F5F9FF] p-8 text-center">
              <FileText className="mx-auto h-10 w-10 text-[#2F80ED]" />
              <p className="mt-2 text-sm font-bold text-[#14213D]">
                {previewFile.name}
              </p>
              <p className="text-xs text-[#64748B]">
                Demo file staged locally ({previewFile.type ?? 'Document'})
              </p>
            </div>
          )
        )}
      </Modal>
    </PublicLayout>
  );
}
