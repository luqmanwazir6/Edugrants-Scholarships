import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  MapPin,
  Phone,
  PlusCircle,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { useAppStore } from '@/store/useAppStore';
import type { InstitutionInfo, InstitutionType } from '@/types/scholarship';

export function InstitutionsPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [areaFilter, setAreaFilter] = useState('all');
  const [selectedInst, setSelectedInst] = useState<InstitutionInfo | null>(null);
  const [requestModalOpen, setRequestModalOpen] = useState(false);

  // Request Missing Institution form state
  const [reqName, setReqName] = useState('');
  const [reqType, setReqType] = useState<InstitutionType>('Government School');
  const [reqArea, setReqArea] = useState('');

  const institutions = useAppStore((s) => s.institutions);
  const scholarships = useAppStore((s) => s.scholarships);
  const requestInstitution = useAppStore((s) => s.requestInstitution);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return institutions.filter((inst) => {
      if (typeFilter !== 'all' && inst.type !== typeFilter) return false;
      if (areaFilter !== 'all' && inst.tehsil !== areaFilter) return false;
      if (!q) return true;
      return (
        inst.name.toLowerCase().includes(q) ||
        inst.area.toLowerCase().includes(q) ||
        inst.shortCode.toLowerCase().includes(q) ||
        inst.type.toLowerCase().includes(q)
      );
    });
  }, [institutions, search, typeFilter, areaFilter]);

  const handleRequestSubmit = () => {
    if (!reqName.trim() || !reqArea.trim()) return;
    requestInstitution({
      institutionName: reqName.trim(),
      type: reqType,
      area: reqArea.trim(),
    });
    setReqName('');
    setReqArea('');
    setRequestModalOpen(false);
  };

  const eligibleScholarshipsForSelected = selectedInst
    ? scholarships.filter(
        (s) =>
          s.institutionCategory === 'All D.I. Khan Institutions' ||
          s.eligibleInstitutions.includes(selectedInst.name),
      )
    : [];

  return (
    <PublicLayout>
      <section className="bg-gradient-to-r from-[#2F80ED] via-[#5BA6EE] to-[#69B3F0] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                <Building2 className="h-3.5 w-3.5 text-[#FFC928]" />
                District Dera Ismail Khan · Classes 9–12
              </span>
              <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Schools &amp; Colleges of Dera Ismail Khan
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-white/90 sm:text-base">
                Browse Government &amp; Private Schools, Colleges, Higher Secondary,
                and Tehsil campuses. Unverified demo entries are clearly marked and
                editable via Admin Console.
              </p>
            </div>
            <Button
              variant="accent"
              size="sm"
              onClick={() => setRequestModalOpen(true)}
              leftIcon={<PlusCircle className="h-4 w-4" />}
            >
              Request Missing School/College
            </Button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="relative sm:col-span-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search school or college..."
                aria-label="Search institutions"
                className="h-11 w-full rounded-xl bg-white pl-10 pr-4 text-sm text-[#14213D] placeholder:text-[#94A3B8] shadow focus:outline-none"
              />
            </div>
            <Select
              aria-label="Filter by institution type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              options={[
                { label: 'All Institution Types', value: 'all' },
                { label: 'Government School', value: 'Government School' },
                { label: 'Private School', value: 'Private School' },
                { label: 'Government College', value: 'Government College' },
                { label: 'Private College', value: 'Private College' },
                { label: 'Higher Secondary School', value: 'Higher Secondary School' },
                { label: 'Technical / Commerce', value: 'Technical / Commerce' },
              ]}
            />
            <Select
              aria-label="Filter by area or tehsil"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              options={[
                { label: 'All D.I. Khan Areas / Tehsils', value: 'all' },
                { label: 'D.I. Khan City', value: 'D.I. Khan City' },
                { label: 'Paharpur', value: 'Paharpur' },
                { label: 'Paroa', value: 'Paroa' },
                { label: 'Kulachi', value: 'Kulachi' },
                { label: 'Daraban', value: 'Daraban' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {filtered.length === 0 ? (
          <EmptyState
            title="No matching D.I. Khan institutions"
            description="Adjust your search or filters, or submit a request to add a missing school or college."
            action={
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearch('');
                    setTypeFilter('all');
                    setAreaFilter('all');
                  }}
                >
                  Clear Filters
                </Button>
                <Button onClick={() => setRequestModalOpen(true)}>
                  Request Missing Institution
                </Button>
              </div>
            }
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((inst) => (
              <Card
                key={inst.id}
                hoverable
                padding="none"
                className="flex flex-col overflow-hidden"
              >
                <div className="relative h-32 w-full overflow-hidden">
                  <img
                    src={inst.imageUrl}
                    alt={inst.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                    <Badge variant="navy">{inst.type}</Badge>
                    <Badge variant="sky">{inst.category}</Badge>
                  </div>
                  <div className="absolute right-3 top-3">
                    {inst.isDemoEntry ? (
                      <Badge variant="yellow">Demo Entry</Badge>
                    ) : (
                      <Badge variant="success">Verified Name</Badge>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="text-base font-bold text-[#14213D]">{inst.name}</h2>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#64748B]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#2F80ED]" />
                      <span>{inst.area}</span>
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                      {inst.highlight}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {inst.classesOffered.map((cls) => (
                        <span
                          key={cls}
                          className="rounded-md bg-[#F5F9FF] px-2 py-0.5 text-[11px] font-semibold text-[#2F80ED]"
                        >
                          {cls}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E5EAF2] pt-3.5">
                    <button
                      type="button"
                      onClick={() => setSelectedInst(inst)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#2F80ED] hover:underline"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <Link
                      to={`/scholarships?institution=${encodeURIComponent(inst.name)}`}
                      className="text-xs font-semibold text-[#14213D] hover:text-[#2F80ED]"
                    >
                      View Grants →
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Institution Detail Modal */}
      <Modal
        open={selectedInst !== null}
        onClose={() => setSelectedInst(null)}
        title={selectedInst?.name}
        description={`${selectedInst?.type ?? ''} · ${selectedInst?.tehsil ?? ''}`}
        size="lg"
      >
        {selectedInst && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <Badge variant="blue">{selectedInst.type}</Badge>
              <Badge variant="sky">{selectedInst.category}</Badge>
              {selectedInst.isDemoEntry ? (
                <Badge variant="yellow">Editable Demo Entry</Badge>
              ) : (
                <Badge variant="success">
                  <ShieldCheck className="h-3 w-3" />
                  Public D.I. Khan Directory
                </Badge>
              )}
            </div>

            <div className="grid gap-3 rounded-xl bg-[#F5F9FF] p-4 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#64748B]">Area / Location</p>
                <p className="font-bold text-[#14213D]">{selectedInst.area}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#64748B]">Contact Info</p>
                <p className="flex items-center gap-1.5 font-medium text-[#14213D]">
                  <Phone className="h-3.5 w-3.5 text-[#2F80ED]" />
                  {selectedInst.contactInfo}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs font-semibold text-[#64748B]">Classes Covered</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {selectedInst.classesOffered.map((c) => (
                    <Badge key={c} variant="navy">
                      {c}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#14213D]">
                Eligible Demo Scholarships ({eligibleScholarshipsForSelected.length})
              </h3>
              <div className="mt-2.5 space-y-2">
                {eligibleScholarshipsForSelected.map((s) => (
                  <Link
                    key={s.id}
                    to={`/scholarships/${s.slug}`}
                    onClick={() => setSelectedInst(null)}
                    className="flex items-center justify-between rounded-xl border border-[#E5EAF2] p-3 text-xs transition hover:border-[#2F80ED]"
                  >
                    <div>
                      <p className="font-bold text-[#14213D]">{s.title}</p>
                      <p className="text-[#64748B]">
                        {s.classLevels.join(', ')} · Min {s.minPercentage}%
                      </p>
                    </div>
                    <span className="font-semibold text-[#2F80ED]">Inspect →</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Request Missing Institution Modal */}
      <Modal
        open={requestModalOpen}
        onClose={() => setRequestModalOpen(false)}
        title="Request Missing D.I. Khan School or College"
        description="Frontend demo flow: submit an institution request for administrator review."
        size="sm"
      >
        <div className="space-y-4">
          <Input
            label="School / College Full Name"
            placeholder="e.g., Govt. High School Mandhra Saidan"
            value={reqName}
            onChange={(e) => setReqName(e.target.value)}
          />
          <Select
            label="Institution Type"
            value={reqType}
            onChange={(e) => setReqType(e.target.value as InstitutionType)}
            options={[
              { label: 'Government School', value: 'Government School' },
              { label: 'Private School', value: 'Private School' },
              { label: 'Government College', value: 'Government College' },
              { label: 'Private College', value: 'Private College' },
              { label: 'Higher Secondary School', value: 'Higher Secondary School' },
              { label: 'Technical / Commerce', value: 'Technical / Commerce' },
            ]}
          />
          <Input
            label="Location / Area in D.I. Khan"
            placeholder="e.g., Tehsil Paharpur / Circular Road"
            value={reqArea}
            onChange={(e) => setReqArea(e.target.value)}
          />
          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="outline" onClick={() => setRequestModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleRequestSubmit}>Submit Request (Demo)</Button>
          </div>
        </div>
      </Modal>
    </PublicLayout>
  );
}
