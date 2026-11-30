export type ClassLevel = 'Class 9' | 'Class 10' | 'Class 11' | 'Class 12';

export type ScholarshipType =
  | 'Merit-based'
  | 'Need-based'
  | 'Merit and need-based'
  | 'Educational fee support'
  | 'Books and educational materials'
  | 'Student support';

export type ScholarshipStatus = 'Open' | 'Closing Soon' | 'Draft' | 'Closed';

export type DocumentCategory =
  | 'Student Photograph'
  | 'B-Form'
  | 'Guardian Document'
  | 'Previous Marksheet'
  | 'School Certificate'
  | 'Income Certificate'
  | 'Other Document';

export interface ScholarshipDocumentRequirement {
  id: string;
  category: DocumentCategory;
  label: string;
  requirement: 'Required' | 'Optional';
  note?: string;
}

export type SupportFieldKey =
  | 'familyIncomeRange'
  | 'guardianOccupation'
  | 'dependentsCount'
  | 'financialSupportNeed';

export interface Scholarship {
  id: string;
  slug: string;
  title: string;
  scholarshipType: ScholarshipType;
  status: ScholarshipStatus;
  institutionScope: string;
  classLevels: ClassLevel[];
  awardAmount: string;
  minPercentage: number;
  deadline: string;
  description: string;
  academicRequirementNote: string;
  financialCriteriaNote: string;
  collectSupportInfo: boolean;
  supportFieldKeys: SupportFieldKey[];
  paymentRequired: boolean;
  applicationFeePkr: number;
  requiredDocuments: ScholarshipDocumentRequirement[];
  isDemoData: boolean;
  createdAt: string;
}

export type InstitutionType =
  | 'Government School'
  | 'Private School'
  | 'Government College'
  | 'Private College'
  | 'Higher Secondary School'
  | 'Technical / Commerce';

export interface InstitutionInfo {
  id: string;
  name: string;
  shortCode: string;
  type: InstitutionType;
  category: 'Boys' | 'Girls' | 'Co-Education' | 'Separate Campuses';
  area: string;
  tehsil: 'D.I. Khan City' | 'Paharpur' | 'Paroa' | 'Kulachi' | 'Daraban';
  classesOffered: ClassLevel[];
  contactInfo: string;
  verifiedEntry: boolean;
  isDemoEntry: boolean;
}

export interface InstitutionRequest {
  id: string;
  institutionName: string;
  type: InstitutionType;
  area: string;
  requestedBy: string;
  status: 'Pending Review' | 'Approved' | 'Declined';
  createdAt: string;
}

export type ScholarshipSortOption =
  | 'deadline-asc'
  | 'deadline-desc'
  | 'min-marks-asc'
  | 'featured'
  | 'title-asc';

export interface ScholarshipQueryParams {
  search?: string;
  classLevel?: string;
  scholarshipType?: string;
  status?: string;
  sortBy?: ScholarshipSortOption;
  page?: number;
  pageSize?: number;
}
