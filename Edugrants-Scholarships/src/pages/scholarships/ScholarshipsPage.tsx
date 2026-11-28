import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { Pagination } from '@/components/ui/Pagination';
import { Select } from '@/components/ui/Select';
import { ScholarshipCardSkeleton } from '@/components/ui/Skeleton';
import { ScholarshipCard } from '@/features/scholarships/ScholarshipCard';
import { ScholarshipFilters } from '@/features/scholarships/ScholarshipFilters';
import { ScholarshipListCard } from '@/features/scholarships/ScholarshipListCard';
import { useDebounce } from '@/hooks/useDebounce';
import { useScholarshipsQuery } from '@/hooks/useScholarships';
import { useAppStore } from '@/store/useAppStore';
import type { ScholarshipQueryParams, ScholarshipSortOption } from '@/types/scholarship';

export function ScholarshipsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const urlSearch = searchParams.get('search') ?? '';
  const [searchDraft, setSearchDraft] = useState<string | null>(null);
  const searchInput = searchDraft ?? urlSearch;
  const debouncedSearch = useDebounce(searchInput, 220);

  const filters: ScholarshipQueryParams = useMemo(
    () => ({
      institution: searchParams.get('institution') ?? 'all',
      institutionCategory: searchParams.get('institutionCategory') ?? 'all',
      classLevel: searchParams.get('classLevel') ?? 'all',
      scholarshipType: searchParams.get('scholarshipType') ?? 'all',
      status: searchParams.get('status') ?? 'all',
      eligibility: searchParams.get('eligibility') ?? 'all',
      deadlineWindow:
        (searchParams.get('deadlineWindow') as ScholarshipQueryParams['deadlineWindow']) ??
        'all',
      sortBy: (searchParams.get('sortBy') as ScholarshipSortOption) ?? 'deadline-asc',
      page: Number(searchParams.get('page') ?? 1) || 1,
      pageSize: 6,
      search: debouncedSearch,
    }),
    [searchParams, debouncedSearch],
  );

  const { data, isLoading, isError, refetch } = useScholarshipsQuery(filters);
  const institutionsList = useAppStore((s) => s.institutions);

  const institutionNames = useMemo(
    () => institutionsList.map((i) => i.name).sort(),
    [institutionsList],
  );

  const activeFilterCount = useMemo(() => {
    let count = debouncedSearch ? 1 : 0;
    if (filters.institution && filters.institution !== 'all') count++;
    if (filters.institutionCategory && filters.institutionCategory !== 'all') count++;
    if (filters.classLevel && filters.classLevel !== 'all') count++;
    if (filters.scholarshipType && filters.scholarshipType !== 'all') count++;
    if (filters.status && filters.status !== 'all') count++;
    if (filters.eligibility && filters.eligibility !== 'all') count++;
    if (filters.deadlineWindow && filters.deadlineWindow !== 'all') count++;
    return count;
  }, [filters, debouncedSearch]);

  const updateFilter = (patch: Partial<ScholarshipQueryParams>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([key, val]) => {
      if (val === undefined || val === '' || val === 'all' || (key === 'page' && val === 1)) {
        next.delete(key);
      } else {
        next.set(key, String(val));
      }
    });
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchDraft(null);
    setSearchParams({}, { replace: true });
  };

  const scholarships = data?.data ?? [];
  const totalCount = data?.meta?.total ?? 0;
  const totalPages = data?.meta?.totalPages ?? 1;

  return (
    <PublicLayout>
      <section className="bg-gradient-to-r from-[#2F80ED] via-[#5BA6EE] to-[#69B3F0] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            D.I. Khan Scholarship Discovery (Classes 9–12)
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-white/90 sm:text-base">
            Filter demo scholarship opportunities by class (9, 10, 11, 12), D.I.
            Khan school or college, support type, minimum marks %, and deadline.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchDraft(val);
                  updateFilter({ search: val, page: 1 });
                }}
                placeholder="Search by Class 9–12, school/college (GC-1, Wensam, GGDC), merit or need-based..."
                aria-label="Search scholarships"
                className="h-12 w-full rounded-2xl border border-white/30 bg-white pl-12 pr-10 text-sm text-[#14213D] placeholder:text-[#94A3B8] shadow-lg focus:outline-none focus:ring-4 focus:ring-white/40"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchDraft('');
                    updateFilter({ search: '', page: 1 });
                  }}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#64748B] hover:bg-[#F5F9FF]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <Button
              variant="accent"
              size="lg"
              pill={false}
              className="rounded-2xl lg:hidden"
              onClick={() => setMobileFiltersOpen(true)}
              leftIcon={<SlidersHorizontal className="h-4 w-4" />}
            >
              Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[290px_1fr]">
          <aside className="hidden h-fit rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-sm lg:sticky lg:top-24 lg:block">
            <ScholarshipFilters
              filters={filters}
              institutions={institutionNames}
              onChange={updateFilter}
              onReset={resetFilters}
              activeCount={activeFilterCount}
            />
          </aside>

          <div className="space-y-6">
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5EAF2] bg-white p-4 sm:flex-row sm:items-center">
              <p className="text-sm font-medium text-[#64748B]">
                Showing{' '}
                <span className="font-bold text-[#14213D]">{scholarships.length}</span>{' '}
                of <span className="font-bold text-[#14213D]">{totalCount}</span>{' '}
                D.I. Khan Class 9–12 demo scholarships
              </p>

              <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
                <div className="w-48">
                  <Select
                    aria-label="Sort scholarships"
                    value={filters.sortBy ?? 'deadline-asc'}
                    onChange={(e) =>
                      updateFilter({
                        sortBy: e.target.value as ScholarshipSortOption,
                        page: 1,
                      })
                    }
                    options={[
                      { label: 'Deadline (Soonest)', value: 'deadline-asc' },
                      { label: 'Lowest Min Marks %', value: 'min-marks-asc' },
                      { label: 'Featured First', value: 'featured' },
                      { label: 'Title (A–Z)', value: 'title-asc' },
                    ]}
                  />
                </div>

                <div className="flex items-center rounded-xl border border-[#E5EAF2] bg-[#F5F9FF] p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    className={`cursor-pointer rounded-lg p-2 transition ${
                      viewMode === 'grid'
                        ? 'bg-white text-[#2F80ED] shadow-xs'
                        : 'text-[#64748B]'
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    className={`cursor-pointer rounded-lg p-2 transition ${
                      viewMode === 'list'
                        ? 'bg-white text-[#2F80ED] shadow-xs'
                        : 'text-[#64748B]'
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {isLoading ? (
              <div className="grid gap-6 md:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <ScholarshipCardSkeleton key={i} />
                ))}
              </div>
            ) : isError ? (
              <ErrorState onRetry={() => refetch()} />
            ) : scholarships.length === 0 ? (
              <EmptyState
                title="No scholarships match your filters"
                description="Try clearing a few filters or broadening your search to inspect all Class 9–12 demo scholarships."
                action={<Button onClick={resetFilters}>Reset All Filters</Button>}
              />
            ) : viewMode === 'grid' ? (
              <div className="grid gap-6 md:grid-cols-2">
                {scholarships.map((item, idx) => (
                  <ScholarshipCard key={item.id} scholarship={item} index={idx} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {scholarships.map((item) => (
                  <ScholarshipListCard key={item.id} scholarship={item} />
                ))}
              </div>
            )}

            <Pagination
              currentPage={filters.page ?? 1}
              totalPages={totalPages}
              onPageChange={(page) => {
                updateFilter({ page });
                window.scrollTo({ top: 180, behavior: 'smooth' });
              }}
            />
          </div>
        </div>
      </section>

      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-[#14213D]/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-10 w-80 max-w-[85vw] overflow-y-auto bg-white p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[#E5EAF2] pb-3">
                <span className="font-bold text-[#14213D]">Filters</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters drawer"
                  className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F5F9FF]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ScholarshipFilters
                filters={filters}
                institutions={institutionNames}
                onChange={updateFilter}
                onReset={resetFilters}
                activeCount={activeFilterCount}
              />
              <Button
                className="mt-6 w-full"
                onClick={() => setMobileFiltersOpen(false)}
              >
                Show {totalCount} Results
              </Button>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </PublicLayout>
  );
}
