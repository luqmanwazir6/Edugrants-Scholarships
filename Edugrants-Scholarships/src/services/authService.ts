import { API_CONFIG, apiRequest } from './apiClient';
import type { ApiResponse } from '@/types/api';
import type { DemoAuthUser } from '@/types/student';
import type { LoginFormValues, SignupFormValues } from '@/schemas/auth.schema';

export const authService = {
  async login(payload: LoginFormValues): Promise<ApiResponse<DemoAuthUser>> {
    if (!API_CONFIG.useMockApi) {
      return apiRequest<ApiResponse<DemoAuthUser>>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }
    return {
      data: {
        id: 'stu-demo-01',
        name: payload.email.split('@')[0] || 'Student',
        email: payload.email,
        role: 'student',
      },
      message: 'Demo login successful (frontend placeholder)',
    };
  },

  async signup(payload: SignupFormValues): Promise<ApiResponse<DemoAuthUser>> {
    if (!API_CONFIG.useMockApi) {
      return apiRequest<ApiResponse<DemoAuthUser>>('/auth/signup', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }
    return {
      data: {
        id: `stu-${Date.now()}`,
        name: payload.fullName,
        email: payload.email,
        role: 'student',
      },
      message: 'Demo account created (frontend placeholder)',
    };
  },
};
