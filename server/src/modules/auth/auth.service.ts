import { Inject, Injectable } from "@nestjs/common";
import type { Role } from "../users/schemas/user.schema.js";
import Bowser from "bowser";
import Session from "./schemas/session.schema.js";
import { UsersService } from "../users/users.service.js";
import type { AuthTokens, RequestMeta, VerifyCodeBody } from "./dto/auth.types.js";
import { AppError } from "../../common/utils/app-error.js";
import { signRefresh, verifyRefresh, hashToken, REFRESH_TTL_MS, signAccess } from "./utils/tokens.js";
import { sessionTokenSchema } from "./dto/session.dto.js";
import { loginSchema } from "./dto/auth.dto.js";
import { OtpService } from "./otp.service.js";

function deviceInfo({ ip, userAgent }: RequestMeta) {
  const agent = userAgent.slice(0, 300).trim();
  const info = agent ? Bowser.parse(agent) : undefined;
  return {
    ip, userAgent: agent,
    device: {
      type: info?.platform.type || "unknown",
      browser: info?.browser.name || "unknown",
      os: info?.os.name || "unknown",
    },
  };
}

const expired = () => new AppError("Your session has expired", 401);

@Injectable()
export class AuthService {
  constructor(
    @Inject(OtpService) private readonly otp: OtpService,
    @Inject(UsersService) private readonly users: UsersService,
  ) {}

  sendCode(phone: string) {
    return this.otp.send(phone);
  }

  async verifyCode({ phone, code }: VerifyCodeBody, meta: RequestMeta) {
    await this.otp.verify(phone, code);
    const admin = loginSchema.safeParse({ phone: process.env.ADMIN_PHONE });
    const role = admin.success && phone === admin.data.phone ? "admin" : "user";
    const user = await this.users.findOrCreate(phone, role);
    if (user.isBanned) throw new AppError("Your account is banned. Please contact us.", 403);

    const tokens = await this.startSession(user.id, user.role, meta);
    user.lastLoginAt = new Date();
    await user.save();
    return { user, tokens };
  }

  private async startSession(userId: string, role: Role, meta: RequestMeta): Promise<AuthTokens> {
    const session = new Session({
      user: userId, ...deviceInfo(meta),
      expiresAt: new Date(Date.now() + REFRESH_TTL_MS),
    });
    const identity = { userId, role, sessionId: session.id };
    const refreshToken = signRefresh(identity);
    session.tokenHash = hashToken(refreshToken);
    const accessToken = signAccess(identity);
    await session.save();
    return { accessToken, refreshToken };
  }

  async refresh(token: string, meta: RequestMeta): Promise<AuthTokens> {
    if (!sessionTokenSchema.safeParse(token).success) throw expired();
    const claims = verifyRefresh(token);
    if (!claims) throw expired();
    const tokenHash = hashToken(token);
    const active = { _id: claims.sessionId, user: claims.userId, tokenHash, revokedAt: null, expiresAt: { $gt: new Date() } };
    const session = await Session.findOne(active).select("_id user");
    if (!session?.user) throw expired();

    const user = await this.users.findById(session.user).select("isBanned role");
    if (!user || user.isBanned) {
      await Session.updateOne({ _id: session._id, revokedAt: null }, { revokedAt: new Date() });
      throw expired();
    }

    const identity = { userId: user.id, role: user.role, sessionId: session.id };
    const refreshToken = signRefresh(identity);
    const accessToken = signAccess(identity);
    const now = new Date();
    // Only the first request with this refresh token can rotate the session.
    const result = await Session.updateOne(
      { _id: session._id, tokenHash, revokedAt: null, expiresAt: { $gt: now } },
      { $set: {
        tokenHash: hashToken(refreshToken), lastSeenAt: now, ...deviceInfo(meta),
        expiresAt: new Date(now.getTime() + REFRESH_TTL_MS),
      } },
    );
    if (!result.matchedCount) throw expired();
    return { accessToken, refreshToken };
  }

  async signout(token?: string) {
    if (!token || !sessionTokenSchema.safeParse(token).success) return;
    const claims = verifyRefresh(token);
    if (!claims) return;
    await Session.updateOne(
      { _id: claims.sessionId, user: claims.userId, tokenHash: hashToken(token), revokedAt: null },
      { $set: { revokedAt: new Date() } },
    );
  }
}
