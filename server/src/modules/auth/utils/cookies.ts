import type { CookieOptions, Response } from "express";
import type { AuthTokens } from "../dto/auth.types.js";
import { ACCESS_COOKIE, REFRESH_COOKIE, ACCESS_TTL_SECONDS, REFRESH_TTL_MS } from "./tokens.js";

const options: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};
const refreshOptions = { ...options, path: "/api/auth" };

export function setAuthCookies(res: Response, tokens: AuthTokens) {
  res.cookie(ACCESS_COOKIE, tokens.accessToken, { ...options, maxAge: ACCESS_TTL_SECONDS * 1000 });
  res.cookie(REFRESH_COOKIE, tokens.refreshToken, { ...refreshOptions, maxAge: REFRESH_TTL_MS });
}

export function clearAuthCookies(res: Response) {
  res.clearCookie(ACCESS_COOKIE, options);
  res.clearCookie(REFRESH_COOKIE, refreshOptions);
}
