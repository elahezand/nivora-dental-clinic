import "../types/express.js"
import { createHmac } from "node:crypto"
import type { CanActivate, ExecutionContext } from "@nestjs/common"
import { phoneSchema } from "../../modules/auth/dto/auth.dto.js"
import type { Request, Response } from "express"
import { ipKeyGenerator } from "express-rate-limit"
import { redis } from "../../config/redis.js"
import { AppError } from "../utils/app-error.js"

interface RateLimitOptions {
    name: string
    max: number
    windowSec: number
    key?: (req: Request) => string | undefined
    message?: string
}

export const byIp = (req: Request) => req.ip ? ipKeyGenerator(req.ip) : "unknown"
export const byUser = (req: Request) => {
    if (!req.user) throw new AppError("Please log in", 401)
    return req.user._id.toString()
}

export const byPhone = (req: Request) => {
    const phone = phoneSchema.safeParse(req.body?.phone)
    if (!phone.success) return undefined
    const normalized = phone.data
    const secret = process.env.RATE_LIMIT_SECRET
    if (!secret || Buffer.byteLength(secret) < 32) {
        throw new AppError("Phone rate limit secret is not configured", 503)
    }
    return createHmac("sha256", secret).update(normalized).digest("hex")
}

const incrementWithExpiry = `
    local count = redis.call("INCR", KEYS[1])
    local ttl = redis.call("TTL", KEYS[1])
    if ttl == -1 then
        redis.call("EXPIRE", KEYS[1], ARGV[1])
        ttl = tonumber(ARGV[1])
    end
    return {count, ttl}
`

export class RateLimitGuard implements CanActivate {
    constructor(private readonly options: RateLimitOptions) {
        const { name, max, windowSec } = options
        if (!/^[\w.-]+$/.test(name) || !Number.isSafeInteger(max) || max < 1 ||
            !Number.isSafeInteger(windowSec) || windowSec < 1) {
            throw new RangeError("Invalid rate limit options")
        }
    }

    async canActivate(context: ExecutionContext) {
        const { name, max, windowSec, key = byIp, message = "Too many requests. Please try again later." } = this.options
        const http = context.switchToHttp()
        const req = http.getRequest<Request>()
        const res = http.getResponse<Response>()
        const id = key(req)
        if (!id) return true
        let result
        try {
            result = await redis.eval(incrementWithExpiry, {
                keys: [`rl:${name}:${id}`],
                arguments: [String(windowSec)],
            })
        } catch {
            throw new AppError("Request limits temporarily unavailable", 503)
        }
        if (!Array.isArray(result) || result.length !== 2 || !result.every(Number.isSafeInteger)) {
            throw new AppError("Invalid rate limit response", 503)
        }
        const count = Number(result[0])
        const ttl = Math.max(Number(result[1]), 1)
        res.append("RateLimit-Policy", `"${name}"; q=${max}; w=${windowSec}`)
        res.append("RateLimit", `"${name}"; r=${Math.max(max - count, 0)}; t=${ttl}`)
        if (count > max) {
            res.setHeader("Retry-After", String(ttl))
            throw new AppError(message, 429)
        }
        return true
    }
}
