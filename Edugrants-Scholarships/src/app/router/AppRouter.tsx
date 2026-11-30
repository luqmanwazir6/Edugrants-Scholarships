import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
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
const AdminLoginPage = lazy(() =>
  import('@/pages/admin/AdminLoginPage').then((m) => ({
    default: m.AdminLoginPage,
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
const AdminStudentsPage = lazy(() =>
  import('@/pages/admin/AdminStudentsPage').then((m) => ({
    default: m.AdminStudentsPage,
  })),
);
const AdminInstitutionsPage = lazy(() =>
  import('@/pages/admin/AdminInstitutionsPage').then((m) => ({
    default: m.AdminInstitutionsPage,
  })),
);
const AdminScholarshipsPage = lazy(() =>
  import('@/pages/admin/AdminScholarshipsPage').then((m) => ({
    default: m.AdminScholarshipsPage,
  })),
);
const AdminDocumentsPage = lazy(() =>
  import('@/pages/admin/AdminDocumentsPage').then((m) => ({
    default: m.AdminDocumentsPage,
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
    <div className="flex min-h-screen items-center justify-center bg-[#F5F9FF]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#2F80ED]/25 border-t-[#2F80ED]" />
        <p className="text-xs font-semibold text-[#64748B]">Loading Scholar Motive...</p>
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
          {/* Simple Public Website */}
          <Route path="/" element={<HomePage />} />
          <Route path="/apply" element={<ApplyScholarshipPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/status" element={<StatusLookupPage />} />

          {/* Protected Admin Console (Demo Gate) */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminOverviewPage />} />
          <Route path="/admin/applications" element={<AdminApplicationsPage />} />
          <Route path="/admin/students" element={<AdminStudentsPage />} />
          <Route path="/admin/institutions" element={<AdminInstitutionsPage />} />
          <Route path="/admin/scholarships" element={<AdminScholarshipsPage />} />
          <Route path="/admin/documents" element={<AdminDocumentsPage />} />
          <Route path="/admin/payments" element={<AdminPaymentsPage />} />
          <Route path="/admin/reports" element={<AdminReportsPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
