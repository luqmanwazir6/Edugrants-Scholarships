import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { HomePage } from '@/pages/home/HomePage';

const ScholarshipsPage = lazy(() =>
  import('@/pages/scholarships/ScholarshipsPage').then((m) => ({
    default: m.ScholarshipsPage,
  })),
);
const ScholarshipDetailsPage = lazy(() =>
  import('@/pages/scholarship-details/ScholarshipDetailsPage').then((m) => ({
    default: m.ScholarshipDetailsPage,
  })),
);
const InstitutionsPage = lazy(() =>
  import('@/pages/institutions/InstitutionsPage').then((m) => ({
    default: m.InstitutionsPage,
  })),
);
const ApplyScholarshipPage = lazy(() =>
  import('@/pages/apply/ApplyScholarshipPage').then((m) => ({
    default: m.ApplyScholarshipPage,
  })),
);
const AboutPage = lazy(() =>
  import('@/pages/about/AboutPage').then((m) => ({
    default: m.AboutPage,
  })),
);
const LoginPage = lazy(() =>
  import('@/pages/auth/LoginPage').then((m) => ({
    default: m.LoginPage,
  })),
);
const SignupPage = lazy(() =>
  import('@/pages/auth/SignupPage').then((m) => ({
    default: m.SignupPage,
  })),
);
const ForgotPasswordPage = lazy(() =>
  import('@/pages/auth/ForgotPasswordPage').then((m) => ({
    default: m.ForgotPasswordPage,
  })),
);
const ResetPasswordPage = lazy(() =>
  import('@/pages/auth/ResetPasswordPage').then((m) => ({
    default: m.ResetPasswordPage,
  })),
);
const DashboardOverviewPage = lazy(() =>
  import('@/pages/dashboard/DashboardOverviewPage').then((m) => ({
    default: m.DashboardOverviewPage,
  })),
);
const SavedScholarshipsPage = lazy(() =>
  import('@/pages/dashboard/SavedScholarshipsPage').then((m) => ({
    default: m.SavedScholarshipsPage,
  })),
);
const ApplicationsPage = lazy(() =>
  import('@/pages/dashboard/ApplicationsPage').then((m) => ({
    default: m.ApplicationsPage,
  })),
);
const AcademicRecordsPage = lazy(() =>
  import('@/pages/dashboard/AcademicRecordsPage').then((m) => ({
    default: m.AcademicRecordsPage,
  })),
);
const DocumentsPage = lazy(() =>
  import('@/pages/dashboard/DocumentsPage').then((m) => ({
    default: m.DocumentsPage,
  })),
);
const ProfilePage = lazy(() =>
  import('@/pages/dashboard/ProfilePage').then((m) => ({
    default: m.ProfilePage,
  })),
);
const SettingsPage = lazy(() =>
  import('@/pages/dashboard/SettingsPage').then((m) => ({
    default: m.SettingsPage,
  })),
);
const AdminOverviewPage = lazy(() =>
  import('@/pages/admin/AdminOverviewPage').then((m) => ({
    default: m.AdminOverviewPage,
  })),
);
const AdminScholarshipsPage = lazy(() =>
  import('@/pages/admin/AdminScholarshipsPage').then((m) => ({
    default: m.AdminScholarshipsPage,
  })),
);
const AdminInstitutionsPage = lazy(() =>
  import('@/pages/admin/AdminInstitutionsPage').then((m) => ({
    default: m.AdminInstitutionsPage,
  })),
);
const AdminStudentsPage = lazy(() =>
  import('@/pages/admin/AdminStudentsPage').then((m) => ({
    default: m.AdminStudentsPage,
  })),
);
const AdminApplicationsPage = lazy(() =>
  import('@/pages/admin/AdminApplicationsPage').then((m) => ({
    default: m.AdminApplicationsPage,
  })),
);
const AdminDocumentsPage = lazy(() =>
  import('@/pages/admin/AdminDocumentsPage').then((m) => ({
    default: m.AdminDocumentsPage,
  })),
);
const AdminAwardsPage = lazy(() =>
  import('@/pages/admin/AdminAwardsPage').then((m) => ({
    default: m.AdminAwardsPage,
  })),
);
const AdminReportsPage = lazy(() =>
  import('@/pages/admin/AdminReportsPage').then((m) => ({
    default: m.AdminReportsPage,
  })),
);
const AdminSettingsPage = lazy(() =>
  import('@/pages/admin/AdminSettingsPage').then((m) => ({
    default: m.AdminSettingsPage,
  })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({
    default: m.NotFoundPage,
  })),
);

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F9FF]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#2F80ED]/25 border-t-[#2F80ED]" />
        <p className="text-xs font-semibold text-[#64748B]">Loading Edugrants...</p>
      </div>
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/scholarships" element={<ScholarshipsPage />} />
          <Route path="/scholarships/:id" element={<ScholarshipDetailsPage />} />
          <Route path="/institutions" element={<InstitutionsPage />} />
          <Route path="/apply" element={<ApplyScholarshipPage />} />
          <Route path="/apply/:slug" element={<ApplyScholarshipPage />} />
          <Route path="/about" element={<AboutPage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          <Route path="/dashboard" element={<DashboardOverviewPage />} />
          <Route path="/dashboard/saved" element={<SavedScholarshipsPage />} />
          <Route path="/dashboard/applications" element={<ApplicationsPage />} />
          <Route path="/dashboard/academic-records" element={<AcademicRecordsPage />} />
          <Route path="/dashboard/documents" element={<DocumentsPage />} />
          <Route path="/dashboard/profile" element={<ProfilePage />} />
          <Route path="/dashboard/settings" element={<SettingsPage />} />

          <Route path="/admin" element={<AdminOverviewPage />} />
          <Route path="/admin/students" element={<AdminStudentsPage />} />
          <Route path="/admin/institutions" element={<AdminInstitutionsPage />} />
          <Route path="/admin/scholarships" element={<AdminScholarshipsPage />} />
          <Route path="/admin/applications" element={<AdminApplicationsPage />} />
          <Route path="/admin/documents" element={<AdminDocumentsPage />} />
          <Route path="/admin/awards" element={<AdminAwardsPage />} />
          <Route path="/admin/reports" element={<AdminReportsPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
