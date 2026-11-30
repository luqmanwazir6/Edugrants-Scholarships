import { z } from 'zod';

export const adminLoginSchema = z.object({
  email: z.string().trim().email('Enter admin email address'),
  password: z.string().min(4, 'Password is required'),
});

export type AdminLoginValues = z.infer<typeof adminLoginSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Your full name is required'),
  phone: z.string().trim().min(7, 'Valid phone number is required'),
  subject: z.string().trim().min(3, 'Please enter a subject'),
  message: z.string().trim().min(10, 'Message should be at least 10 characters'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
