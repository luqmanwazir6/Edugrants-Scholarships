import { API_CONFIG, apiRequest } from './apiClient';
import { useAppStore } from '@/store/useAppStore';
import type { ApiResponse } from '@/types/api';
import type { ClassLevel, Scholarship, ScholarshipQueryParams } from '@/types/scholarship';
import { daysUntil } from '@/utils/format';

export const scholarshipService = {
  async list(params: ScholarshipQueryParams = {}): Promise<ApiResponse<Scholarship[]>> {
    if (!API_CONFIG.useMockApi) {
      const qs = new URLSearchParams();
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== '' && v !== 'all') qs.set(k, String(v));
      });
      return apiRequest<ApiResponse<Scholarship[]>>(`/scholarships?${qs.toString()}`);
    }

    const all = useAppStore.getState().scholarships;
    const search = params.search?.trim().toLowerCase() ?? '';
    const filtered = all.filter((item) => {
      if (search) {
        const haystack = [
          item.title,
          item.scholarshipType,
          item.institutionScope,
          item.tehsil,
          ...item.eligibleInstitutions,
          ...item.classLevels,
          ...item.streams,
          ...item.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      if (
        params.institution &&
        params.institution !== 'all' &&
        !item.eligibleInstitutions.includes(params.institution)
      ) {
        return false;
      }
      if (
        params.institutionCategory &&
        params.institutionCategory !== 'all' &&
        item.institutionCategory !== params.institutionCategory
      ) {
        return false;
      }
      if (
        params.classLevel &&
        params.classLevel !== 'all' &&
        !item.classLevels.includes(params.classLevel as ClassLevel)
      ) {
        return false;
      }
      if (
        params.scholarshipType &&
        params.scholarshipType !== 'all' &&
        item.scholarshipType !== params.scholarshipType
      ) {
        return false;
      }
      if (
        params.status &&
        params.status !== 'all' &&
        item.status !== params.status
      ) {
        return false;
      }
      if (
        params.stream &&
        params.stream !== 'all' &&
        !item.streams.some((f) => f.toLowerCase() === params.stream?.toLowerCase())
      ) {
        return false;
      }
      if (
        params.eligibility &&
        params.eligibility !== 'all' &&
        !item.eligibilityTags.some((tag) => tag === params.eligibility)
      ) {
        return false;
      }
      if (
        params.maxMinPercentage !== undefined &&
        params.maxMinPercentage !== 'all' &&
        item.minPercentage > params.maxMinPercentage
      ) {
        return false;
      }
      if (params.deadlineWindow && params.deadlineWindow !== 'all') {
        const days = daysUntil(item.deadline);
        if (days === null || days < 0) return false;
        const limit =
          params.deadlineWindow === '30days'
            ? 30
            : params.deadlineWindow === '60days'
              ? 60
              : 90;
        if (days > limit) return false;
      }
      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      switch (params.sortBy) {
        case 'deadline-desc':
          return new Date(b.deadline).getTime() - new Date(a.deadline).getTime();
        case 'min-marks-asc':
          return a.minPercentage - b.minPercentage;
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'featured':
          return Number(b.featured) - Number(a.featured);
        case 'deadline-asc':
        default:
          return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      }
    });

    const page = params.page ?? 1;
    const pageSize = params.pageSize ?? 9;
    const start = (page - 1) * pageSize;
    const paged = sorted.slice(start, start + pageSize);

    return {
      data: paged,
      meta: {
        total: sorted.length,
        page,
        pageSize,
        totalPages: Math.max(1, Math.ceil(sorted.length / pageSize)),
      },
    };
  },

  async getById(idOrSlug: string): Promise<ApiResponse<Scholarship | null>> {
    if (!API_CONFIG.useMockApi) {
      return apiRequest<ApiResponse<Scholarship | null>>(`/scholarships/${idOrSlug}`);
    }
    const found =
      useAppStore
        .getState()
        .scholarships.find((s) => s.id === idOrSlug || s.slug === idOrSlug) ?? null;
    return { data: found };
  },
};
