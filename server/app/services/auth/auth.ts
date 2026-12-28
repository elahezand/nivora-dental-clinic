import type { AuthTokens, RequestMeta, VerifyCodeBody } from "../../types/auth.js";
import { AppError } from "../../utils/AppError.js";

// Pending implementation of OTP and session operations.
export async function sendCode(phone: string): Promise<void> {
  throw new AppError("Authentication services unavailable", 503);
}

export async function verifyCode(body: VerifyCodeBody, meta: RequestMeta): Promise<{ user: object; tokens: AuthTokens }> {
  throw new AppError("Authentication services unavailable", 503);
}

export async function refresh(token: string, meta: RequestMeta): Promise<AuthTokens> {
  throw new AppError("Authentication services unavailable", 503);
}

export async function signout(token?: string): Promise<void> {
  throw new AppError("Authentication services unavailable", 503);
}
