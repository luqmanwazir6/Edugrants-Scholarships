import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { Modal } from '@/components/ui/Modal';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="border-t border-[#E5EAF2] bg-[#14213D] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-sm space-y-3">
            <BrandLogo light />
            <p className="text-sm text-slate-300">
              Simple educational scholarship support for Class 9, 10, 11, and 12
              students in Dera Ismail Khan, Pakistan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-slate-300">
            <Link to="/apply" className="transition hover:text-[#FFC928]">
              Apply
            </Link>
            <Link to="/status" className="transition hover:text-[#FFC928]">
              Check Status
            </Link>
            <Link to="/about" className="transition hover:text-[#FFC928]">
              About
            </Link>
            <Link to="/contact" className="transition hover:text-[#FFC928]">
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="cursor-pointer transition hover:text-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="cursor-pointer transition hover:text-white"
            >
              Terms
            </button>
            <Link
              to="/admin"
              className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white transition hover:border-[#FFC928] hover:text-[#FFC928]"
            >
              Admin Portal
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-slate-400 sm:text-left">
          © {CURRENT_YEAR} Scholar Motive · Dera Ismail Khan Student Scholarship Support (Frontend Demo).
        </div>
      </div>

      <Modal
        open={legalModal !== null}
        onClose={() => setLegalModal(null)}
        title={legalModal === 'privacy' ? 'Privacy Policy (Demo)' : 'Terms (Demo)'}
        size="md"
      >
        <div className="space-y-3 text-sm leading-relaxed text-[#64748B]">
          {legalModal === 'privacy' ? (
            <p>
              Scholar Motive stores demo student application drafts, documents, and payment
              references locally in your browser during this frontend phase. Secure
              server-side storage will be added in the backend phase.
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
