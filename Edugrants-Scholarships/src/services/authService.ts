import { API_CONFIG, apiRequest } from './apiClient';
import type { AdminLoginValues } from '@/schemas/auth.schema';
import type { ApiResponse } from '@/types/api';

export interface AdminUser {
  id: string;
  email: string;
  role: 'admin';
}

export const authService = {
  async loginAdmin(payload: AdminLoginValues): Promise<ApiResponse<AdminUser>> {
    if (!API_CONFIG.useMockApi) {
      return apiRequest<ApiResponse<AdminUser>>('/admin/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }
    return {
      data: {
        id: 'admin-demo-01',
        email: payload.email,
        role: 'admin',
      },
      message: 'Demo admin login successful',
    };
  },
};
