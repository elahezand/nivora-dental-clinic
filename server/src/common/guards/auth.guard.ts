import "../types/express.js"
import jwt from "jsonwebtoken"
import { ZodError } from "zod"
import { Injectable, type CanActivate, type ExecutionContext } from "@nestjs/common"
import type { Request } from "express"
import User from "../../modules/users/schemas/user.schema.js"
import Session from "../../modules/auth/schemas/session.schema.js"
import { AppError } from "../utils/app-error.js"
import { ACCESS_COOKIE, verifyAccess } from "../../modules/auth/utils/tokens.js"

const readSession = async (token?: string) => {
    if (!token) return null
    let claims: ReturnType<typeof verifyAccess>
    try {
        claims = verifyAccess(token)
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError || error instanceof ZodError) return null
        throw error
    }
    const { userId, sessionId } = claims
    const active = await Session.exists({
        _id: sessionId,
        user: userId,
        revokedAt: null,
        expiresAt: { $gt: new Date() },
    })
    if (!active) return null
    const user = await User.findById(userId)
    return user ? { user, sessionId } : null
}

@Injectable()
export class AuthGuard implements CanActivate {
  protected optional = false

  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest<Request>()
    const token = req.cookies?.[ACCESS_COOKIE]
    const session = await readSession(token)
    if (!session) {
      if (this.optional) return true
      throw new AppError(token ? "Your session has expired" : "Please log in", 401)
    }
    if (session.user.isBanned) {
      if (this.optional) return true
      throw new AppError("Your account is banned. Please contact us.", 403)
    }
    req.user = session.user
    req.sessionId = session.sessionId
    return true
  }
}

@Injectable()
export class OptionalAuthGuard extends AuthGuard {
  protected override optional = true
}
