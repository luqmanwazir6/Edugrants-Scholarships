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
  classLevels: z
    .array(z.enum(['Class 9', 'Class 10', 'Class 11', 'Class 12']))
    .min(1, 'Select at least one class (9–12)'),
  awardAmount: z.string().trim().min(2, 'Scholarship support / amount required'),
  minPercentage: z.coerce.number().min(0).max(100),
  deadline: z.string().trim().min(8, 'Deadline date is required'),
  academicRequirementNote: z.string().trim().min(4, 'Academic requirement summary required'),
  financialCriteriaNote: z.string().trim().min(4, 'Financial criteria summary required'),
  collectSupportInfo: z.boolean(),
  paymentRequired: z.boolean(),
  applicationFeePkr: z.coerce.number().min(0).max(10000),
  description: z.string().trim().min(15, 'Description must be at least 15 characters'),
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
  verifiedEntry: z.boolean(),
  isDemoEntry: z.boolean(),
});

export type InstitutionFormValues = z.infer<typeof institutionFormSchema>;
