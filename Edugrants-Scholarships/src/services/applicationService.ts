import { API_CONFIG, apiRequest } from './apiClient';
import { useAppStore } from '@/store/useAppStore';
import type { ApiResponse } from '@/types/api';
import type { ApplicationStatus, ScholarshipApplication } from '@/types/application';

export const applicationService = {
  async list(): Promise<ApiResponse<ScholarshipApplication[]>> {
    if (!API_CONFIG.useMockApi) {
      return apiRequest<ApiResponse<ScholarshipApplication[]>>('/applications');
    }
    return { data: useAppStore.getState().applications };
  },

  async updateStatus(
    appId: string,
    status: ApplicationStatus,
  ): Promise<ApiResponse<ScholarshipApplication[]>> {
    if (!API_CONFIG.useMockApi) {
      return apiRequest<ApiResponse<ScholarshipApplication[]>>(`/applications/${appId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
    }
    useAppStore.getState().updateApplicationStatus(appId, status);
    return { data: useAppStore.getState().applications };
  },
};
