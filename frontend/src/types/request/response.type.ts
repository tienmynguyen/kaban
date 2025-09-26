type error = {
 code?: string,
 message?: string,
 details?: Record<string, string[]>
}
export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
  error?: error
}