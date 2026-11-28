import type { ApplicationStatus } from './application';
import type { ClassLevel, DocumentCategory } from './scholarship';
import type { DocumentStatus } from './student';

export interface AdminStudentRecord {
  id: string;
  fullName: string;
  guardianName: string;
  email: string;
  phone: string;
  schoolOrCollege: string;
  classLevel: ClassLevel;
  obtainedMarks: number;
  totalMarks: number;
  percentage: number;
  monthlyIncomePkr: number;
  documentsSubmitted: number;
  documentsRequired: number;
  applicationsCount: number;
  profileCompletion: number;
  verificationStatus: 'Verified' | 'Pending Review' | 'Documents Missing';
  joinedAt: string;
}

export interface AdminApplicationReviewItem {
  id: string;
  scholarshipId: string;
  scholarshipTitle: string;
  studentId: string;
  studentName: string;
  guardianName: string;
  classLevel: ClassLevel;
  schoolOrCollege: string;
  obtainedMarks: number;
  totalMarks: number;
  percentage: number;
  monthlyIncomePkr: number;
  status: ApplicationStatus;
  submittedAt: string;
  internalNotes: string;
  requestedDocsMessage?: string;
  documents: Array<{
    id: string;
    name: string;
    category: DocumentCategory;
    status: DocumentStatus;
    rejectionReason?: string;
  }>;
  history: Array<{ id: string; action: string; date: string; by: string }>;
}

export type AwardStatus =
  | 'Approved'
  | 'Pending Distribution'
  | 'Distributed'
  | 'Completed'
  | 'Cancelled';

export interface ScholarshipAwardRecord {
  id: string;
  studentId: string;
  studentName: string;
  classLevel: ClassLevel;
  schoolOrCollege: string;
  scholarshipId: string;
  scholarshipTitle: string;
  benefitType: 'Cash Stipend' | 'Fee Waiver' | 'Books & Materials' | 'Exam Fee Support';
  awardValue: string;
  awardDate: string;
  status: AwardStatus;
  remarks: string;
}

export interface AdminActivity {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
  category: 'scholarship' | 'student' | 'report' | 'award' | 'institution';
}

export interface AdminReportMetric {
  label: string;
  value: number;
  secondaryValue?: number;
}
