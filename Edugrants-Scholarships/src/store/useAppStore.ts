import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import {
  INITIAL_ADMIN_SETTINGS,
  INITIAL_SUBMITTED_APPLICATIONS,
} from '@/data/admin';
import { INITIAL_SCHOLARSHIPS } from '@/data/scholarships';
import { API_CONFIG, ApiError, apiRequest, setAuthToken } from '@/services/apiClient';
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
import type { Scholarship } from '@/types/scholarship';
import { resolvePersistentUrl } from '@/utils/fileStorage';
import { calculatePercentage } from '@/utils/marks';

const safeStateStorage: StateStorage = {
  getItem: (name) => {
    try {
      return localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      localStorage.removeItem('scholar-motive-white-v2');
      localStorage.removeItem('scholar-motive-storage-v3');
      localStorage.setItem(name, value);
    } catch {
      // Never crash the app if browser localStorage quota is full
    }
  },
  removeItem: (name) => {
    try {
      localStorage.removeItem(name);
    } catch {
      // Ignore
    }
  },
};

function stripInlineBase64FromApp(app: SubmittedApplication | null): SubmittedApplication | null {
  if (!app) return null;
  const keepIfNotBase64 = (val?: string) =>
    val && !val.startsWith('data:') ? val : undefined;
  return {
    ...app,
    academic: {
      ...app.academic,
      marksheetPreviewUrl: keepIfNotBase64(app.academic.marksheetPreviewUrl),
    },
    documents: app.documents.map((d) => ({
      ...d,
      previewUrl: keepIfNotBase64(d.previewUrl),
    })),
    payment: {
      ...app.payment,
      proofPreviewUrl: keepIfNotBase64(app.payment.proofPreviewUrl),
    },
  };
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'success' | 'info' | 'warning' | 'error';
}

export interface RecentSubmissionSummary {
  referenceNumber: string;
  phone: string;
  fullName: string;
  submittedAt: string;
}

export interface StudentSessionUser {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  token?: string;
}

export interface LocalStudentAccount {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  password: string;
}

interface SavedStudentProgress {
  draft: ApplicationDraft;
  step: number;
  lastSubmittedApp: SubmittedApplication | null;
}

function getStudentKey(user: StudentSessionUser | null): string {
  if (!user) return 'guest';
  return user.phone.replace(/\D/g, '') || user.id;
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
  matricInstitutionName: '',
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
  senderPhone: '',
  senderAccountTitle: '',
  paymentProofName: '',
  paymentProofPreviewUrl: undefined,
});

interface AppState {
  scholarships: Scholarship[];
  submittedApplications: SubmittedApplication[];
  applicationDraft: ApplicationDraft;
  draftStep: number;
  lastSubmittedApp: SubmittedApplication | null;
  studentDraftCache: Record<string, SavedStudentProgress>;
  studentUser: StudentSessionUser | null;
  localStudentAccounts: LocalStudentAccount[];
  recentSubmissions: RecentSubmissionSummary[];
  adminSettings: AdminPlatformSettings;
  adminAuthenticated: boolean;
  adminToken: string | null;
  contactInquiries: ContactInquiry[];
  toasts: ToastMessage[];

  setStudentUser: (user: StudentSessionUser | null) => void;
  logoutStudent: () => void;
  registerLocalStudentAccount: (acc: LocalStudentAccount) => void;
  setDraftStep: (step: number) => void;
  updateDraft: (patch: Partial<ApplicationDraft>) => void;
  resetDraft: (scholarshipId?: string) => void;
  submitApplication: () => Promise<SubmittedApplication>;
  syncPublicData: () => Promise<void>;
  syncAdminData: () => Promise<void>;

  addScholarship: (scholarship: Scholarship) => void;
  updateScholarship: (id: string, patch: Partial<Scholarship>) => void;
  deleteScholarship: (id: string) => void;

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

