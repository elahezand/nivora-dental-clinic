export type ID = string | number;
export type ListParams = Record<string, string | number | boolean | null | undefined>;
export type FieldErrors = Record<string, string>;
export type ApiResponse<T> = { success: true; data: T };
export type MessageResponse = { success: true; message: string };
