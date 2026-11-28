import { API_CONFIG, apiRequest } from './apiClient';
import { useAppStore } from '@/store/useAppStore';
import type { ApiResponse } from '@/types/api';
import type { StudentProfile } from '@/types/student';

export const studentService = {
  async getProfile(): Promise<ApiResponse<StudentProfile>> {
    if (!API_CONFIG.useMockApi) {
      return apiRequest<ApiResponse<StudentProfile>>('/student/profile');
    }
    return { data: useAppStore.getState().studentProfile };
  },

  async updateProfile(patch: Partial<StudentProfile>): Promise<ApiResponse<StudentProfile>> {
    if (!API_CONFIG.useMockApi) {
      return apiRequest<ApiResponse<StudentProfile>>('/student/profile', {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
    }
    useAppStore.getState().updateStudentProfile(patch);
    return { data: useAppStore.getState().studentProfile };
  },
};
