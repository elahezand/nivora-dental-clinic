import { createHash, randomUUID } from "node:crypto";
import type { Request, RequestHandler, Response } from "express";
import { redis } from "../config/redis.js";
import { ACCESS_COOKIE } from "../utils/tokens.js";

function versionKey(group: string) {
  if (!/^[\w.-]{1,80}$/.test(group)) throw new TypeError("Invalid cache group");
  return "nivora:cache:version:" + group;
}

async function cacheKey(url: string, group?: string) {
  const hash = createHash("sha256").update(url).digest("hex");
  if (group === undefined) return "nivora:cache:v1:" + hash;
  const version = await redis.get(versionKey(group)) ?? "initial";
  return `nivora:cache:group:${group}:${version}:${hash}`;
}

export async function invalidateCache(originalUrl: string, group?: string) {
  return redis.del(await cacheKey(originalUrl, group));
}

// Use fixed resource names, not user input. Old entries expire on their own TTL.
export async function invalidateGroups(first: string, ...others: string[]) {
  const versions = [first, ...others].map(group => [versionKey(group), randomUUID()]);
  await redis.mSet(Object.fromEntries(versions));
}

// Mount before the mutation handler. For transactions, await invalidateGroups after commit.
export function clearCache(first: string, ...others: string[]): RequestHandler {
  [first, ...others].forEach(versionKey);
  return (req, res, next) => {
    if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
      res.once("finish", () => {
        if (res.statusCode < 200 || res.statusCode >= 300 || res.statusCode === 202) return;
        void invalidateGroups(first, ...others).catch(() => {
          console.warn("Redis cache invalidation failed", first, ...others);
        });
      });
    }
    next();
  };
}

function isPrivate(req: Request, res: Response) {
  return Boolean(req.user || req.cookies?.[ACCESS_COOKIE] || req.get("cookie") ||
    req.get("authorization") || res.hasHeader("Set-Cookie") ||
    /private|no-store|no-cache/i.test(res.get("Cache-Control") ?? ""));
}

// Mount after optionalAuth, only for public JSON that depends on the URL.
export function cache(ttlSeconds = 60, group?: string): RequestHandler {
  if (!Number.isSafeInteger(ttlSeconds) || ttlSeconds < 1) throw new RangeError("Invalid cache TTL");
  if (group !== undefined) versionKey(group);
  return async (req, res, next) => {
    if (isPrivate(req, res)) {
      res.set("Cache-Control", "private, no-store");
      return next();
    }
    if (req.method !== "GET" || res.hasHeader("Vary") || !redis.isReady ||
        /no-cache|no-store/i.test(req.get("cache-control") ?? "")) return next();

    res.vary("Cookie").vary("Authorization");
    const vary = res.get("Vary");
    const key = await cacheKey(req.originalUrl, group).catch(() => null);
    if (!key) return next();
    const hit = await redis.get(key).catch(() => null);
    if (hit !== null) {
      res.type("json").send(hit);
      return;
    }

    // Capture Express's serialized JSON once, including any redactions.
    const send = res.send.bind(res);
    res.send = body => {
      if (typeof body !== "string") return send(body);
      const response = send(body);
      if (res.statusCode === 200 && !isPrivate(req, res) && res.get("Vary") === vary &&
          res.get("Content-Type")?.split(";")[0] === "application/json" &&
          Buffer.byteLength(body) <= 256 * 1024) {
        void redis.set(key, body, { EX: ttlSeconds }).catch(() => {
          console.warn("Redis cache write failed");
        });
      }
      return response;
    };
    next();
  };
}
