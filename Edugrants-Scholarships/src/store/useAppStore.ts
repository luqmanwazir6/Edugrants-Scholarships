import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  INITIAL_ADMIN_APPLICATIONS,
  INITIAL_AWARDS,
} from '@/data/admin';
import { DI_KHAN_INSTITUTIONS } from '@/data/institutions';
import { INITIAL_SCHOLARSHIPS } from '@/data/scholarships';
import {
  DEFAULT_STUDENT_PROFILE,
  INITIAL_APPLICATIONS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SAVED_IDS,
} from '@/data/student';
import type {
  AdminApplicationReviewItem,
  AwardStatus,
  ScholarshipAwardRecord,
} from '@/types/admin';
import type { ApplicationStatus, ScholarshipApplication } from '@/types/application';
import type {
  InstitutionInfo,
  InstitutionRequest,
  InstitutionType,
  Scholarship,
} from '@/types/scholarship';
import type {
  AcademicRecord,
  DemoAuthUser,
  DocumentStatus,
  NotificationItem,
  StudentDocument,
  StudentProfile,
} from '@/types/student';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'success' | 'info' | 'warning' | 'error';
}

interface AppState {
  scholarships: Scholarship[];
  institutions: InstitutionInfo[];
  institutionRequests: InstitutionRequest[];
  savedIds: string[];
  recentlyViewedIds: string[];
  studentProfile: StudentProfile;
  applications: ScholarshipApplication[];
  adminApplications: AdminApplicationReviewItem[];
  awards: ScholarshipAwardRecord[];
  notifications: NotificationItem[];
  authUser: DemoAuthUser | null;
  toasts: ToastMessage[];

  // Scholarships
  toggleSaveScholarship: (id: string) => void;
  recordRecentlyViewed: (id: string) => void;
  addScholarship: (scholarship: Scholarship) => void;
  updateScholarship: (id: string, patch: Partial<Scholarship>) => void;
  deleteScholarship: (id: string) => void;

  // Institutions
  addInstitution: (inst: InstitutionInfo) => void;
  updateInstitution: (id: string, patch: Partial<InstitutionInfo>) => void;
  deleteInstitution: (id: string) => void;
  requestInstitution: (payload: {
    institutionName: string;
    type: InstitutionType;
    area: string;
  }) => void;

  // Student Profile, Marks & Documents
  updateStudentProfile: (patch: Partial<StudentProfile>) => void;
  addAcademicRecord: (record: AcademicRecord) => void;
  deleteAcademicRecord: (recordId: string) => void;
  addStudentDocument: (doc: StudentDocument) => void;
  removeStudentDocument: (docId: string) => void;
  reviewStudentDocument: (
    docId: string,
    status: DocumentStatus,
    rejectionReason?: string,
  ) => void;

  // Applications (Student & Admin Review)
  submitDemoApplication: (payload: {
    scholarshipId: string;
    notes: string;
    attachedDocIds: string[];
    asDraft?: boolean;
  }) => void;
  updateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
  updateApplicationNotes: (appId: string, notes: string) => void;
  removeApplication: (appId: string) => void;

  reviewAdminApplication: (
    reviewId: string,
    patch: {
      status?: ApplicationStatus;
      internalNotes?: string;
      requestedDocsMessage?: string;
      historyAction?: string;
    },
  ) => void;
  verifyAdminAppDocument: (
    reviewId: string,
    docId: string,
    status: DocumentStatus,
    rejectionReason?: string,
  ) => void;

  // Awards & Distribution
  createAwardFromApplication: (reviewItem: AdminApplicationReviewItem) => void;
  updateAwardStatus: (
    awardId: string,
    status: AwardStatus,
    remarks?: string,
  ) => void;

  // Notifications & Auth
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  setDemoUser: (user: DemoAuthUser | null) => void;

