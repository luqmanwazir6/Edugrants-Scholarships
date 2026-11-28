import type { ClassLevel, DocumentCategory, ScholarshipType } from './scholarship';

export type DocumentStatus = 'Uploaded' | 'Pending' | 'Verified' | 'Rejected';

export interface StudentDocument {
  id: string;
  name: string;
  category: DocumentCategory;
  fileSize: string;
  fileType: string;
  previewUrl?: string;
  uploadedAt: string;
  status: DocumentStatus;
  rejectionReason?: string;
}

export interface AcademicRecord {
  id: string;
  classLevel: ClassLevel | 'Class 8';
  academicYear: string;
  board: string;
  rollNumber: string;
  obtainedMarks: number;
  totalMarks: number;
  percentage: number;
  grade: string;
  resultStatus: 'Pass' | 'Awaiting Result';
}

export interface StudentProfile {
  id: string;
  fullName: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Prefer not to say';
  phone: string;
  email: string;
  address: string;
  district: string;
  tehsil: string;
  guardianName: string;
  guardianContact: string;
  guardianOccupation: string;
  dependentsCount: number;
  familyIncomeRange: string;
  monthlyFamilyIncomePkr: number;
  financialSupportNeed: string;
  avatarInitials: string;
  avatarUrl?: string;
  bio: string;

  // Academic Information
  schoolOrCollege: string;
  institutionType: string;
  currentClass: ClassLevel;
  academicSession: string;
  boardOfEducation: string;
  previousClass: string;
  previousExamDetails: string;
  rollNumber: string;
  studyStream: string;
  obtainedMarks: number;
  totalMarks: number;
  grade: string;
  attendancePercent: number;
  isOrphan: boolean;
  isRegularStudent: boolean;
  alreadyReceivingStipend: boolean;
  preferredScholarshipType: ScholarshipType;

  academicHistory: AcademicRecord[];
  documents: StudentDocument[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'deadline' | 'match' | 'status';
}

export interface DemoAuthUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
}
