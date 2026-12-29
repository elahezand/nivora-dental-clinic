import { createHash, randomBytes, randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import { z } from "zod";

export const ACCESS_COOKIE = "accessToken";
export const REFRESH_COOKIE = "refreshToken";
export const ACCESS_TTL_SECONDS = 15 * 60;
export const REFRESH_TTL_MS = 30 * 86400 * 1000;

export const createRefreshToken = () => randomBytes(32).toString("base64url");
export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

const objectId = z.string().regex(/^[a-f0-9]{24}$/i);
const accessIdentity = z.object({
  userId: objectId,
  sessionId: objectId,
});
const accessClaims = accessIdentity.extend({ exp: z.number().int().positive() });

function accessSecret() {
  const secret = process.env.ACCESS_TOKEN_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new Error("Configure ACCESS_TOKEN_SECRET with at least 32 random bytes");
  }
  return secret;
}

export function signAccess(identity: z.infer<typeof accessIdentity>) {
  return jwt.sign(accessIdentity.parse(identity), accessSecret(), {
    algorithm: "HS256", expiresIn: ACCESS_TTL_SECONDS, jwtid: randomUUID(),
  });
}

export function verifyAccess(token: string) {
  return accessClaims.parse(jwt.verify(token, accessSecret(), { algorithms: ["HS256"] }));
}
