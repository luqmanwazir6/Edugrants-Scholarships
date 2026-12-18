import { API_CONFIG, apiRequest } from './apiClient';
import { useAppStore } from '@/store/useAppStore';
import type { ApiResponse } from '@/types/api';
import type { SubmittedApplication } from '@/types/application';

export const adminService = {
  async listApplications(): Promise<ApiResponse<SubmittedApplication[]>> {
    if (!API_CONFIG.useMockApi) {
      try {
        return await apiRequest<ApiResponse<SubmittedApplication[]>>('/admin/applications');
      } catch {
        // Fallback to local store when offline
      }
    }
    return { data: useAppStore.getState().submittedApplications };
  },
};
