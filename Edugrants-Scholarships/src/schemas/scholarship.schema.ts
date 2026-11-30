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
