import { createHash, randomUUID } from "node:crypto";
import { UseInterceptors, type CallHandler, type ExecutionContext, type NestInterceptor } from "@nestjs/common";
import { concatMap, of } from "rxjs";
import type { Request, Response } from "express";
import { redis } from "../../config/redis.js";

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

function isPrivate(req: Request, res: Response) {
  return Boolean(req.user || req.get("cookie") ||
    req.get("authorization") || res.hasHeader("Set-Cookie") ||
    /private|no-store|no-cache/i.test(res.get("Cache-Control") ?? ""));
}

export class CacheInterceptor implements NestInterceptor {
  constructor(private readonly ttl: number, private readonly group?: string) {
    if (!Number.isSafeInteger(ttl) || ttl < 1) throw new RangeError("Invalid cache TTL");
    if (group !== undefined) versionKey(group);
  }

  async intercept(context: ExecutionContext, next: CallHandler) {
    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();
    if (isPrivate(req, res)) {
      res.set("Cache-Control", "private, no-store");
      return next.handle();
    }
    if (req.method !== "GET" || res.hasHeader("Vary") || !redis.isReady ||
        /no-cache|no-store/i.test(req.get("cache-control") ?? "")) return next.handle();

    res.vary("Cookie").vary("Authorization");
    const vary = res.get("Vary");
    const key = await cacheKey(req.originalUrl, this.group).catch(() => null);
    if (!key) return next.handle();
    const hit = await redis.get(key).catch(() => null);
    if (hit !== null) {
      try { return of(JSON.parse(hit)); } catch { /* Rebuild a corrupt entry. */ }
    }
    return next.handle().pipe(concatMap(async body => {
      if (res.statusCode === 200 && !isPrivate(req, res) && res.get("Vary") === vary) {
        const json = JSON.stringify(body);
        if (json && Buffer.byteLength(json) <= 256 * 1024) {
          await redis.set(key, json, { EX: this.ttl }).catch(() => console.warn("Redis cache write failed"));
        }
      }
      return body;
    }));
  }
}

export class ClearCacheInterceptor implements NestInterceptor {
  constructor(private readonly first: string, private readonly others: string[]) {
    [first, ...others].forEach(versionKey);
  }

  intercept(context: ExecutionContext, next: CallHandler) {
    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();
    return next.handle().pipe(concatMap(async body => {
      if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method) &&
          res.statusCode >= 200 && res.statusCode < 300 && res.statusCode !== 202) {
        await invalidateGroups(this.first, ...this.others).catch(() => console.warn("Redis cache invalidation failed"));
      }
      return body;
    }));
  }
}

export const Cache = (ttl = 60, group?: string) => UseInterceptors(new CacheInterceptor(ttl, group));
export const ClearCache = (first: string, ...others: string[]) =>
  UseInterceptors(new ClearCacheInterceptor(first, others));
