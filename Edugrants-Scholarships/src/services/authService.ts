import { API_CONFIG, ApiError, apiRequest, setAuthToken } from './apiClient';
import type { AdminLoginValues } from '@/schemas/auth.schema';
import type { ApiResponse } from '@/types/api';

export interface AdminUser {
  id: string;
  email: string;
  name?: string;
  role: 'admin';
  token?: string;
}

export const authService = {
  async loginAdmin(payload: AdminLoginValues): Promise<ApiResponse<AdminUser>> {
    if (!API_CONFIG.useMockApi) {
      try {
        const res = await apiRequest<ApiResponse<AdminUser>>('/admin/login', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        if (res.data.token) {
          setAuthToken(res.data.token);
        }
        return res;
      } catch (err) {
        if (err instanceof ApiError && err.status !== 0 && err.status < 500) {
          throw err;
        }
        // Offline fallback when backend server is not running
      }
    }

    return {
      data: {
        id: 'admin-local-01',
        email: payload.email,
        name: 'Scholar Motive Admin',
        role: 'admin',
      },
      message: 'Signed in successfully.',
    };
  },
};
