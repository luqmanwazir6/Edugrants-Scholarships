import type { ApiErrorPayload } from '@/types/api';

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api',
  useMockApi: import.meta.env.VITE_ENABLE_MOCK_API === 'true',
  timeoutMs: 12000,
};

let memoryToken: string | null = null;

export function setAuthToken(token: string | null) {
  memoryToken = token;
}

export function getAuthToken(): string | null {
  return memoryToken;
}

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: Record<string, string[]>;

  constructor(payload: ApiErrorPayload) {
    super(payload.message);
    this.name = 'ApiError';
    this.status = payload.status;
    this.code = payload.code;
    this.details = payload.details;
  }
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), API_CONFIG.timeoutMs);

  const authHeaders: Record<string, string> = {};
  if (memoryToken) {
    authHeaders.Authorization = `Bearer ${memoryToken}`;
  }

  try {
    const response = await fetch(`${API_CONFIG.baseUrl}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders,
        ...options.headers,
      },
      signal: controller.signal,
      ...options,
    });

    if (!response.ok) {
      let errorPayload: ApiErrorPayload = {
        code: 'HTTP_ERROR',
        message: `Request failed with status ${response.status}`,
        status: response.status,
      };
      try {
        const parsed = (await response.json()) as Partial<ApiErrorPayload>;
        errorPayload = {
          code: parsed.code ?? 'HTTP_ERROR',
          message: parsed.message ?? errorPayload.message,
          status: response.status,
          details: parsed.details,
        };
      } catch {
        // Fallback to generic payload
      }
      throw new ApiError(errorPayload);
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError({
      code: 'NETWORK_ERROR',
      message: error instanceof Error ? error.message : 'Network unavailable',
      status: 0,
    });
  } finally {
    clearTimeout(timeout);
  }
}
