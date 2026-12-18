import { z } from 'zod';

export const adminLoginSchema = z.object({
  email: z.string().trim().email('Enter admin email address'),
  password: z.string().min(4, 'Password is required'),
});

export type AdminLoginValues = z.infer<typeof adminLoginSchema>;

export const studentLoginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(5, 'Enter your registered mobile number or email'),
  password: z.string().min(4, 'Password must be at least 4 characters'),
});

export type StudentLoginValues = z.infer<typeof studentLoginSchema>;

export const studentRegisterSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter student full name'),
  phone: z
    .string()
    .trim()
    .refine(
      (v) => v.replace(/\D/g, '').length >= 10,
      'Enter a valid mobile number (e.g., 03XX-XXXXXXX)',
    ),
  email: z
    .string()
    .trim()
    .email('Enter a valid email address')
    .optional()
    .or(z.literal('')),
  password: z.string().min(4, 'Password must be at least 4 characters'),
});

export type StudentRegisterValues = z.infer<typeof studentRegisterSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Your full name is required'),
  phone: z.string().trim().min(7, 'Valid phone number is required'),
  subject: z.string().trim().min(3, 'Please enter a subject'),
  message: z.string().trim().min(10, 'Message should be at least 10 characters'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
