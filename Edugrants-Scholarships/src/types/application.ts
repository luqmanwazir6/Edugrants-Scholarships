import type { ClassLevel, DocumentCategory } from './scholarship';

export type ApplicationStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Documents Required'
  | 'Verified'
  | 'Approved'
  | 'Rejected';

export type PaymentStatus =
  | 'Unpaid'
  | 'Pending Verification'
  | 'Paid'
  | 'Rejected'
  | 'Refund';

export type DocumentVerificationStatus =
  | 'Uploaded'
  | 'Pending'
  | 'Verified'
  | 'Rejected';

export interface UploadedApplicationDoc {
  id: string;
  category: DocumentCategory;
  label: string;
  requirement: 'Required' | 'Optional';
  fileName: string;
  fileSize: string;
  fileType: string;
  previewUrl?: string;
  status: DocumentVerificationStatus;
  rejectionReason?: string;
}

export interface ApplicationDraft {
  scholarshipId: string;
  // Step 1: Personal
  fullName: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Prefer not to say' | '';
  phone: string;
  email: string;
  address: string;
  area: string;
  guardianName: string;
  guardianPhone: string;
  // Step 2: Educational Class & Matric History
  matricInstitutionName: string;
  currentClass: ClassLevel;
  academicSession: string;
  board: string;
  rollNumber: string;
  // Step 3: Academic
  previousExam: string;
  previousClass: string;
  totalMarks: string;
  obtainedMarks: string;
  grade: string;
  academicYear: string;
  marksheetFileName: string;
  marksheetPreviewUrl?: string;
  // Step 4: Support
  familyIncomeRange: string;
  guardianOccupation: string;
  dependentsCount: string;
  financialSupportNeed: string;
  // Step 5: Documents
  documents: UploadedApplicationDoc[];
  // Step 6: Review
  confirmedReview: boolean;
  // Step 7: Payment
  paymentMethod: string;
  transactionRef: string;
  senderPhone: string;
  senderAccountTitle: string;
  paymentProofName: string;
  paymentProofPreviewUrl?: string;
}

export interface SubmittedApplication {
  id: string;
  referenceNumber: string;
  scholarshipId: string;
  scholarshipTitle: string;
  status: ApplicationStatus;
  submittedAt: string;
  personal: {
    fullName: string;
    dateOfBirth: string;
    gender: string;
    phone: string;
    email: string;
    address: string;
    area: string;
    guardianName: string;
    guardianPhone: string;
  };
  education: {
    matricInstitutionName: string;
    currentClass: ClassLevel;
    academicSession: string;
    board: string;
    rollNumber: string;
  };
  academic: {
    previousExam: string;
    previousClass: string;
    totalMarks: number;
    obtainedMarks: number;
    percentage: number;
    grade: string;
    academicYear: string;
    marksheetFileName: string;
    marksheetPreviewUrl?: string;
  };
  support: {
    familyIncomeRange: string;
    guardianOccupation: string;
    dependentsCount: string;
    financialSupportNeed: string;
  };
  documents: UploadedApplicationDoc[];
  payment: {
    required: boolean;
    amountPkr: number;
    method: string;
    transactionRef: string;
    senderPhone: string;
    senderAccountTitle: string;
    proofFileName?: string;
    proofPreviewUrl?: string;
    status: PaymentStatus;
    rejectionReason?: string;
  };
  internalNotes: string;
  missingInfoMessage?: string;
  history: Array<{ id: string; action: string; date: string; by: string }>;
}
