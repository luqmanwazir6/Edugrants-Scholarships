import { useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { Modal } from '@/components/ui/Modal';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand & Short Description */}
          <div className="space-y-3">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-[#334155]">
              Simple educational scholarship support for Class 9, 10, 11, and 12
              students in Dera Ismail Khan, Pakistan.
            </p>
          </div>

          {/* Contact Information */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#102A43]">
              Contact Information
            </h3>
            <ul className="space-y-2.5 text-sm text-[#334155]">
              <li>
                <a
                  href="tel:03369057588"
                  className="inline-flex items-center gap-2 transition hover:text-[#1D4ED8]"
                >
                  <Phone className="h-4 w-4 text-[#1D4ED8]" />
                  <span>03369057588</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:scholarmotive2@gmail.com"
                  className="inline-flex items-center gap-2 transition hover:text-[#1D4ED8]"
                >
                  <Mail className="h-4 w-4 text-[#1D4ED8]" />
                  <span>scholarmotive2@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#102A43]">
              Platform Links
            </h3>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm font-medium text-[#334155]">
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
                className="rounded-full border border-[#E2E8F0] px-3 py-1 text-xs font-semibold text-[#102A43] transition hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                Admin Portal
              </Link>
            </div>
          </div>
        </div>

        {/* Creator Credit & Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B] sm:flex-row">
          <p>
            © {CURRENT_YEAR} Scholar Motive. All rights reserved.
          </p>
          <p className="font-semibold text-[#102A43]">
            Designed and Developed by Muhammad Luqman
          </p>
        </div>
      </div>

      <Modal
        open={legalModal !== null}
        onClose={() => setLegalModal(null)}
        title={legalModal === 'privacy' ? 'Privacy Policy (Demo)' : 'Terms (Demo)'}
        size="md"
      >
        <div className="space-y-3 text-sm leading-relaxed text-[#334155]">
          {legalModal === 'privacy' ? (
            <p>
              Scholar Motive stores demo student application drafts, documents, and
              payment references locally in your browser during this frontend phase.
              Secure server-side storage will be added in the backend phase.
            </p>
          ) : (
            <p>
              Scholarship programs, application fees, and manual payment instructions
              shown in this frontend are demo placeholders configured through the
              Admin Settings panel.
            </p>
          )}
        </div>
      </Modal>
    </footer>
  );
}
