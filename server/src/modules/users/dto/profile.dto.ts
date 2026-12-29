import { z } from "zod";

export const profileSchema = z.strictObject({
  name: z.string().trim().min(1).max(120).optional(),
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()).optional(),
});
