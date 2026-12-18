import { API_CONFIG, ApiError, apiRequest } from './apiClient';
import { useAppStore } from '@/store/useAppStore';
import type { ApiResponse } from '@/types/api';
import type { SubmittedApplication } from '@/types/application';

export const applicationService = {
  async lookupByRefAndPhone(
    referenceNumber: string,
    phone: string,
  ): Promise<ApiResponse<SubmittedApplication | null>> {
    if (!API_CONFIG.useMockApi) {
      try {
        return await apiRequest<ApiResponse<SubmittedApplication | null>>(
          `/applications/lookup?ref=${encodeURIComponent(referenceNumber)}&phone=${encodeURIComponent(phone)}`,
        );
      } catch (err) {
        if (err instanceof ApiError && err.status !== 0 && err.status < 500) {
          throw err;
        }
        // Fallback to local store when offline
      }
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
