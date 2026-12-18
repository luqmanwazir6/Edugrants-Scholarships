import { API_CONFIG, apiRequest } from './apiClient';
import { useAppStore } from '@/store/useAppStore';
import type { ApiResponse } from '@/types/api';
import type { ClassLevel, Scholarship, ScholarshipQueryParams } from '@/types/scholarship';

export const scholarshipService = {
  async list(params: ScholarshipQueryParams = {}): Promise<ApiResponse<Scholarship[]>> {
    if (!API_CONFIG.useMockApi) {
      try {
        const qs = new URLSearchParams();
        Object.entries(params).forEach(([k, v]) => {
          if (v !== undefined && v !== '' && v !== 'all') qs.set(k, String(v));
        });
        return await apiRequest<ApiResponse<Scholarship[]>>(`/scholarships?${qs.toString()}`);
      } catch {
        // Fallback to local store when backend is offline
      }
    }

    const all = useAppStore.getState().scholarships;
    const search = params.search?.trim().toLowerCase() ?? '';
    const filtered = all.filter((item) => {
      if (search) {
        const hay = `${item.title} ${item.scholarshipType}`.toLowerCase();
        if (!hay.includes(search)) return false;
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
      if (params.status && params.status !== 'all' && item.status !== params.status) {
        return false;
      }
      return true;
    });

    return {
      data: filtered,
      meta: {
        total: filtered.length,
        page: 1,
        pageSize: filtered.length || 10,
        totalPages: 1,
      },
    };
  },
};
