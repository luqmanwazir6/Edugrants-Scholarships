import { useQuery } from '@tanstack/react-query';
import { scholarshipService } from '@/services/scholarshipService';
import { useAppStore } from '@/store/useAppStore';
import type { ScholarshipQueryParams } from '@/types/scholarship';

export function useScholarshipsQuery(params: ScholarshipQueryParams) {
  const storeCount = useAppStore((s) => s.scholarships.length);
  const storeSignature = useAppStore((s) =>
    s.scholarships.map((item) => `${item.id}:${item.title}:${item.deadline}`).join('|'),
  );

  return useQuery({
    queryKey: ['scholarships', params, storeCount, storeSignature],
    queryFn: () => scholarshipService.list(params),
    staleTime: 1000 * 60,
  });
}

export function useScholarshipDetailQuery(idOrSlug: string | undefined) {
  const storeSignature = useAppStore((s) =>
    s.scholarships.map((item) => `${item.id}:${item.title}`).join('|'),
  );

  return useQuery({
    queryKey: ['scholarship-detail', idOrSlug, storeSignature],
    queryFn: () => scholarshipService.getById(idOrSlug ?? ''),
    enabled: Boolean(idOrSlug),
  });
}
