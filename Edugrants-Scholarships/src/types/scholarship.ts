export type ClassLevel = 'Class 9' | 'Class 10' | 'Class 11' | 'Class 12';

export type ScholarshipType =
  | 'Merit-based'
  | 'Need-based'
  | 'Merit and need-based'
  | 'Educational fee support'
  | 'Books and educational materials'
  | 'Student support';

export type ScholarshipStatus = 'Open' | 'Closing Soon' | 'Draft' | 'Closed';

export type EligibilityGroup =
  | 'Merit-Based (High Marks)'
  | 'Need-Based / Low Income'
  | 'Orphan / Special Support'
  | 'Science & Tech Track'
  | 'Girls Education Support'
  | 'BISE D.I. Khan Regular';

export type DocumentCategory =
  | 'Student Photograph'
  | 'Student B-Form / ID'
  | 'Parent / Guardian ID'
  | 'Previous Exam Marksheet'
  | 'Current Exam Marksheet'
  | 'School / College Certificate'
  | 'Bonafide Certificate'
  | 'Fee Certificate'
  | 'Income Certificate'
  | 'Financial Assistance Document'
  | 'Orphan / Special Certificate';

export interface ScholarshipDocumentRequirement {
  id: string;
  category: DocumentCategory;
  label: string;
  requirement: 'Required' | 'Optional';
  note?: string;
}

export interface Scholarship {
  id: string;
  slug: string;
  title: string;
  scholarshipType: ScholarshipType;
  status: ScholarshipStatus;
  institutionScope: string;
  institutionCategory:
    | 'All D.I. Khan Institutions'
    | 'Government Schools & Colleges'
    | 'Private & Semi-Govt Institutions'
    | 'Girls Institutions'
    | 'Selected Institutions';
  eligibleInstitutions: string[];
  tehsil: string;
  classLevels: ClassLevel[];
  awardAmount: string;
  benefitCategory: 'Cash Stipend' | 'Fee Waiver' | 'Books & Materials' | 'Mixed Support';
  minPercentage: number;
  maxMonthlyIncomePkr: number | null;
  academicRequirementNote: string;
  financialCriteriaNote: string;
  deadline: string;
  streams: string[];
  eligibilityTags: EligibilityGroup[];
  tags: string[];
  description: string;
  benefits: string[];
  whoGetsIt: string[];
  whoDoesNotGetIt: string[];
  requiredDocuments: ScholarshipDocumentRequirement[];
  applicationProcess: string[];
  officialUrl: string;
  imageUrl: string;
  featured: boolean;
  verified: boolean;
  isDemoData: boolean;
  applicantsCount: number;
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
  institution?: string;
  institutionCategory?: string;
  classLevel?: string;
  scholarshipType?: string;
  status?: string;
  stream?: string;
  eligibility?: string;
  maxMinPercentage?: number | 'all';
  deadlineWindow?: 'all' | '30days' | '60days' | '90days';
  sortBy?: ScholarshipSortOption;
  page?: number;
  pageSize?: number;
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
  highlight: string;
  verifiedEntry: boolean;
  isDemoEntry: boolean;
  accentColor: string;
  imageUrl: string;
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
