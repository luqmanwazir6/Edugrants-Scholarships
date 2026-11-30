import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  INITIAL_ADMIN_SETTINGS,
  INITIAL_SUBMITTED_APPLICATIONS,
} from '@/data/admin';
import { DI_KHAN_INSTITUTIONS } from '@/data/institutions';
import { INITIAL_SCHOLARSHIPS } from '@/data/scholarships';
import type {
  AdminPlatformSettings,
  ContactInquiry,
} from '@/types/admin';
import type {
  ApplicationDraft,
  ApplicationStatus,
  DocumentVerificationStatus,
  PaymentStatus,
  SubmittedApplication,
} from '@/types/application';
import type {
  InstitutionInfo,
  InstitutionRequest,
  InstitutionType,
  Scholarship,
} from '@/types/scholarship';
import { calculatePercentage } from '@/utils/marks';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'success' | 'info' | 'warning' | 'error';
}

const createInitialDraft = (scholarshipId = INITIAL_SCHOLARSHIPS[0]?.id ?? ''): ApplicationDraft => ({
  scholarshipId,
  fullName: '',
  dateOfBirth: '',
  gender: '',
  phone: '',
  email: '',
  address: '',
  area: 'D.I. Khan City',
  guardianName: '',
  guardianPhone: '',
  schoolOrCollege: '',
  institutionType: 'Government College',
  currentClass: 'Class 11',
  academicSession: '2026–2027',
  board: 'BISE Dera Ismail Khan',
  rollNumber: '',
  previousExam: '',
  previousClass: 'Class 10',
  totalMarks: '1100',
  obtainedMarks: '',
  grade: '',
  academicYear: '2026',
  marksheetFileName: '',
  marksheetPreviewUrl: undefined,
  familyIncomeRange: 'PKR 25,000 – 45,000 / month',
  guardianOccupation: '',
  dependentsCount: '',
  financialSupportNeed: '',
  documents: [],
  confirmedReview: false,
  paymentMethod: 'Easypaisa',
  transactionRef: '',
  paymentProofName: '',
  paymentProofPreviewUrl: undefined,
});

interface AppState {
  scholarships: Scholarship[];
  institutions: InstitutionInfo[];
  institutionRequests: InstitutionRequest[];
  submittedApplications: SubmittedApplication[];
  applicationDraft: ApplicationDraft;
  adminSettings: AdminPlatformSettings;
  adminAuthenticated: boolean;
  contactInquiries: ContactInquiry[];
  toasts: ToastMessage[];

  // Student Application Wizard Actions
  updateDraft: (patch: Partial<ApplicationDraft>) => void;
  resetDraft: (scholarshipId?: string) => void;
  submitApplication: () => SubmittedApplication;

  // Institutions Actions
  addInstitution: (inst: InstitutionInfo) => void;
  updateInstitution: (id: string, patch: Partial<InstitutionInfo>) => void;
  deleteInstitution: (id: string) => void;
  requestInstitution: (payload: {
    institutionName: string;
    type: InstitutionType;
    area: string;
    requestedBy?: string;
  }) => void;
  resolveInstitutionRequest: (
    requestId: string,
    status: 'Approved' | 'Declined',
  ) => void;

  // Admin Scholarships Actions
  addScholarship: (scholarship: Scholarship) => void;
  updateScholarship: (id: string, patch: Partial<Scholarship>) => void;
  deleteScholarship: (id: string) => void;

  // Admin Applications, Documents & Payments Actions
  updateApplicationReview: (
    appId: string,
    patch: {
      status?: ApplicationStatus;
      internalNotes?: string;
      missingInfoMessage?: string;
      historyAction?: string;
    },
  ) => void;
  verifyApplicationDocument: (
    appId: string,
    docId: string,
    status: DocumentVerificationStatus,
    rejectionReason?: string,
  ) => void;
  verifyApplicationPayment: (
    appId: string,
    status: PaymentStatus,
    rejectionReason?: string,
  ) => void;

