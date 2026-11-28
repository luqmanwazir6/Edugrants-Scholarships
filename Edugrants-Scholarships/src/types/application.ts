export type ApplicationStatus =
  | 'Draft'
  | 'Submitted'
  | 'Under Review'
  | 'Documents Required'
  | 'Verified'
  | 'Approved'
  | 'Rejected'
  | 'Awarded';

export interface ApplicationTimelineEvent {
  id: string;
  label: string;
  date: string;
  completed: boolean;
}

export interface ScholarshipApplication {
  id: string;
  scholarshipId: string;
  status: ApplicationStatus;
  updatedAt: string;
  submittedAt?: string;
  notes: string;
  internalReviewNote?: string;
  progressPercent: number;
  attachedDocIds: string[];
  timeline: ApplicationTimelineEvent[];
}
