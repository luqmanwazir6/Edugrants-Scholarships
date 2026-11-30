import { API_CONFIG, apiRequest } from './apiClient';
import { useAppStore } from '@/store/useAppStore';
import type { ApiResponse } from '@/types/api';
import type { SubmittedApplication } from '@/types/application';

export const applicationService = {
  async list(): Promise<ApiResponse<SubmittedApplication[]>> {
    if (!API_CONFIG.useMockApi) {
      return apiRequest<ApiResponse<SubmittedApplication[]>>('/applications');
    }
    return { data: useAppStore.getState().submittedApplications };
  },

  async lookupByRefAndPhone(
    referenceNumber: string,
    phone: string,
  ): Promise<ApiResponse<SubmittedApplication | null>> {
    if (!API_CONFIG.useMockApi) {
      return apiRequest<ApiResponse<SubmittedApplication | null>>(
        `/applications/lookup?ref=${encodeURIComponent(referenceNumber)}&phone=${encodeURIComponent(phone)}`,
      );
    }
    const normRef = referenceNumber.trim().toUpperCase();
    const normPhone = phone.replace(/\D/g, '');
    const found =
      useAppStore
        .getState()
        .submittedApplications.find(
          (a) =>
            a.referenceNumber.toUpperCase() === normRef &&
            a.personal.phone.replace(/\D/g, '').endsWith(normPhone.slice(-8)),
        ) ?? null;
    return { data: found };
  },
};
