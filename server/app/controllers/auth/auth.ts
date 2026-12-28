import type { Request, RequestHandler } from "express";
import type { RequestMeta, SendCodeBody, VerifyCodeBody } from "../../types/auth.js";
import * as authService from "../../services/auth/auth.js";
import { AppError } from "../../utils/AppError.js";
import { clearAuthCookies, setAuthCookies } from "../../utils/cookies.js";
import { send, sendMessage } from "../../utils/response.js";
import { REFRESH_COOKIE } from "../../utils/tokens.js";

const meta = (req: Request): RequestMeta => ({
  ip: req.ip ?? "unknown",
  userAgent: req.get("user-agent") ?? "",
});

function refreshCookie(req: Request): string | undefined {
  const token = req.cookies?.[REFRESH_COOKIE];
  return typeof token === "string" && token ? token : undefined;
}

export const sendCode: RequestHandler<{}, unknown, SendCodeBody> = async (req, res) => {
  await authService.sendCode(req.body.phone);
  sendMessage(res, "We sent you a code");
};

export const verifyCode: RequestHandler<{}, unknown, VerifyCodeBody> = async (req, res) => {
  const { user, tokens } = await authService.verifyCode(req.body, meta(req));
  setAuthCookies(res, tokens);
  send(res, user);
};

export const refresh: RequestHandler = async (req, res) => {
  const token = refreshCookie(req);
  if (!token) throw new AppError("Please log in", 401);
  const tokens = await authService.refresh(token, meta(req));
  setAuthCookies(res, tokens);
  sendMessage(res, "Session refreshed");
};

export const signout: RequestHandler = async (req, res) => {
  await authService.signout(refreshCookie(req));
  clearAuthCookies(res);
  sendMessage(res, "Signed out");
};
