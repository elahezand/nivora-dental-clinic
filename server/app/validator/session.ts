import mongoose from "mongoose";
import { z } from "zod";

export const objectIdSchema = z.union([
  z.string().regex(/^[a-f0-9]{24}$/i),
  z.instanceof(mongoose.Types.ObjectId),
]);

export const issueSessionSchema = z.strictObject({
  userId: objectIdSchema,
  userAgent: z.string().nullish().transform(value => value?.slice(0, 512).trim() ?? ""),
});

export const sessionTokenSchema = z.string().regex(/^[\w-]{43}$/);

export const revokeSessionSchema = z.strictObject({
  userId: objectIdSchema,
  sessionId: objectIdSchema,
});
