import { z } from 'zod';

export const scholarshipFormSchema = z.object({
  title: z.string().trim().min(4, 'Scholarship title is required'),
  scholarshipType: z.enum([
    'Merit-based',
    'Need-based',
    'Merit and need-based',
    'Educational fee support',
    'Books and educational materials',
    'Student support',
  ]),
  status: z.enum(['Open', 'Closing Soon', 'Draft', 'Closed']),
  institutionScope: z.string().trim().min(3, 'Institution eligibility scope required'),
  institutionCategory: z.enum([
    'All D.I. Khan Institutions',
    'Government Schools & Colleges',
    'Private & Semi-Govt Institutions',
    'Girls Institutions',
    'Selected Institutions',
  ]),
  tehsil: z.string().trim().min(2, 'Tehsil / area is required'),
  classLevels: z
    .array(z.enum(['Class 9', 'Class 10', 'Class 11', 'Class 12']))
    .min(1, 'Select at least one class (9–12)'),
  awardAmount: z.string().trim().min(2, 'Award amount or support benefit required'),
  benefitCategory: z.enum([
    'Cash Stipend',
    'Fee Waiver',
    'Books & Materials',
    'Mixed Support',
  ]),
  minPercentage: z.coerce.number().min(0).max(100),
  maxMonthlyIncomePkr: z.string().trim(),
  academicRequirementNote: z.string().trim().min(4, 'Academic requirement summary required'),
  financialCriteriaNote: z.string().trim().min(4, 'Financial criteria summary required'),
  deadline: z.string().trim().min(8, 'Deadline date is required'),
  streamsText: z.string().trim().min(2, 'Provide at least one stream'),
  whoGetsItText: z.string().trim().min(5, 'Specify who qualifies'),
  whoDoesNotGetItText: z.string().trim().min(5, 'Specify who does not qualify'),
  description: z.string().trim().min(15, 'Description must be at least 15 characters'),
  officialUrl: z.string().trim().url('Enter a valid URL (https://...)'),
  featured: z.boolean(),
  verified: z.boolean(),
});

export type ScholarshipFormValues = z.infer<typeof scholarshipFormSchema>;

export const institutionFormSchema = z.object({
  name: z.string().trim().min(3, 'Institution name is required'),
  shortCode: z.string().trim().min(2, 'Short code is required').max(10),
  type: z.enum([
    'Government School',
    'Private School',
    'Government College',
    'Private College',
    'Higher Secondary School',
    'Technical / Commerce',
  ]),
  category: z.enum(['Boys', 'Girls', 'Co-Education', 'Separate Campuses']),
  area: z.string().trim().min(3, 'Location / area in D.I. Khan is required'),
  tehsil: z.enum(['D.I. Khan City', 'Paharpur', 'Paroa', 'Kulachi', 'Daraban']),
  classesOffered: z
    .array(z.enum(['Class 9', 'Class 10', 'Class 11', 'Class 12']))
    .min(1, 'Select at least one offered class'),
  contactInfo: z.string().trim().min(3, 'Contact info or placeholder required'),
  highlight: z.string().trim().min(5, 'Summary highlight is required'),
  verifiedEntry: z.boolean(),
  isDemoEntry: z.boolean(),
});

export type InstitutionFormValues = z.infer<typeof institutionFormSchema>;
