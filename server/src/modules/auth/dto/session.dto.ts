import { z } from "zod";
import { objectIdSchema } from "../../../common/pipes/object-id.pipe.js";

export const issueSessionSchema = z.strictObject({
  userId: objectIdSchema,
  userAgent: z.string().nullish().transform(value => value?.slice(0, 512).trim() ?? ""),
});

export const sessionTokenSchema = z.string().regex(/^[\w-]{43}$/);

export const revokeSessionSchema = z.strictObject({
  userId: objectIdSchema,
  sessionId: objectIdSchema,
});
