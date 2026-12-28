import { z } from "zod";

const phone = z.string().trim().max(32)
  .transform(value => value.replace(/[\s()-]/g, ""))
  .pipe(z.e164());

export const loginSchema = z.strictObject({ phone });

export const profileSchema = z.strictObject({
  name: z.string().trim().min(1).max(120).optional(),
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()).optional(),
});

export const verifyOtpSchema = loginSchema.extend({
  code: z.string().regex(/^\d{6}$/),
});