  updateAdminSettings: (patch: Partial<AdminPlatformSettings>) => void;
  setAdminAuthenticated: (authed: boolean, token?: string | null) => void;
  addContactInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'createdAt'>) => void;

  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      scholarships: INITIAL_SCHOLARSHIPS,
      submittedApplications: INITIAL_SUBMITTED_APPLICATIONS,
      applicationDraft: createInitialDraft(),
      draftStep: 1,
      lastSubmittedApp: null,
      studentDraftCache: {},
      studentUser: null,
      localStudentAccounts: [],
      recentSubmissions: [],
      adminSettings: INITIAL_ADMIN_SETTINGS,
      adminAuthenticated: false,
      adminToken: null,
      contactInquiries: [],
      toasts: [],

      registerLocalStudentAccount: (acc) => {
        set((state) => ({
          localStudentAccounts: [
            acc,
            ...state.localStudentAccounts.filter((a) => a.phone !== acc.phone),
          ],
        }));
      },

      setStudentUser: (user) => {
        const state = get();
        const prevKey = getStudentKey(state.studentUser);
        const nextCache: Record<string, SavedStudentProgress> = {
          ...state.studentDraftCache,
        };
        if (state.studentUser) {
          nextCache[prevKey] = {
            draft: state.applicationDraft,
            step: state.draftStep,
            lastSubmittedApp: state.lastSubmittedApp,
          };
        }

        if (!user) {
          set({
            studentUser: null,
            studentDraftCache: nextCache,
          });
          return;
        }

        const nextKey = getStudentKey(user);
        const existingSaved = nextCache[nextKey];
        const defaultSchId = state.scholarships[0]?.id ?? '';
        const baseDraft = existingSaved
          ? existingSaved.draft
          : createInitialDraft(state.applicationDraft.scholarshipId || defaultSchId);

        const mergedDraft: ApplicationDraft = {
          ...baseDraft,
          fullName: baseDraft.fullName || user.fullName,
          phone: baseDraft.phone || user.phone,
          email: baseDraft.email || user.email || '',
        };

        set({
          studentUser: user,
          studentDraftCache: nextCache,
          applicationDraft: mergedDraft,
          draftStep: existingSaved ? existingSaved.step : 1,
          lastSubmittedApp: existingSaved ? existingSaved.lastSubmittedApp : null,
        });
      },

      logoutStudent: () => {
        const state = get();
        const key = getStudentKey(state.studentUser);
        const nextCache = state.studentUser
          ? {
              ...state.studentDraftCache,
              [key]: {
                draft: state.applicationDraft,
                step: state.draftStep,
                lastSubmittedApp: state.lastSubmittedApp,
              },
            }
          : state.studentDraftCache;

        set({
          studentUser: null,
          studentDraftCache: nextCache,
        });
      },

      setDraftStep: (step) => set({ draftStep: Math.min(8, Math.max(1, step)) }),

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
          draftStep: 1,
          lastSubmittedApp: null,
        });
      },

      syncPublicData: async () => {
        if (API_CONFIG.useMockApi) return;
        try {
          const [schRes, setRes] = await Promise.all([
            apiRequest<{ data: Scholarship[] }>('/scholarships'),
            apiRequest<{ data: AdminPlatformSettings | null }>('/settings/public'),
          ]);
          set((state) => ({
            scholarships:
              Array.isArray(schRes.data) && schRes.data.length > 0
                ? schRes.data
                : state.scholarships,
            adminSettings: setRes.data ? setRes.data : state.adminSettings,
          }));
        } catch {
          // Offline fallback silently uses persisted store data
        }
      },

      syncAdminData: async () => {
        if (API_CONFIG.useMockApi) return;
        const token = get().adminToken;
        if (token) setAuthToken(token);
        try {
          const [appsRes, schRes, setRes] = await Promise.all([
            apiRequest<{ data: SubmittedApplication[] }>('/admin/applications'),
            apiRequest<{ data: Scholarship[] }>('/scholarships'),
            apiRequest<{ data: AdminPlatformSettings | null }>('/settings/public'),
          ]);
          set((state) => ({
            submittedApplications: Array.isArray(appsRes.data)
              ? appsRes.data
              : state.submittedApplications,
            scholarships: Array.isArray(schRes.data) && schRes.data.length > 0
              ? schRes.data
              : state.scholarships,
            adminSettings: setRes.data ? setRes.data : state.adminSettings,
          }));
        } catch {
          // Keep current state if backend unavailable
        }
      },

      submitApplication: async () => {
        const draft = get().applicationDraft;
        const scholarship =
          get().scholarships.find((s) => s.id === draft.scholarshipId) ??
          get().scholarships[0];
        const settings = get().adminSettings;

        const feeRequired = scholarship
          ? scholarship.paymentRequired && scholarship.applicationFeePkr > 0
          : settings.defaultPaymentRequired && settings.defaultApplicationFeePkr > 0;
        const feeAmount = scholarship
          ? scholarship.applicationFeePkr
          : settings.defaultApplicationFeePkr;

        const ob = Number(draft.obtainedMarks) || 0;
        const tot = Number(draft.totalMarks) || 100;
        const pct = calculatePercentage(ob, tot);
        const today = new Date().toISOString().slice(0, 10);
        const refNum = `SM-2026-${Math.floor(2000 + Math.random() * 7999)}`;

        const paymentStatus: PaymentStatus =
          !feeRequired || feeAmount === 0
            ? 'Paid'
            : draft.transactionRef.trim() && draft.paymentProofName
              ? 'Pending Verification'
              : 'Unpaid';

        const resolvedMarksheetUrl = await resolvePersistentUrl(draft.marksheetPreviewUrl);
        const resolvedProofUrl = await resolvePersistentUrl(draft.paymentProofPreviewUrl);
        const resolvedDocs = await Promise.all(
          draft.documents.map(async (d) => ({
            ...d,
            previewUrl: await resolvePersistentUrl(d.previewUrl),
          })),
        );

        const localPayload: SubmittedApplication = {
          id: `app-${Date.now()}`,
          referenceNumber: refNum,
          scholarshipId: scholarship?.id ?? 'custom',
          scholarshipTitle: scholarship?.title ?? 'Scholar Motive Scholarship',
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
          education: {
            matricInstitutionName: draft.matricInstitutionName,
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
            marksheetPreviewUrl: resolvedMarksheetUrl,
          },
          support: {
            familyIncomeRange: draft.familyIncomeRange,
            guardianOccupation: draft.guardianOccupation,
            dependentsCount: draft.dependentsCount,
            financialSupportNeed: draft.financialSupportNeed,
          },
          documents: resolvedDocs,
          payment: {
            required: feeRequired,
            amountPkr: feeRequired ? feeAmount : 0,
            method: feeRequired ? draft.paymentMethod : 'No Fee Required',
            transactionRef: draft.transactionRef || 'N/A',
            senderPhone: draft.senderPhone || '',
            senderAccountTitle: draft.senderAccountTitle || '',
            proofFileName: draft.paymentProofName || undefined,
            proofPreviewUrl: resolvedProofUrl,
            status: paymentStatus,
          },
          internalNotes: 'Submitted by student.',
          history: [
            {
              id: `h-${Date.now()}`,
              action: feeRequired
                ? 'Application & payment proof submitted'
                : 'Application submitted',
              date: today,
              by: 'Student Application Form',
            },
          ],
        };

        let finalRecord = localPayload;

        if (!API_CONFIG.useMockApi) {
          try {
            const res = await apiRequest<{ data: SubmittedApplication }>('/applications', {
              method: 'POST',
              body: JSON.stringify(localPayload),
            });
            if (res.data) {
              finalRecord = res.data;
            }
          } catch (err) {
            if (err instanceof ApiError && (err.status === 400 || err.status === 422)) {
              throw err;
            }
            // Offline / DB not configured fallback stores locally
          }
        }

        set((state) => ({
          submittedApplications: [finalRecord, ...state.submittedApplications],
          lastSubmittedApp: finalRecord,
          draftStep: 8,
          recentSubmissions: [
            {
              referenceNumber: finalRecord.referenceNumber,
              phone: finalRecord.personal.phone,
              fullName: finalRecord.personal.fullName,
              submittedAt: finalRecord.submittedAt,
            },
            ...state.recentSubmissions.filter(
              (r) => r.referenceNumber !== finalRecord.referenceNumber,
            ),
          ].slice(0, 5),
        }));

        get().pushToast({
          title: 'Application submitted successfully',
          description: `Reference ID: ${finalRecord.referenceNumber}`,
          variant: 'success',
        });

        return finalRecord;
      },

      addScholarship: (scholarship) => {
        set((state) => ({ scholarships: [scholarship, ...state.scholarships] }));
        if (!API_CONFIG.useMockApi && get().adminToken) {
          apiRequest('/admin/scholarships', {
            method: 'POST',
            body: JSON.stringify(scholarship),
          }).catch(() => {});
        }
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
        if (!API_CONFIG.useMockApi && get().adminToken) {
          apiRequest(`/admin/scholarships/${encodeURIComponent(id)}`, {
            method: 'PUT',
            body: JSON.stringify(patch),
          }).catch(() => {});
        }
        get().pushToast({ title: 'Scholarship updated', variant: 'success' });
      },

      deleteScholarship: (id) => {
        set((state) => ({
          scholarships: state.scholarships.filter((item) => item.id !== id),
        }));
        if (!API_CONFIG.useMockApi && get().adminToken) {
          apiRequest(`/admin/scholarships/${encodeURIComponent(id)}`, {
            method: 'DELETE',
          }).catch(() => {});
        }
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
        if (!API_CONFIG.useMockApi && get().adminToken) {
          apiRequest(`/admin/applications/${encodeURIComponent(appId)}/review`, {
            method: 'PATCH',
            body: JSON.stringify(patch),
          }).catch(() => {});
        }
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
        if (!API_CONFIG.useMockApi && get().adminToken) {
          apiRequest(
            `/admin/applications/${encodeURIComponent(appId)}/documents/${encodeURIComponent(docId)}`,
            {
              method: 'PATCH',
              body: JSON.stringify({ status, rejectionReason }),
            },
          ).catch(() => {});
        }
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
        if (!API_CONFIG.useMockApi && get().adminToken) {
          apiRequest(`/admin/applications/${encodeURIComponent(appId)}/payment`, {
            method: 'PATCH',
            body: JSON.stringify({ status, rejectionReason }),
          }).catch(() => {});
        }
        get().pushToast({
          title: `Payment status updated to ${status}`,
          variant: status === 'Paid' ? 'success' : 'warning',
        });
      },

      updateAdminSettings: (patch) => {
        set((state) => ({
          adminSettings: { ...state.adminSettings, ...patch },
        }));
        if (!API_CONFIG.useMockApi && get().adminToken) {
          apiRequest('/admin/settings', {
            method: 'PUT',
            body: JSON.stringify(patch),
          }).catch(() => {});
        }
        get().pushToast({
          title: 'Settings saved',
          variant: 'success',
        });
      },

      setAdminAuthenticated: (authed, token = null) => {
        setAuthToken(authed ? token : null);
        set({
          adminAuthenticated: authed,
          adminToken: authed ? token : null,
        });
      },

      addContactInquiry: (inquiry) => {
        const item: ContactInquiry = {
          ...inquiry,
          id: `inq-${Date.now()}`,
          createdAt: new Date().toISOString().slice(0, 10),
        };
        set((state) => ({
          contactInquiries: [item, ...state.contactInquiries],
        }));
        if (!API_CONFIG.useMockApi) {
          apiRequest('/contact', {
            method: 'POST',
            body: JSON.stringify(inquiry),
          }).catch(() => {});
        }
        get().pushToast({
          title: 'Message received',
          description: 'We will review your inquiry soon.',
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
      name: 'scholar-motive-storage-v4',
      storage: createJSONStorage(() => safeStateStorage),
      partialize: (state) => ({
        scholarships: state.scholarships,
        applicationDraft: state.applicationDraft,
        draftStep: state.draftStep,
        lastSubmittedApp: stripInlineBase64FromApp(state.lastSubmittedApp),
        studentDraftCache: state.studentDraftCache,
        studentUser: state.studentUser,
        localStudentAccounts: state.localStudentAccounts,
        recentSubmissions: state.recentSubmissions,
        adminSettings: state.adminSettings,
        adminAuthenticated: state.adminAuthenticated,
        adminToken: state.adminToken,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.adminToken) {
          setAuthToken(state.adminToken);
        }
      },
    },
  ),
);
