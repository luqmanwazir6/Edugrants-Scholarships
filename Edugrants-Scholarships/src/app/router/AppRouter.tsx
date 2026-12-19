import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { HomePage } from '@/pages/home/HomePage';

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
const ContactPage = lazy(() =>
  import('@/pages/contact/ContactPage').then((m) => ({
    default: m.ContactPage,
  })),
);
const StatusLookupPage = lazy(() =>
  import('@/pages/status/StatusLookupPage').then((m) => ({
    default: m.StatusLookupPage,
  })),
);
const StudentLoginPage = lazy(() =>
  import('@/pages/auth/StudentLoginPage').then((m) => ({
    default: m.StudentLoginPage,
  })),
);
const AdminOverviewPage = lazy(() =>
  import('@/pages/admin/AdminOverviewPage').then((m) => ({
    default: m.AdminOverviewPage,
  })),
);
const AdminApplicationsPage = lazy(() =>
  import('@/pages/admin/AdminApplicationsPage').then((m) => ({
    default: m.AdminApplicationsPage,
  })),
);
const AdminScholarshipsPage = lazy(() =>
  import('@/pages/admin/AdminScholarshipsPage').then((m) => ({
    default: m.AdminScholarshipsPage,
  })),
);
const AdminPaymentsPage = lazy(() =>
  import('@/pages/admin/AdminPaymentsPage').then((m) => ({
    default: m.AdminPaymentsPage,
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
    <div className="flex min-h-screen items-center justify-center bg-[#FFFFFF]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#E2E8F0] border-t-[#1D4ED8]" />
        <p className="text-xs font-semibold text-[#334155]">Loading Scholar Motive...</p>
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
          {/* Public Website */}
          <Route path="/" element={<HomePage />} />
          <Route path="/signin" element={<StudentLoginPage />} />
          <Route path="/apply" element={<ApplyScholarshipPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/status" element={<StatusLookupPage />} />

          {/* Protected Admin Console (Signed in via unified /signin) */}
          <Route path="/admin/login" element={<Navigate to="/signin" replace />} />
          <Route path="/admin" element={<AdminOverviewPage />} />
          <Route path="/admin/applications" element={<AdminApplicationsPage />} />
          <Route path="/admin/students" element={<Navigate to="/admin/applications" replace />} />
          <Route path="/admin/documents" element={<Navigate to="/admin/applications" replace />} />
          <Route path="/admin/scholarships" element={<AdminScholarshipsPage />} />
          <Route path="/admin/payments" element={<AdminPaymentsPage />} />
          <Route path="/admin/reports" element={<AdminReportsPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
