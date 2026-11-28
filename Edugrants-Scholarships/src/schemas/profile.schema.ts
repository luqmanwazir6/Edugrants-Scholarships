import { z } from 'zod';

export const studentProfileSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Full name is required'),
    dateOfBirth: z.string().trim().min(4, 'Date of birth is required'),
    gender: z.enum(['Male', 'Female', 'Prefer not to say']),
    phone: z.string().trim().min(7, 'Valid phone number is required'),
    email: z.string().trim().email('Enter a valid email address'),
    address: z.string().trim().min(4, 'Address in D.I. Khan is required'),
    district: z.string().trim().min(2, 'District is required'),
    tehsil: z.string().trim().min(2, 'Tehsil is required'),
    guardianName: z.string().trim().min(2, 'Guardian / Parent name is required'),
    guardianContact: z.string().trim().min(7, 'Guardian phone number is required'),
    guardianOccupation: z.string().trim().min(2, 'Guardian occupation is required'),
    dependentsCount: z.coerce.number().min(1, 'At least 1').max(20),
    familyIncomeRange: z.string().trim().min(2, 'Select income range'),
    monthlyFamilyIncomePkr: z.coerce.number().min(0, 'Cannot be negative'),
    financialSupportNeed: z.string().trim().min(2, 'Describe support need'),
    bio: z.string().trim().max(400, 'Keep bio under 400 characters'),
    schoolOrCollege: z.string().trim().min(3, 'Select your school or college'),
    institutionType: z.string().trim().min(2, 'Institution type is required'),
    currentClass: z.enum(['Class 9', 'Class 10', 'Class 11', 'Class 12']),
    academicSession: z.string().trim().min(4, 'Academic session is required'),
    boardOfEducation: z.string().trim().min(2, 'Board of education is required'),
    previousClass: z.string().trim().min(2, 'Previous class is required'),
    previousExamDetails: z.string().trim().min(2, 'Previous exam details required'),
    rollNumber: z.string().trim().min(2, 'Roll number is required'),
    studyStream: z.string().trim().min(2, 'Study group / stream is required'),
    obtainedMarks: z.coerce.number().min(0).max(1200),
    totalMarks: z.coerce.number().min(100).max(1200),
    grade: z.string().trim().min(1, 'Grade is required'),
    attendancePercent: z.coerce.number().min(0).max(100),
    isOrphan: z.boolean(),
    isRegularStudent: z.boolean(),
    alreadyReceivingStipend: z.boolean(),
    preferredScholarshipType: z.enum([
      'Merit-based',
      'Need-based',
      'Merit and need-based',
      'Educational fee support',
      'Books and educational materials',
      'Student support',
    ]),
  })
  .refine((data) => data.obtainedMarks <= data.totalMarks, {
    message: 'Obtained marks cannot exceed total marks',
    path: ['obtainedMarks'],
  });

export type StudentProfileFormValues = z.infer<typeof studentProfileSchema>;
