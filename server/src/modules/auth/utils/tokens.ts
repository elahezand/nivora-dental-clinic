import { createHash, randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import { z } from "zod";

export const ACCESS_COOKIE = "accessToken";
export const REFRESH_COOKIE = "refreshToken";
export const ACCESS_TTL_SECONDS = 15 * 60;
export const REFRESH_TTL_MS = 30 * 86400 * 1000;

export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

const objectId = z.string().regex(/^[a-f0-9]{24}$/i);
const accessIdentity = z.object({
  userId: objectId,
  sessionId: objectId,
  role: z.enum(["user", "admin"]).optional(),
});
const accessClaims = accessIdentity.extend({ kind: z.literal("access"), exp: z.number().int().positive() });

function accessSecret() {
  const secret = process.env.ACCESS_TOKEN_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new Error("Configure ACCESS_TOKEN_SECRET with at least 32 random bytes");
  }
  return secret;
}

export function signAccess(identity: z.infer<typeof accessIdentity>) {
  return jwt.sign({ ...accessIdentity.parse(identity), kind: "access" }, accessSecret(), {
    algorithm: "HS256", expiresIn: ACCESS_TTL_SECONDS, jwtid: randomUUID(),
  });
}

export function verifyAccess(token: string) {
  return accessClaims.parse(jwt.verify(token, accessSecret(), { algorithms: ["HS256"] }));
}

const refreshClaims = accessClaims.extend({
  kind: z.literal("refresh"),
  role: z.enum(["user", "admin"]),
  jti: z.string().uuid(),
});

function refreshSecret() {
  const secret = process.env.REFRESH_TOKEN_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32 || secret === accessSecret()) {
    throw new Error("Configure a separate REFRESH_TOKEN_SECRET of at least 32 random bytes");
  }
  return secret;
}

export function signRefresh(identity: Required<z.infer<typeof accessIdentity>>) {
  return jwt.sign({ ...accessIdentity.parse(identity), kind: "refresh" }, refreshSecret(), {
    algorithm: "HS256", expiresIn: REFRESH_TTL_MS / 1000, jwtid: randomUUID(),
  });
}

export function verifyRefresh(token: string) {
  try {
    return refreshClaims.parse(jwt.verify(token, refreshSecret(), { algorithms: ["HS256"] }));
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError || error instanceof z.ZodError) return null;
    throw error;
  }
}
