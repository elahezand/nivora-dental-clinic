import { z } from "zod";

export const phoneSchema = z.string().trim().max(32)
  .transform(value => value.replace(/[\s()-]/g, ""))
  .transform(value => value.replace(/^0(?=9\d{9}$)/, "+98"))
  .pipe(z.e164());

export const loginSchema = z.strictObject({ phone: phoneSchema });

export const verifyOtpSchema = loginSchema.extend({
  code: z.string().regex(/^\d{6}$/),
});
