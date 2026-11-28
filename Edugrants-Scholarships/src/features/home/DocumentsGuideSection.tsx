import { motion } from 'framer-motion';
import { CheckCircle2, FileCheck, FileText, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const docGroups = [
  {
    title: 'Academic & Identity (Core)',
    badge: 'Usually Required',
    variant: 'blue' as const,
    items: [
      'Previous Class DMC / Marksheet (Class 8, 9, 10, or 11)',
      'Student B-Form / NADRA Smart Card',
      'School or College Bonafide Certificate',
      'Parent / Guardian CNIC Copy',
    ],
  },
  {
    title: 'Financial & Special Support',
    badge: 'Scholarship-Specific',
    variant: 'yellow' as const,
    items: [
      'Income Certificate / Salary Slip (for Need-Based)',
      'Recent Electricity / Gas Utility Bill (if requested)',
      'NADRA Father Death Certificate (for Orphan Support)',
      'Institutional Fee Slip / Exam Challan (Optional / As Listed)',
    ],
  },
];

export function DocumentsGuideSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader
        eyebrow="Dynamic Document Checklist"
        title="Only upload what your scholarship requires"
        subtitle="Each scholarship sets its own Required and Optional documents. Students can track Uploaded, Pending, Verified, Missing, and Rejected statuses."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {docGroups.map((group, idx) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.38, delay: idx * 0.08 }}
            className="rounded-2xl border border-[#E5EAF2] bg-white p-7 shadow-sm"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2F80ED]/10 text-[#2F80ED]">
                  {idx === 0 ? (
                    <FileCheck className="h-5 w-5" />
                  ) : (
                    <FileText className="h-5 w-5" />
                  )}
                </div>
                <h3 className="text-lg font-bold text-[#14213D]">{group.title}</h3>
              </div>
              <Badge variant={group.variant}>{group.badge}</Badge>
            </div>

            <ul className="mt-5 space-y-3">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#64748B]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#69B3F0]/40 bg-white p-5 sm:flex-row">
        <div className="flex items-center gap-3 text-sm text-[#14213D]">
          <Info className="h-5 w-5 shrink-0 text-[#2F80ED]" />
          <span>
            Admins can mark any document Required or Optional per scholarship and
            provide clear rejection reasons if a re-upload is needed.
          </span>
        </div>
        <Link to="/dashboard/documents" className="shrink-0">
          <Button size="sm" variant="outline">
            Open Document Vault
          </Button>
        </Link>
      </div>
    </section>
  );
}
