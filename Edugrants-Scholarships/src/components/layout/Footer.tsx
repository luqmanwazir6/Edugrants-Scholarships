import { useState } from 'react';
import { Code2, Globe, Mail, MapPin, MessageCircle, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { Modal } from '@/components/ui/Modal';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="border-t border-[#E5EAF2] bg-[#14213D] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo light />
            <p className="text-sm leading-relaxed text-slate-300">
              A local scholarship management and student support platform for Class
              9, 10, 11, and 12 students across Dera Ismail Khan, Pakistan.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                { label: 'Portal', icon: Globe },
                { label: 'Student Support', icon: MessageCircle },
                { label: 'Share', icon: Share2 },
                { label: 'Platform Docs', icon: Code2 },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href="#footer-social"
                    onClick={(e) => e.preventDefault()}
                    aria-label={item.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-[#69B3F0] hover:bg-[#2F80ED] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="transition hover:text-[#FFC928]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/scholarships" className="transition hover:text-[#FFC928]">
                  Scholarships (Classes 9–12)
                </Link>
              </li>
              <li>
                <Link to="/institutions" className="transition hover:text-[#FFC928]">
                  D.I. Khan Schools &amp; Colleges
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-[#FFC928]">
                  About Edugrants
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Student &amp; Admin Portals
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/dashboard" className="transition hover:text-[#FFC928]">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/dashboard/academic-records" className="transition hover:text-[#FFC928]">
                  Marks &amp; Academic Records
                </Link>
              </li>
              <li>
                <Link to="/dashboard/documents" className="transition hover:text-[#FFC928]">
                  Student Documents Vault
                </Link>
              </li>
              <li>
                <Link to="/dashboard/applications" className="transition hover:text-[#FFC928]">
                  My Applications
                </Link>
              </li>
              <li>
                <Link to="/admin" className="transition hover:text-[#FFC928]">
                  Admin Management Console
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Dera Ismail Khan Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#69B3F0]" />
                <span>support@edugrants-dik.example</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#69B3F0]" />
                <span>Dera Ismail Khan, Khyber Pakhtunkhwa, Pakistan</span>
              </li>
            </ul>
            <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-xs leading-relaxed text-slate-300">
              Frontend demo phase: scholarship awards, amounts, and document uploads
              are simulated locally until backend integration.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© {CURRENT_YEAR} Edugrants — Dera Ismail Khan Student Scholarship Platform.</p>
          <div className="flex items-center gap-6">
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
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      <Modal
        open={legalModal !== null}
        onClose={() => setLegalModal(null)}
        title={legalModal === 'privacy' ? 'Privacy Policy (Demo)' : 'Terms of Service (Demo)'}
        size="md"
      >
        <div className="space-y-3 text-sm leading-relaxed text-[#64748B]">
          {legalModal === 'privacy' ? (
            <>
              <p>
                Edugrants stores student profile details, Class 9–12 marks, demo
                documents, and application tracking data locally in your browser
                during this frontend phase.
              </p>
              <p>
                No sensitive personal records or real payments are processed until
                the secure backend phase is implemented.
              </p>
            </>
          ) : (
            <>
              <p>
                All scholarship listings, amounts, and institution demo entries in
                this frontend are configurable placeholders designed for Dera Ismail
                Khan Class 9–12 scholarship workflows.
              </p>
              <p>
                Admin review and award status actions operate on local demo state.
              </p>
            </>
          )}
        </div>
      </Modal>
    </footer>
  );
}
