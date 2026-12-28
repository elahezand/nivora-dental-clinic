import "../types/express.js"
import { createHmac } from "node:crypto"
import type { Request, RequestHandler } from "express"
import { ipKeyGenerator } from "express-rate-limit"
import { redis } from "../config/redis.js"
import { AppError } from "../utils/AppError.js"

interface RateLimitOptions {
    name: string
    max: number
    windowSec: number
    key?: (req: Request) => string | undefined
    message?: string
}

export const byIp = (req: Request) => req.ip ? ipKeyGenerator(req.ip) : "unknown"
export const byUser = (req: Request) => req.user?._id.toString() ?? byIp(req)

// Mount after body validation so equivalent numbers share one counter.
export const byPhone = (req: Request) => {
    const phone = req.body?.phone
    if (typeof phone !== "string") return undefined
    const normalized = phone.replace(/[\s().-]/g, "")
    if (!normalized) return undefined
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

export const rateLimit = ({
    name, max, windowSec, key = byIp, message = "Too many requests. Please try again later."
}: RateLimitOptions): RequestHandler => {
    if (!/^[\w.-]+$/.test(name) || !Number.isSafeInteger(max) || max < 1 ||
        !Number.isSafeInteger(windowSec) || windowSec < 1) {
        throw new RangeError("Invalid rate limit options")
    }

    return async (req, res, next) => {
        const id = key(req)
        if (!id) return next()
        let result
        try {
            result = await redis.eval(incrementWithExpiry, {
                keys: [`rl:${name}:${id}`],
                arguments: [String(windowSec)],
            })
        } catch {
            return next(new AppError("Request limits temporarily unavailable", 503))
        }
        if (!Array.isArray(result) || result.length !== 2 || !result.every(Number.isSafeInteger)) {
            return next(new AppError("Invalid rate limit response", 503))
        }
        const count = Number(result[0])
        const ttl = Math.max(Number(result[1]), 1)
        res.append("RateLimit-Policy", `"${name}"; q=${max}; w=${windowSec}`)
        res.append("RateLimit", `"${name}"; r=${Math.max(max - count, 0)}; t=${ttl}`)
        if (count > max) {
            res.setHeader("Retry-After", String(ttl))
            return next(new AppError(message, 429))
        }
        next()
    }
}
