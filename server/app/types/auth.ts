import type { z } from "zod";
import type { loginSchema, verifyOtpSchema } from "../validator/user.js";

export type SendCodeBody = z.infer<typeof loginSchema>;
export type VerifyCodeBody = z.infer<typeof verifyOtpSchema>;
export type AuthTokens = { accessToken: string; refreshToken: string };
export type RequestMeta = { ip: string; userAgent: string };
