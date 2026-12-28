import "../types/express.js"
import jwt from "jsonwebtoken"
import { ZodError } from "zod"
import type { NextFunction, Request, RequestHandler, Response } from "express"
import User, { type Role } from "../models/User.js"
import Session from "../models/session.js"
import { AppError } from "../utils/AppError.js"
import { ACCESS_COOKIE, verifyAccess } from "../utils/tokens.js"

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

export const auth = async (req: Request, _res: Response, next: NextFunction) => {
    try {
        const token = req.cookies?.[ACCESS_COOKIE]
        if (!token) throw new AppError("Please log in", 401)
        const session = await readSession(token)
        if (!session) throw new AppError("Your session has expired", 401)
        if (session.user.isBanned) throw new AppError("Your account is banned. Please contact us.", 403)
        req.user = session.user
        req.sessionId = session.sessionId
        next()
    } catch (error) {
        next(error)
    }
}

export const optionalAuth = async (req: Request, _res: Response, next: NextFunction) => {
    try {
        const session = await readSession(req.cookies?.[ACCESS_COOKIE])
        if (session && !session.user.isBanned) {
            req.user = session.user
            req.sessionId = session.sessionId
        }
        next()
    } catch (error) {
        next(error)
    }
}

export const requireRole = (...roles: Role[]): RequestHandler => (req, _res, next) => {
    if (!req.user) return next(new AppError("Please log in", 401))
    if (!roles.includes(req.user.role)) return next(new AppError("You do not have access", 403))
    next()
}
