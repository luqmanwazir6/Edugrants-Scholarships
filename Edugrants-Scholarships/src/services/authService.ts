import { API_CONFIG, ApiError, apiRequest, setAuthToken } from './apiClient';
import type {
  AdminLoginValues,
  StudentLoginValues,
  StudentRegisterValues,
} from '@/schemas/auth.schema';
import { useAppStore } from '@/store/useAppStore';
import type { ApiResponse } from '@/types/api';

export interface AdminUser {
  id: string;
  email: string;
  name?: string;
  role: 'admin';
  token?: string;
}

export interface StudentUser {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  role: 'student';
  token?: string;
}

export type UnifiedAuthUser = AdminUser | StudentUser;

const FALLBACK_ADMIN_EMAIL = 'admin@scholarmotive.pk';
const FALLBACK_ADMIN_PASS = 'ScholarAdmin@2026';

function cleanPhone(value = ''): string {
  return value.replace(/\D/g, '');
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
        const isBackendValidationOrAuthError =
          err instanceof ApiError &&
          (err.status === 400 || err.status === 401 || err.status === 403);
        if (isBackendValidationOrAuthError) {
          throw err;
        }
      }
    }

    if (
      payload.email.trim().toLowerCase() !== FALLBACK_ADMIN_EMAIL ||
      payload.password !== FALLBACK_ADMIN_PASS
    ) {
      throw new ApiError({
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid admin email or password.',
        status: 401,
      });
    }

    return {
      data: {
        id: 'admin-local-01',
        email: payload.email.trim().toLowerCase(),
        name: 'Scholar Motive Admin',
        role: 'admin',
      },
      message: 'Signed in successfully.',
    };
  },

  async registerStudent(
    payload: StudentRegisterValues,
  ): Promise<ApiResponse<StudentUser>> {
    if (!API_CONFIG.useMockApi) {
      try {
        return await apiRequest<ApiResponse<StudentUser>>('/student/register', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      } catch (err) {
        const isBackendValidationOrConflict =
          err instanceof ApiError &&
          (err.status === 400 || err.status === 409 || err.status === 422);
        if (isBackendValidationOrConflict) {
          throw err;
        }
      }
    }

    const store = useAppStore.getState();
    const digits = cleanPhone(payload.phone);
    const exists = store.localStudentAccounts.find(
      (acc) => cleanPhone(acc.phone) === digits,
    );
    if (exists) {
      throw new ApiError({
        code: 'ALREADY_EXISTS',
        message:
          'An account with this mobile number already exists. Please Sign In.',
        status: 409,
      });
    }

    const created = {
      id: `stu-${Date.now()}`,
      fullName: payload.fullName.trim(),
      phone: payload.phone.trim(),
      email: (payload.email || '').trim().toLowerCase(),
      password: payload.password,
    };
    store.registerLocalStudentAccount(created);

    return {
      data: {
        id: created.id,
        fullName: created.fullName,
        phone: created.phone,
        email: created.email,
        role: 'student',
      },
      message: 'Account created successfully.',
    };
  },

  async loginUnified(
    payload: StudentLoginValues,
  ): Promise<ApiResponse<UnifiedAuthUser>> {
    if (!API_CONFIG.useMockApi) {
      try {
        const res = await apiRequest<ApiResponse<UnifiedAuthUser>>('/auth/login', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        if (res.data.role === 'admin' && res.data.token) {
          setAuthToken(res.data.token);
        }
        return res;
      } catch (err) {
        const isBackendAuthError =
          err instanceof ApiError &&
          (err.status === 400 || err.status === 401 || err.status === 403);
        if (isBackendAuthError) {
          throw err;
        }
      }
    }

    const rawId = payload.identifier.trim();
    if (
      rawId.toLowerCase() === FALLBACK_ADMIN_EMAIL &&
      payload.password === FALLBACK_ADMIN_PASS
    ) {
      return {
        data: {
          id: 'admin-local-01',
          email: FALLBACK_ADMIN_EMAIL,
          name: 'Scholar Motive Admin',
          role: 'admin',
        },
        message: 'Signed in to Admin Dashboard.',
      };
    }

    const store = useAppStore.getState();
    const digits = cleanPhone(rawId);

    const found = store.localStudentAccounts.find((acc) =>
      rawId.includes('@')
        ? acc.email.toLowerCase() === rawId.toLowerCase()
        : cleanPhone(acc.phone) === digits,
    );

    if (!found || found.password !== payload.password) {
      throw new ApiError({
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid mobile number/email or password.',
        status: 401,
      });
    }

    return {
      data: {
        id: found.id,
        fullName: found.fullName,
        phone: found.phone,
        email: found.email,
        role: 'student',
      },
      message: 'Signed in successfully.',
    };
  },
};
