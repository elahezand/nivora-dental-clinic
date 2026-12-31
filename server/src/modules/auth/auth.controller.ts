import { Auth } from "../../common/decorators/auth.decorator.js";
import { Get, Body, Controller, Header, UseGuards, HttpCode, Inject, Post, Req, Res } from "@nestjs/common";
import type { Request, Response } from "express";
import type { RequestMeta, SendCodeBody, VerifyCodeBody } from "./dto/auth.types.js";
import { byPhone, RateLimitGuard } from "../../common/guards/rate-limit.guard.js";
import { ZodValidationPipe } from "../../common/pipes/zod-validation.pipe.js";
import { loginSchema, verifyOtpSchema } from "./dto/auth.dto.js";
import { CODE_TTL_SEC } from "./otp.service.js";
import { AuthService } from "./auth.service.js";
import { AppError } from "../../common/utils/app-error.js";
import { clearAuthCookies, setAuthCookies } from "./utils/cookies.js";
import { REFRESH_COOKIE } from "./utils/tokens.js";

const meta = (req: Request): RequestMeta => ({
  ip: req.ip ?? "unknown",
  userAgent: req.get("user-agent") ?? "",
});

function refreshCookie(req: Request): string | undefined {
  const token = req.cookies?.[REFRESH_COOKIE];
  return typeof token === "string" && token ? token : undefined;
}

@Controller("auth")
export class AuthController {
  constructor(@Inject(AuthService) private readonly auth: AuthService) {}

  @Get("admin-access")
  @Auth("admin")
  @Header("Cache-Control", "private, no-store")
  adminAccess() {
    return { success: true };
  }

  @Post("send-code")
  @HttpCode(200)
  @Header("Cache-Control", "no-store")
  @UseGuards(
    new RateLimitGuard({ name: "send-otp-ip", max: 10, windowSec: 120 }),
    new RateLimitGuard({ name: "send-otp", max: 3, windowSec: 120, key: byPhone }),
  )
  async sendCode(@Body(new ZodValidationPipe(loginSchema)) body: SendCodeBody) {
    await this.auth.sendCode(body.phone);
    return { success: true, message: "We sent you a code" };
  }

  @Post("verify-code")
  @HttpCode(200)
  @Header("Cache-Control", "no-store")
  @UseGuards(new RateLimitGuard({ name: "verify-otp", max: 10, windowSec: CODE_TTL_SEC, key: byPhone }))
  async verifyCode(@Body(new ZodValidationPipe(verifyOtpSchema)) body: VerifyCodeBody, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const { user, tokens } = await this.auth.verifyCode(body, meta(req));
    setAuthCookies(res, tokens);
    return { success: true, data: user };
  }

  @Post("refresh")
  @HttpCode(200)
  @Header("Cache-Control", "no-store")
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const token = refreshCookie(req);
    if (!token) throw new AppError("Please log in", 401);
    const tokens = await this.auth.refresh(token, meta(req));
    setAuthCookies(res, tokens);
    return { success: true, message: "Session refreshed" };
  }

  @Post("signout")
  @HttpCode(200)
  @Header("Cache-Control", "no-store")
  async signout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    await this.auth.signout(refreshCookie(req));
    clearAuthCookies(res);
    return { success: true, message: "Signed out" };
  }
}
