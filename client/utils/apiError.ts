import type { FieldErrors } from "../types/api";

export class ApiError extends Error {
  constructor(message: string, readonly status = 0, readonly errors?: FieldErrors) {
    super(message);
    this.name = "ApiError";
  }
}

export function toApiError(error: unknown, fallback?: string): ApiError {
  if (error instanceof ApiError) return error;
  const { response, code } = (error ?? {}) as {
    response?: { status: number; data?: { message?: string; errors?: FieldErrors } };
    code?: string;
  };
  const status = response?.status ?? 0;
  const data = response?.data;
  const message = code === "ECONNABORTED" ? "The request timed out."
    : !status ? "Could not connect to the server."
    : status >= 500 ? "Service temporarily unavailable."
    : typeof data?.message === "string" ? data.message : "Request failed.";
  return new ApiError(fallback ?? message, status, data?.errors);
}
