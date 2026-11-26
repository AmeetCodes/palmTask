export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: unknown;
}

export const apiResponse = <T>(
  success: boolean,
  message: string,
  data?: T,
  errors?: unknown
): ApiResponse<T> => ({ success, message, ...(data !== undefined ? { data } : {}), ...(errors !== undefined ? { errors } : {}) });
