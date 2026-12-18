import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { Modal } from '@/components/ui/Modal';
import { useAppStore } from '@/store/useAppStore';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const adminSettings = useAppStore((s) => s.adminSettings);

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-[#475569]">
              Official scholarship support portal for Class 9, Class 10, 1st Year, and
              2nd Year students across Dera Ismail Khan, Pakistan.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1F56]">
              Contact Information
            </h3>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                <span>{adminSettings.district}</span>
              </li>
              <li>
                <a
                  href={`tel:${adminSettings.contactPhone}`}
                  className="inline-flex items-center gap-2 transition hover:text-[#1D4ED8]"
                >
                  <Phone className="h-4 w-4 text-[#1D4ED8]" />
                  <span>{adminSettings.contactPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${adminSettings.contactEmail}`}
                  className="inline-flex items-center gap-2 transition hover:text-[#1D4ED8]"
                >
                  <Mail className="h-4 w-4 text-[#1D4ED8]" />
                  <span>{adminSettings.contactEmail}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1F56]">
              Platform Links
            </h3>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm font-medium text-[#475569]">
              <Link to="/apply" className="transition hover:text-[#1D4ED8]">
                Apply
              </Link>
              <Link to="/status" className="transition hover:text-[#1D4ED8]">
                Check Status
              </Link>
              <Link to="/about" className="transition hover:text-[#1D4ED8]">
                About
              </Link>
              <Link to="/contact" className="transition hover:text-[#1D4ED8]">
                Contact
              </Link>
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="cursor-pointer transition hover:text-[#1D4ED8]"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="cursor-pointer transition hover:text-[#1D4ED8]"
              >
                Terms
              </button>
              <Link
                to="/admin"
                className="rounded-full border border-[#E2E8F0] px-3 py-1 text-xs font-semibold text-[#0B1F56] transition hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                Admin Portal
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B] sm:flex-row">
          <p>© {CURRENT_YEAR} Scholar Motive. All rights reserved.</p>
          <p className="font-semibold text-[#0B1F56]">
            Scholar Motive Scholarship Program · Dera Ismail Khan
          </p>
        </div>
      </div>

      <Modal
        open={legalModal !== null}
        onClose={() => setLegalModal(null)}
        title={legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Application'}
        size="md"
      >
        <div className="space-y-3 text-sm leading-relaxed text-[#334155]">
          {legalModal === 'privacy' ? (
            <p>
              Scholar Motive collects student personal details, academic marks,
              supporting documents, and fee verification records solely for evaluating
              Class 9–12 scholarship applications. Uploaded records are reviewed only by
              authorized scholarship administrators.
            </p>
          ) : (
            <p>
              Applicants must belong to Class 9, Class 10, 1st Year (Class 11), or 2nd
              Year (Class 12) and provide accurate marks and authentic payment proof
              (Transaction ID, sender mobile number, account title, and screenshot) where
              applicable. False information may result in application rejection.
            </p>
          )}
        </div>
      </Modal>
    </footer>
  );
}
