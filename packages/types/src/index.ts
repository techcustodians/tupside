export type ApiResponse<T> = {
  data: T;
  success: boolean;
};

export type PaginatedResponse<T> = ApiResponse<T> & {
  meta: {
    page: number;
    limit: number;
    total: number;
  };
};

export type HealthStatus = {
  status: 'ok' | 'error';
  timestamp: string;
};
