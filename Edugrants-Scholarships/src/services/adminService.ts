import { API_CONFIG, apiRequest } from './apiClient';
import { useAppStore } from '@/store/useAppStore';
import type { ApiResponse } from '@/types/api';
import type { SubmittedApplication } from '@/types/application';

export const adminService = {
  async listApplications(): Promise<ApiResponse<SubmittedApplication[]>> {
    if (!API_CONFIG.useMockApi) {
      return apiRequest<ApiResponse<SubmittedApplication[]>>('/admin/applications');
    }
    return { data: useAppStore.getState().submittedApplications };
  },
};
