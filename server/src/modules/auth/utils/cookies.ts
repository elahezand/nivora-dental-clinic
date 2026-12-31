import type { CookieOptions, Response } from "express";
import type { AuthTokens } from "../dto/auth.types.js";
import { ACCESS_COOKIE, REFRESH_COOKIE, ACCESS_TTL_SECONDS, REFRESH_TTL_MS } from "./tokens.js";

const options: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};
const legacyRefreshOptions = { ...options, path: "/api/auth" };

export function setAuthCookies(res: Response, tokens: AuthTokens) {
  res.cookie(ACCESS_COOKIE, tokens.accessToken, { ...options, maxAge: ACCESS_TTL_SECONDS * 1000 });
  res.cookie(REFRESH_COOKIE, tokens.refreshToken, { ...options, maxAge: REFRESH_TTL_MS });
  res.clearCookie(REFRESH_COOKIE, legacyRefreshOptions);
  res.clearCookie("sessionHint", options);
}

export function clearAuthCookies(res: Response) {
  res.clearCookie("sessionHint", options);
  res.clearCookie(ACCESS_COOKIE, options);
  res.clearCookie(REFRESH_COOKIE, options);
  res.clearCookie(REFRESH_COOKIE, legacyRefreshOptions);
}
