import type { ApiResponse } from '@tupside/types';

export function createApiResponse<T>(data: T): ApiResponse<T> {
  return {
    data,
    success: true,
  };
}

export function formatDate(date: Date): string {
  return date.toISOString();
}
