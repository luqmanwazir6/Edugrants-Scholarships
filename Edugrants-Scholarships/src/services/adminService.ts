import { ADMIN_ACTIVITIES, ADMIN_STUDENTS } from '@/data/admin';
import { API_CONFIG, apiRequest } from './apiClient';
import type { AdminActivity, AdminStudentRecord } from '@/types/admin';
import type { ApiResponse } from '@/types/api';

export const adminService = {
  async listStudents(): Promise<ApiResponse<AdminStudentRecord[]>> {
    if (!API_CONFIG.useMockApi) {
      return apiRequest<ApiResponse<AdminStudentRecord[]>>('/admin/students');
    }
    return { data: ADMIN_STUDENTS };
  },

  async listActivities(): Promise<ApiResponse<AdminActivity[]>> {
    if (!API_CONFIG.useMockApi) {
      return apiRequest<ApiResponse<AdminActivity[]>>('/admin/activities');
    }
    return { data: ADMIN_ACTIVITIES };
  },
};