  // Toasts
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const progressByStatus: Record<ApplicationStatus, number> = {
  Draft: 20,
  Submitted: 50,
  'Under Review': 68,
  'Documents Required': 55,
  Verified: 82,
  Approved: 94,
  Rejected: 100,
  Awarded: 100,
};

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
          requestedBy: 'Student Demo Submission',
          status: 'Pending Review',
          createdAt: '2026-11-24',
        },
      ],
      savedIds: INITIAL_SAVED_IDS,
      recentlyViewedIds: ['sch-dik-merit-fsc', 'sch-dik-need-support'],
      studentProfile: DEFAULT_STUDENT_PROFILE,
      applications: INITIAL_APPLICATIONS,
      adminApplications: INITIAL_ADMIN_APPLICATIONS,
      awards: INITIAL_AWARDS,
      notifications: INITIAL_NOTIFICATIONS,
      authUser: {
        id: 'stu-dik-01',
        name: 'Bilal Ahmad (Demo Student)',
        email: 'bilal.ahmad@demo-student.pk',
        role: 'student',
      },
      toasts: [],

      toggleSaveScholarship: (id) => {
        const exists = get().savedIds.includes(id);
        const scholarship = get().scholarships.find((s) => s.id === id);
        set((state) => ({
          savedIds: exists
            ? state.savedIds.filter((item) => item !== id)
            : [id, ...state.savedIds],
        }));
        get().pushToast({
          title: exists ? 'Removed from saved' : 'Scholarship saved',
          description: scholarship?.title,
          variant: exists ? 'info' : 'success',
        });
      },

      recordRecentlyViewed: (id) => {
        set((state) => ({
          recentlyViewedIds: [
            id,
            ...state.recentlyViewedIds.filter((item) => item !== id),
          ].slice(0, 6),
        }));
      },

      addScholarship: (scholarship) => {
        set((state) => ({ scholarships: [scholarship, ...state.scholarships] }));
        get().pushToast({
          title: 'Scholarship published',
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
        const target = get().scholarships.find((s) => s.id === id);
        set((state) => ({
          scholarships: state.scholarships.filter((item) => item.id !== id),
          savedIds: state.savedIds.filter((item) => item !== id),
        }));
        get().pushToast({
          title: 'Scholarship deleted',
          description: target?.title,
          variant: 'info',
        });
      },

      addInstitution: (inst) => {
        set((state) => ({ institutions: [inst, ...state.institutions] }));
        get().pushToast({
          title: 'Institution added to D.I. Khan directory',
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
        const target = get().institutions.find((i) => i.id === id);
        set((state) => ({
          institutions: state.institutions.filter((item) => item.id !== id),
        }));
        get().pushToast({
          title: 'Institution removed',
          description: target?.name,
          variant: 'info',
        });
      },

      requestInstitution: ({ institutionName, type, area }) => {
        const newReq: InstitutionRequest = {
          id: `req-inst-${Date.now()}`,
          institutionName,
          type,
          area,
          requestedBy: get().studentProfile.fullName,
          status: 'Pending Review',
          createdAt: new Date().toISOString().slice(0, 10),
        };
        set((state) => ({
          institutionRequests: [newReq, ...state.institutionRequests],
        }));
        get().pushToast({
          title: 'Institution request submitted (Demo)',
          description: `${institutionName} sent to admin review queue.`,
          variant: 'success',
        });
      },

      updateStudentProfile: (patch) => {
        set((state) => ({
          studentProfile: { ...state.studentProfile, ...patch },
        }));
        get().pushToast({
          title: 'Profile saved',
          description: 'Academic and personal details updated locally.',
          variant: 'success',
        });
      },

      addAcademicRecord: (record) => {
        set((state) => ({
          studentProfile: {
            ...state.studentProfile,
            academicHistory: [record, ...state.studentProfile.academicHistory],
          },
        }));
        get().pushToast({
          title: 'Academic record added',
          description: `${record.classLevel} · ${record.percentage}%`,
          variant: 'success',
        });
      },

      deleteAcademicRecord: (recordId) => {
        set((state) => ({
          studentProfile: {
            ...state.studentProfile,
            academicHistory: state.studentProfile.academicHistory.filter(
              (r) => r.id !== recordId,
            ),
          },
        }));
        get().pushToast({ title: 'Academic record removed', variant: 'info' });
      },

      addStudentDocument: (doc) => {
        set((state) => ({
          studentProfile: {
            ...state.studentProfile,
            documents: [doc, ...state.studentProfile.documents],
          },
        }));
        get().pushToast({
          title: 'Document uploaded (Demo)',
          description: doc.name,
          variant: 'success',
        });
      },

      removeStudentDocument: (docId) => {
        set((state) => ({
          studentProfile: {
            ...state.studentProfile,
            documents: state.studentProfile.documents.filter((d) => d.id !== docId),
          },
        }));
        get().pushToast({ title: 'Document deleted', variant: 'info' });
      },

      reviewStudentDocument: (docId, status, rejectionReason) => {
        set((state) => ({
          studentProfile: {
            ...state.studentProfile,
            documents: state.studentProfile.documents.map((d) =>
              d.id === docId
                ? {
                    ...d,
                    status,
                    rejectionReason: status === 'Rejected' ? rejectionReason : undefined,
                  }
                : d,
            ),
          },
        }));
        get().pushToast({
          title: `Document marked ${status}`,
          variant: status === 'Verified' ? 'success' : 'warning',
        });
      },

      submitDemoApplication: ({ scholarshipId, notes, attachedDocIds, asDraft = false }) => {
        const existing = get().applications.find((a) => a.scholarshipId === scholarshipId);
        const scholarship = get().scholarships.find((s) => s.id === scholarshipId);
        const profile = get().studentProfile;
        const today = new Date().toISOString().slice(0, 10);
        const nextStatus: ApplicationStatus = asDraft ? 'Draft' : 'Submitted';

        if (existing) {
          set((state) => ({
            applications: state.applications.map((a) =>
              a.id === existing.id
                ? {
                    ...a,
                    status: nextStatus,
                    notes,
                    attachedDocIds,
                    updatedAt: today,
                    submittedAt: asDraft ? a.submittedAt : today,
                    progressPercent: progressByStatus[nextStatus],
                  }
                : a,
            ),
          }));
        } else {
          const newApp: ScholarshipApplication = {
            id: `app-${Date.now()}`,
            scholarshipId,
            status: nextStatus,
            updatedAt: today,
            submittedAt: asDraft ? undefined : today,
            notes,
            progressPercent: progressByStatus[nextStatus],
            attachedDocIds,
            timeline: [
              { id: 't1', label: 'Eligibility & Marks Checked', date: today, completed: true },
              {
                id: 't2',
                label: `${attachedDocIds.length} Documents Attached`,
                date: today,
                completed: attachedDocIds.length > 0,
              },
              {
                id: 't3',
                label: asDraft ? 'Saved as Demo Draft' : 'Submitted (Frontend Demo Only)',
                date: today,
                completed: !asDraft,
              },
              { id: 't4', label: 'Admin Verification & Decision', date: 'Pending', completed: false },
            ],
          };

          const pct = Math.round((profile.obtainedMarks / profile.totalMarks) * 10000) / 100;
          const attachedDocs = profile.documents
            .filter((d) => attachedDocIds.includes(d.id))
            .map((d) => ({
              id: d.id,
              name: d.name,
              category: d.category,
              status: d.status,
              rejectionReason: d.rejectionReason,
            }));

          const newAdminReview: AdminApplicationReviewItem = {
            id: `rev-${Date.now()}`,
            scholarshipId,
            scholarshipTitle: scholarship?.title ?? 'Scholarship',
            studentId: profile.id,
            studentName: profile.fullName,
            guardianName: profile.guardianName,
            classLevel: profile.currentClass,
            schoolOrCollege: profile.schoolOrCollege,
            obtainedMarks: profile.obtainedMarks,
            totalMarks: profile.totalMarks,
            percentage: pct,
            monthlyIncomePkr: profile.monthlyFamilyIncomePkr,
            status: nextStatus,
            submittedAt: today,
            internalNotes: notes || 'Demo submission awaiting committee review.',
            documents: attachedDocs,
            history: [
              {
                id: `h-${Date.now()}`,
                action: asDraft ? 'Draft saved by student (Demo)' : 'Demo application submitted',
                date: today,
                by: 'Student Portal',
              },
            ],
          };

          set((state) => ({
            applications: [newApp, ...state.applications],
            adminApplications: [newAdminReview, ...state.adminApplications],
          }));
        }

        get().pushToast({
          title: asDraft
            ? 'Application draft saved (Demo)'
            : 'Demo application submitted!',
          description: scholarship?.title,
          variant: 'success',
        });
      },

      updateApplicationStatus: (appId, status) => {
        const today = new Date().toISOString().slice(0, 10);
        set((state) => ({
          applications: state.applications.map((app) =>
            app.id === appId
              ? {
                  ...app,
                  status,
                  updatedAt: today,
                  progressPercent: progressByStatus[status],
                }
              : app,
          ),
        }));
        get().pushToast({ title: `Status updated to ${status}`, variant: 'success' });
      },

      updateApplicationNotes: (appId, notes) => {
        const today = new Date().toISOString().slice(0, 10);
        set((state) => ({
          applications: state.applications.map((app) =>
            app.id === appId ? { ...app, notes, updatedAt: today } : app,
          ),
        }));
        get().pushToast({ title: 'Application notes saved', variant: 'success' });
      },

      removeApplication: (appId) => {
        set((state) => ({
          applications: state.applications.filter((app) => app.id !== appId),
        }));
        get().pushToast({ title: 'Application removed', variant: 'info' });
      },

      reviewAdminApplication: (reviewId, patch) => {
        const today = new Date().toISOString().slice(0, 10);
        const target = get().adminApplications.find((r) => r.id === reviewId);

        set((state) => ({
          adminApplications: state.adminApplications.map((item) => {
            if (item.id !== reviewId) return item;
            const nextHistory = patch.historyAction
              ? [
                  ...item.history,
                  {
                    id: `h-${Date.now()}`,
                    action: patch.historyAction,
                    date: today,
                    by: 'Admin Reviewer',
                  },
                ]
              : item.history;
            return {
              ...item,
              status: patch.status ?? item.status,
              internalNotes: patch.internalNotes ?? item.internalNotes,
              requestedDocsMessage:
                patch.requestedDocsMessage !== undefined
                  ? patch.requestedDocsMessage
                  : item.requestedDocsMessage,
              history: nextHistory,
            };
          }),
          // Sync student-side application status if same student & scholarship
          applications: target
            ? state.applications.map((app) =>
                app.scholarshipId === target.scholarshipId && patch.status
                  ? {
                      ...app,
                      status: patch.status,
                      updatedAt: today,
                      internalReviewNote: patch.internalNotes ?? app.internalReviewNote,
                      progressPercent: progressByStatus[patch.status],
                    }
                  : app,
              )
            : state.applications,
        }));

        get().pushToast({
          title: patch.status
            ? `Application marked ${patch.status}`
            : 'Review note saved',
          variant: 'success',
        });
      },

      verifyAdminAppDocument: (reviewId, docId, status, rejectionReason) => {
        set((state) => ({
          adminApplications: state.adminApplications.map((item) =>
            item.id === reviewId
              ? {
                  ...item,
                  documents: item.documents.map((d) =>
                    d.id === docId ? { ...d, status, rejectionReason } : d,
                  ),
                }
              : item,
          ),
        }));
        get().pushToast({
          title: `Document ${status}`,
          variant: status === 'Verified' ? 'success' : 'warning',
        });
      },

      createAwardFromApplication: (reviewItem) => {
        const exists = get().awards.some(
          (a) =>
            a.studentId === reviewItem.studentId &&
            a.scholarshipId === reviewItem.scholarshipId,
        );
        if (exists) {
          get().pushToast({
            title: 'Award record already exists',
            variant: 'info',
          });
          return;
        }
        const sch = get().scholarships.find((s) => s.id === reviewItem.scholarshipId);
        const benefitMap = {
          'Cash Stipend': 'Cash Stipend',
          'Fee Waiver': 'Fee Waiver',
          'Books & Materials': 'Books & Materials',
          'Mixed Support': 'Fee Waiver',
        } as const;
        const newAward: ScholarshipAwardRecord = {
          id: `awd-${Date.now()}`,
          studentId: reviewItem.studentId,
          studentName: reviewItem.studentName,
          classLevel: reviewItem.classLevel,
          schoolOrCollege: reviewItem.schoolOrCollege,
          scholarshipId: reviewItem.scholarshipId,
          scholarshipTitle: reviewItem.scholarshipTitle,
          benefitType: sch ? benefitMap[sch.benefitCategory] : 'Fee Waiver',
          awardValue: sch?.awardAmount ?? 'Configurable Grant Benefit',
          awardDate: new Date().toISOString().slice(0, 10),
          status: 'Approved',
          remarks: 'Awarded after admin verification.',
        };
        set((state) => ({
          awards: [newAward, ...state.awards],
        }));
        get().reviewAdminApplication(reviewItem.id, {
          status: 'Awarded',
          historyAction: 'Added to Scholarship Award & Distribution list',
        });
      },

      updateAwardStatus: (awardId, status, remarks) => {
        set((state) => ({
          awards: state.awards.map((a) =>
            a.id === awardId
              ? { ...a, status, remarks: remarks !== undefined ? remarks : a.remarks }
              : a,
          ),
        }));
        get().pushToast({
          title: `Award status: ${status}`,
          variant: 'success',
        });
      },

      markAllNotificationsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        }));
      },

      markNotificationRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n,
          ),
        }));
      },

      setDemoUser: (user) => set({ authUser: user }),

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
      name: 'edugrants-dik-state-v2',
      partialize: (state) => ({
        scholarships: state.scholarships,
        institutions: state.institutions,
        institutionRequests: state.institutionRequests,
        savedIds: state.savedIds,
        recentlyViewedIds: state.recentlyViewedIds,
        studentProfile: state.studentProfile,
        applications: state.applications,
        adminApplications: state.adminApplications,
        awards: state.awards,
        notifications: state.notifications,
        authUser: state.authUser,
      }),
    },
  ),
);