  // Admin Settings & Auth
  updateAdminSettings: (patch: Partial<AdminPlatformSettings>) => void;
  setAdminAuthenticated: (authed: boolean) => void;

  // Contact Inquiry
  addContactInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'createdAt'>) => void;

  // Toasts
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      scholarships: INITIAL_SCHOLARSHIPS,
      institutions: DI_KHAN_INSTITUTIONS,
      institutionRequests: [
        {
          id: 'req-inst-1',
          institutionName: 'Government Girls High School Paharpur (Demo Request)',
          type: 'Government School',
          area: 'Tehsil Paharpur, D.I. Khan',
          requestedBy: 'Student Applicant',
          status: 'Pending Review',
          createdAt: '2026-11-24',
        },
      ],
      submittedApplications: INITIAL_SUBMITTED_APPLICATIONS,
      applicationDraft: createInitialDraft(),
      adminSettings: INITIAL_ADMIN_SETTINGS,
      adminAuthenticated: false,
      contactInquiries: [],
      toasts: [],

      updateDraft: (patch) => {
        set((state) => ({
          applicationDraft: { ...state.applicationDraft, ...patch },
        }));
      },

      resetDraft: (scholarshipId) => {
        set({
          applicationDraft: createInitialDraft(
            scholarshipId ?? get().scholarships[0]?.id ?? '',
          ),
        });
      },

      submitApplication: () => {
        const draft = get().applicationDraft;
        const scholarship =
          get().scholarships.find((s) => s.id === draft.scholarshipId) ??
          get().scholarships[0];
        const settings = get().adminSettings;

        const feeRequired = scholarship
          ? scholarship.paymentRequired
          : settings.defaultPaymentRequired;
        const feeAmount = scholarship
          ? scholarship.applicationFeePkr
          : settings.defaultApplicationFeePkr;

        const ob = Number(draft.obtainedMarks) || 0;
        const tot = Number(draft.totalMarks) || 100;
        const pct = calculatePercentage(ob, tot);
        const today = new Date().toISOString().slice(0, 10);
        const refNum = `EDU-2026-${Math.floor(200 + Math.random() * 799)}`;

        const paymentStatus: PaymentStatus = !feeRequired || feeAmount === 0
          ? 'Paid'
          : draft.transactionRef.trim() || draft.paymentProofName
            ? 'Pending Verification'
            : 'Unpaid';

        const created: SubmittedApplication = {
          id: `app-${Date.now()}`,
          referenceNumber: refNum,
          scholarshipId: scholarship?.id ?? 'custom',
          scholarshipTitle: scholarship?.title ?? 'Edugrants D.I. Khan Scholarship',
          status: 'Submitted',
          submittedAt: today,
          personal: {
            fullName: draft.fullName,
            dateOfBirth: draft.dateOfBirth,
            gender: draft.gender || 'Not specified',
            phone: draft.phone,
            email: draft.email,
            address: draft.address,
            area: draft.area,
            guardianName: draft.guardianName,
            guardianPhone: draft.guardianPhone,
          },
          school: {
            schoolOrCollege: draft.schoolOrCollege,
            institutionType: draft.institutionType,
            currentClass: draft.currentClass,
            academicSession: draft.academicSession,
            board: draft.board,
            rollNumber: draft.rollNumber,
          },
          academic: {
            previousExam: draft.previousExam,
            previousClass: draft.previousClass,
            totalMarks: tot,
            obtainedMarks: ob,
            percentage: pct,
            grade: draft.grade,
            academicYear: draft.academicYear,
            marksheetFileName: draft.marksheetFileName,
          },
          support: {
            familyIncomeRange: draft.familyIncomeRange,
            guardianOccupation: draft.guardianOccupation,
            dependentsCount: draft.dependentsCount,
            financialSupportNeed: draft.financialSupportNeed,
          },
          documents: draft.documents,
          payment: {
            required: feeRequired && feeAmount > 0,
            amountPkr: feeRequired ? feeAmount : 0,
            method: feeRequired && feeAmount > 0 ? draft.paymentMethod : 'No Fee Required',
            transactionRef: draft.transactionRef || 'N/A',
            proofFileName: draft.paymentProofName || undefined,
            proofPreviewUrl: draft.paymentProofPreviewUrl,
            status: paymentStatus,
          },
          internalNotes: 'Submitted via student wizard (Demo mode).',
          history: [
            {
              id: `h-${Date.now()}`,
              action: 'Application submitted (Demo mode)',
              date: today,
              by: 'Student Application Form',
            },
          ],
        };

        set((state) => ({
          submittedApplications: [created, ...state.submittedApplications],
        }));

        get().pushToast({
          title: 'Application submitted (Demo Mode)',
          description: `Reference: ${refNum}`,
          variant: 'success',
        });

        return created;
      },

      addInstitution: (inst) => {
        set((state) => ({ institutions: [inst, ...state.institutions] }));
        get().pushToast({
          title: 'Institution added',
          description: inst.name,
          variant: 'success',
        });
      },

      updateInstitution: (id, patch) => {
        set((state) => ({
          institutions: state.institutions.map((item) =>
            item.id === id ? { ...item, ...patch } : item,
          ),
        }));
        get().pushToast({ title: 'Institution updated', variant: 'success' });
      },

      deleteInstitution: (id) => {
        set((state) => ({
          institutions: state.institutions.filter((item) => item.id !== id),
        }));
        get().pushToast({ title: 'Institution removed', variant: 'info' });
      },

      requestInstitution: ({ institutionName, type, area, requestedBy }) => {
        const req: InstitutionRequest = {
          id: `req-inst-${Date.now()}`,
          institutionName,
          type,
          area,
          requestedBy: requestedBy || 'Student Applicant',
          status: 'Pending Review',
          createdAt: new Date().toISOString().slice(0, 10),
        };
        set((state) => ({
          institutionRequests: [req, ...state.institutionRequests],
        }));
        get().pushToast({
          title: 'Institution request submitted',
          description: `${institutionName} sent to admin review.`,
          variant: 'success',
        });
      },

      resolveInstitutionRequest: (requestId, status) => {
        const req = get().institutionRequests.find((r) => r.id === requestId);
        set((state) => ({
          institutionRequests: state.institutionRequests.map((r) =>
            r.id === requestId ? { ...r, status } : r,
          ),
        }));
        if (status === 'Approved' && req) {
          get().addInstitution({
            id: `inst-${Date.now()}`,
            name: req.institutionName,
            shortCode: req.institutionName.slice(0, 5).toUpperCase(),
            type: req.type,
            category: 'Co-Education',
            area: req.area,
            tehsil: 'D.I. Khan City',
            classesOffered: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
            contactInfo: 'Added from student request',
            verifiedEntry: false,
            isDemoEntry: true,
          });
        }
      },

      addScholarship: (scholarship) => {
        set((state) => ({ scholarships: [scholarship, ...state.scholarships] }));
        get().pushToast({
          title: 'Scholarship created',
          description: scholarship.title,
          variant: 'success',
        });
      },

      updateScholarship: (id, patch) => {
        set((state) => ({
          scholarships: state.scholarships.map((item) =>
            item.id === id ? { ...item, ...patch } : item,
          ),
        }));
        get().pushToast({ title: 'Scholarship updated', variant: 'success' });
      },

      deleteScholarship: (id) => {
        set((state) => ({
          scholarships: state.scholarships.filter((item) => item.id !== id),
        }));
        get().pushToast({ title: 'Scholarship deleted', variant: 'info' });
      },

      updateApplicationReview: (appId, patch) => {
        const today = new Date().toISOString().slice(0, 10);
        set((state) => ({
          submittedApplications: state.submittedApplications.map((app) => {
            if (app.id !== appId) return app;
            return {
              ...app,
              status: patch.status ?? app.status,
              internalNotes: patch.internalNotes ?? app.internalNotes,
              missingInfoMessage:
                patch.missingInfoMessage !== undefined
                  ? patch.missingInfoMessage
                  : app.missingInfoMessage,
              history: patch.historyAction
                ? [
                    ...app.history,
                    {
                      id: `h-${Date.now()}`,
                      action: patch.historyAction,
                      date: today,
                      by: 'Admin',
                    },
                  ]
                : app.history,
            };
          }),
        }));
        get().pushToast({
          title: patch.status
            ? `Application marked ${patch.status}`
            : 'Application review updated',
          variant: 'success',
        });
      },

      verifyApplicationDocument: (appId, docId, status, rejectionReason) => {
        const today = new Date().toISOString().slice(0, 10);
        set((state) => ({
          submittedApplications: state.submittedApplications.map((app) => {
            if (app.id !== appId) return app;
            return {
              ...app,
              documents: app.documents.map((doc) =>
                doc.id === docId
                  ? {
                      ...doc,
                      status,
                      rejectionReason:
                        status === 'Rejected' ? rejectionReason : undefined,
                    }
                  : doc,
              ),
              history: [
                ...app.history,
                {
                  id: `h-${Date.now()}`,
                  action: `Document marked ${status}`,
                  date: today,
                  by: 'Admin',
                },
              ],
            };
          }),
        }));
        get().pushToast({
          title: `Document ${status}`,
          variant: status === 'Verified' ? 'success' : 'warning',
        });
      },

      verifyApplicationPayment: (appId, status, rejectionReason) => {
        const today = new Date().toISOString().slice(0, 10);
        set((state) => ({
          submittedApplications: state.submittedApplications.map((app) => {
            if (app.id !== appId) return app;
            return {
              ...app,
              payment: {
                ...app.payment,
                status,
                rejectionReason:
                  status === 'Rejected' ? rejectionReason : undefined,
              },
              history: [
                ...app.history,
                {
                  id: `h-${Date.now()}`,
                  action: `Payment marked ${status}`,
                  date: today,
                  by: 'Admin',
                },
              ],
            };
          }),
        }));
        get().pushToast({
          title: `Payment status updated to ${status}`,
          variant: status === 'Paid' ? 'success' : 'warning',
        });
      },

      updateAdminSettings: (patch) => {
        set((state) => ({
          adminSettings: { ...state.adminSettings, ...patch },
        }));
        get().pushToast({
          title: 'Admin settings saved',
          variant: 'success',
        });
      },

      setAdminAuthenticated: (authed) => set({ adminAuthenticated: authed }),

      addContactInquiry: (inquiry) => {
        set((state) => ({
          contactInquiries: [
            {
              ...inquiry,
              id: `inq-${Date.now()}`,
              createdAt: new Date().toISOString().slice(0, 10),
            },
            ...state.contactInquiries,
          ],
        }));
        get().pushToast({
          title: 'Message received (Demo)',
          description: 'Our D.I. Khan support team will review your inquiry.',
          variant: 'success',
        });
      },

      pushToast: (toast) => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        set((state) => ({
          toasts: [...state.toasts.slice(-3), { ...toast, id }],
        }));
        setTimeout(() => {
          get().dismissToast(id);
        }, 3600);
      },

      dismissToast: (id) => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      },
    }),
    {
      name: 'edugrants-simplified-dik-v3',
      partialize: (state) => ({
        scholarships: state.scholarships,
        institutions: state.institutions,
        institutionRequests: state.institutionRequests,
        submittedApplications: state.submittedApplications,
        applicationDraft: state.applicationDraft,
        adminSettings: state.adminSettings,
        adminAuthenticated: state.adminAuthenticated,
        contactInquiries: state.contactInquiries,
      }),
    },
  ),
);
