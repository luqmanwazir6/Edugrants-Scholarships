import type { ClassLevel, DocumentCategory } from './scholarship';

export interface PaymentMethodConfig {
  id: string;
  name: string;
  accountTitle: string;
  accountNumber: string;
  instructions: string;
  enabled: boolean;
}

export interface AdminPlatformSettings {
  platformTitle: string;
  district: string;
  contactPhone: string;
  contactEmail: string;
  defaultPaymentRequired: boolean;
  defaultApplicationFeePkr: number;
  globalPaymentInstructions: string;
  paymentMethods: PaymentMethodConfig[];
  defaultRequiredDocCategories: DocumentCategory[];
  defaultOptionalDocCategories: DocumentCategory[];
  requireSupportSectionByDefault: boolean;
}

export interface AdminReportMetric {
  label: string;
  value: number;
  secondaryValue?: number;
}

export interface ContactInquiry {
  id: string;
  name: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface StudentSummaryRow {
  studentName: string;
  phone: string;
  guardianName: string;
  classLevel: ClassLevel;
  schoolOrCollege: string;
  percentage: number;
  applicationsCount: number;
  documentsCount: number;
}
