import { visitDays } from "../src/modules/visits/visit.dto.js";
import { Body, Controller, Delete, Get, Header, HttpCode, Module, Param, Post, Req, UseGuards, UseInterceptors } from "@nestjs/common";
import type { Request } from "express";
import { AppModule } from "../src/app.module.js";
import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import test from "node:test";
import mongoose from "mongoose";
import { createApp } from "../src/bootstrap.js";
import { SmsService } from "../src/modules/auth/sms.service.js";
import { OtpService } from "../src/modules/auth/otp.service.js";
import { AuthService } from "../src/modules/auth/auth.service.js";
import { redis } from "../src/config/redis.js";
import { Auth, OptionalAuth } from "../src/common/decorators/auth.decorator.js";
import { AuthGuard } from "../src/common/guards/auth.guard.js";
import { Cache, ClearCache, invalidateCache } from "../src/common/interceptors/cache.interceptor.js";
import { byPhone, byUser, RateLimitGuard } from "../src/common/guards/rate-limit.guard.js";
import { UploadInterceptor } from "../src/common/interceptors/upload.interceptor.js";
import { ZodValidationPipe } from "../src/common/pipes/zod-validation.pipe.js";
import { ObjectIdPipe } from "../src/common/pipes/object-id.pipe.js";
import { loginSchema } from "../src/modules/auth/dto/auth.dto.js";
import User from "../src/modules/users/schemas/user.schema.js";
import jwt from "jsonwebtoken";
import { ACCESS_COOKIE, signAccess, verifyAccess, verifyRefresh } from "../src/modules/auth/utils/tokens.js";
import Session from "../src/modules/auth/schemas/session.schema.js";
import { AppError } from "../src/common/utils/app-error.js";

test("Nest HTTP integration", async t => {
  const scope = "test_" + randomUUID();
  const doctors = scope + "_doctors";
  const home = scope + "_home";
  const secret = randomBytes(32).toString("hex");
  process.env.OTP_SECRET = randomBytes(32).toString("hex");
  process.env.ADMIN_PHONE = "+989120000001";
  process.env.ACCESS_TOKEN_SECRET = secret;
  process.env.REFRESH_TOKEN_SECRET = randomBytes(32).toString("hex");
  const createSession = (user: string, type = "mobile") => Session.create({
    user, tokenHash: randomBytes(32).toString("hex"),
    device: { type, browser: "test", os: "test" },
    expiresAt: new Date(Date.now() + 3600000),
  });
  const cookie = (token: string) => ({ headers: { cookie: ACCESS_COOKIE + "=" + token } });
  const access = (userId: string, sessionId: string) => cookie(signAccess({ userId, sessionId }));
  process.env.RATE_LIMIT_SECRET = randomBytes(32).toString("hex");
  process.env.MONGODB_URI = "mongodb://127.0.0.1:27017/" + scope;
  @Controller()
  class TestController {
    private hits = 0;

    @Post("input/:id")
    @HttpCode(200)
    input(@Param("id", ObjectIdPipe) id: string, @Body(new ZodValidationPipe(loginSchema)) body: unknown) {
      return { params: { id }, body };
    }

    @Get("failure")
    failure() { throw new AppError("private detail", 503); }

    @Get("me")
    @Auth()
    me(@Req() req: Request) { return { id: req.user?._id, sessionId: req.sessionId }; }

    @Get("optional")
    @OptionalAuth()
    optional(@Req() req: Request) { return { loggedIn: !!req.user }; }

    @Get("admin")
    @Auth("admin")
    admin() { return "OK"; }

    @Get("mixed")
    @OptionalAuth()
    @Cache(10)
    mixed(@Req() req: Request) { return { id: req.user?._id ?? null }; }

    @Get("limit")
    @UseGuards(new RateLimitGuard({ name: scope, max: 1, windowSec: 1 }))
    limit() { return "OK"; }

    @Post("phone")
    @HttpCode(200)
    @UseGuards(new RateLimitGuard({
      name: scope + "_phone", max: 1, windowSec: 30, key: byPhone, message: "Wait before retrying",
    }))
    phone(@Body(new ZodValidationPipe(loginSchema)) body: unknown) { return body; }

    @Get("user")
    @UseGuards(AuthGuard, new RateLimitGuard({ name: scope + "_user", max: 1, windowSec: 30, key: byUser }))
    user() { return "OK"; }

    @Post("upload")
    @UseInterceptors(new UploadInterceptor())
    upload() { return "OK"; }

    @Get("public")
    @Cache(10)
    publicPage() { return { hits: ++this.hits }; }

    @Get("private")
    @Header("Cache-Control", "private")
    @Cache(10)
    privatePage() { return { hits: ++this.hits }; }

    @Get(["doctors", "doctors/:id"])
    @Cache(30, doctors)
    doctorPage() { return { value: randomUUID() }; }

    @Get("home")
    @Cache(30, home)
    homePage() { return { value: randomUUID() }; }

    @Get("gallery")
    @Cache(30, scope + "_gallery")
    gallery() { return { value: randomUUID() }; }

    @Delete("doctors/:id")
    @Auth()
    @ClearCache(doctors, home)
    @HttpCode(204)
    remove(@Param("id") id: string) {
      if (id === "missing") throw new AppError("Not found", 404);
    }
  }

  @Module({ imports: [AppModule], controllers: [TestController] })
  class TestModule {}

  const app = await createApp(scope + "_api", TestModule);
  t.after(async () => {
    try {
      if (redis.isReady) await redis.del([doctors, home].map(name => "nivora:cache:version:" + name));
      if (mongoose.connection.name === scope) await mongoose.connection.dropDatabase();
    } finally {
      await app.close();
    }
  });
  await app.listen(0, "127.0.0.1");
  const base = await app.getUrl() + "/api";
  const request = (path: string, options?: RequestInit) => fetch(base + path, options);

  await t.test("visit requests belong to the signed-in patient", async () => {
    const path = "/visits/current";
    const a = await User.create({ phone: "+12125550181" });
    const b = await User.create({ phone: "+12125550182" });
    const first = access(a.id, (await createSession(a.id)).id);
    const second = access(b.id, (await createSession(b.id)).id);
    const put = (body: object) => request(path, {
      method: "PUT", body: JSON.stringify(body), headers: { ...first.headers, "content-type": "application/json" },
    });
    const visit = { service: "Dental implants", doctor: "Dr. Sara Ellis", day: visitDays()[0], time: "9:00 am" };
    assert.equal((await request(path)).status, 401);
    assert.equal((await put({ ...visit, user: b.id })).status, 422);
    assert.equal((await put({ ...visit, day: "yesterday" })).status, 422);
    assert.deepEqual((await (await put(visit)).json()).data, visit);
    assert.equal((await (await request(path, second)).json()).data, null);
    await request(path, { ...second, method: "DELETE" });
    assert.deepEqual((await (await request(path, first)).json()).data, visit);
    assert.equal((await (await put({ ...visit, time: "10:30 am" })).json()).data.time, "10:30 am");
    await request(path, { ...first, method: "DELETE" });
    assert.equal((await (await request(path, first)).json()).data, null);
  });

  await t.test("Nest phone signup, single-use OTP, session rotation and signout", async ctx => {
    let code = "";
    const phone = "+12125550155";
    const sms = ctx.mock.method(app.get(SmsService), "sendCode", async (to: string, value: string) => {
      assert.equal(to, phone);
      code = value;
    });
    const post = (path: string, body = {}, cookie = "") => request("/auth/" + path, {
      method: "POST", headers: { "content-type": "application/json", cookie }, body: JSON.stringify(body),
    });
    const readCookie = (response: Response, name: string) => {
      const row = response.headers.getSetCookie().find(value => value.startsWith(name + "="));
      assert.ok(row && row.includes("HttpOnly") && row.includes("SameSite=Lax"));
      return row.split(";")[0];
    };
    assert.equal((await post("refresh")).status, 401);
    assert.equal((await post("verify-code", { phone, code: "12" })).status, 422);
    const sends = await Promise.all([post("send-code", { phone: "+1 (212) 555-0155" }), post("send-code", { phone })]);
    assert.deepEqual(sends.map(r => r.status).sort(), [200, 429]);
    assert.equal(sms.mock.callCount(), 1);
    assert.match(code, /^[0-9]{6}$/);
    const sent = sends.find(r => r.ok)!;
    assert.equal(sent.headers.get("cache-control"), "no-store");
    assert.ok(sent.headers.get("ratelimit")?.includes("send-otp"));
    const attempts = await Promise.all([post("verify-code", { phone, code }), post("verify-code", { phone, code })]);
    assert.deepEqual(attempts.map(r => r.status).sort(), [200, 400]);
    const verified = attempts.find(r => r.ok)!;
    const body = await verified.json();
    assert.equal(body.data.phone, phone);
    assert.equal(body.data.role, "user");
    assert.ok(body.data.lastLoginAt);
    assert.equal(body.tokens, undefined);
    const first = readCookie(verified, "accessToken");
    assert.equal((await request("/auth/admin-access")).status, 401);
    assert.equal((await request("/auth/admin-access", { headers: { cookie: first } })).status, 403);
    assert.ok(verified.headers.getSetCookie().some(row => /^refreshToken=[^;]+;/.test(row) && row.includes("Path=/;")));
    assert.equal(verifyAccess(first.split("=")[1]).role, "user");
    const second = readCookie(verified, "refreshToken");
    const refreshClaims = verifyRefresh(second.split("=")[1]);
    assert.equal(refreshClaims?.sessionId, verifyAccess(first.split("=")[1]).sessionId);
    assert.equal(refreshClaims?.role, "user");
    assert.equal(verifyRefresh(first.split("=")[1]), null);
    assert.throws(() => verifyAccess(second.split("=")[1]));
    const me = (cookie: string) => request("/me", { headers: { cookie } });
    const current = await (await me(first)).json();
    assert.equal(current.id, body.data._id);
    assert.equal(await Session.countDocuments({ user: current.id }), 1);
    const rotations = await Promise.all([post("refresh", {}, second), post("refresh", {}, second)]);
    assert.deepEqual(rotations.map(r => r.status).sort(), [200, 401]);
    const refreshed = rotations.find(r => r.ok)!;
    const third = readCookie(refreshed, "accessToken");
    const fourth = readCookie(refreshed, "refreshToken");
    assert.equal(verifyAccess(third.split("=")[1]).role, "user");
    assert.notEqual(third, first);
    assert.notEqual(fourth, second);
    assert.deepEqual(await (await me(third)).json(), current);
    const out = await post("signout", {}, fourth);
    for (const name of ["accessToken", "refreshToken", "sessionHint"]) {
      assert.ok(out.headers.getSetCookie().some(value => value.startsWith(name + "=") && value.includes("1970")));
    }
    assert.equal((await me(first)).status, 401);
    assert.equal((await me(third)).status, 401);
    assert.equal((await post("refresh", {}, fourth)).status, 401);
  });

  await t.test("OTP attempt cap, resend after SMS failure, admin login and banned users", async ctx => {
    const phone = "+989120000001";
    let code = "";
    let unavailable = true;
    ctx.mock.method(app.get(SmsService), "sendCode", async (_phone: string, value: string) => {
      if (unavailable) throw new AppError("Provider failed", 502);
      code = value;
    });
    const otp = app.get(OtpService);
    await assert.rejects(otp.send(phone), { status: 502 });
    unavailable = false;
    await otp.send(phone);
    for (let i = 0; i < 5; i++) await assert.rejects(otp.verify(phone, "000000"), { status: 400 });
    await assert.rejects(otp.verify(phone, code), /expired/);
    const service = app.get(AuthService);
    const login = async () => {
      await service.sendCode(phone);
      return service.verifyCode({ phone, code }, { ip: "127.0.0.1", userAgent: "" });
    };
    const first = await login();
    assert.equal(first.user.role, "admin");
    assert.equal((await request("/auth/admin-access", cookie(first.tokens.accessToken))).status, 200);
    assert.equal(verifyAccess(first.tokens.accessToken).role, "admin");
    const second = await login();
    assert.equal(first.user.id, second.user.id);
    assert.equal(await Session.countDocuments({ user: first.user.id }), 2);
    await first.user.updateOne({ isBanned: true });
    await assert.rejects(login(), { status: 403 });
    await assert.rejects(service.refresh(first.tokens.refreshToken, { ip: "", userAgent: "" }), { status: 401 });
  });

  await t.test("Zod, ObjectId, JSON errors and missing routes", async () => {
    const id = new mongoose.Types.ObjectId().toString();
    const post = (key: string, body: string) => request("/input/" + key, {
      method: "POST", headers: { "content-type": "application/json" }, body,
    });
    const data = JSON.stringify({ phone: "+1 (212) 555-0146" });
    assert.equal((await post("bad", data)).status, 422);
    const invalid = await post(id, "{}");
    assert.equal(invalid.status, 422);
    const form = await invalid.json();
    assert.equal(form.success, false);
    assert.equal(form.message, "Please check the form");
    assert.ok(form.errors.phone);
    const malformed = await post(id, "{");
    assert.equal(malformed.status, 400);
    assert.deepEqual(await malformed.json(), { success: false, message: "Invalid JSON" });
    assert.deepEqual(await (await post(id, data)).json(), { params: { id }, body: { phone: "+12125550146" } });
    const missing = await request("/missing?secret=hidden");
    assert.equal(missing.status, 404);
    assert.deepEqual(await missing.json(), { success: false, message: "Not found: GET /api/missing" });
  });

  await t.test("HTTP errors use a consistent, non-cacheable response", async () => {
    const unsupported = await request("/input/test", {
      method: "POST", headers: { "content-type": "application/json; charset=iso-8859-1" }, body: "{}",
    });
    const invalidUrl = await request("/input/%ZZ", { method: "POST" });
    const failure = await request("/failure");
    for (const [response, status, error] of [
      [unsupported, 415, "Unsupported media type"],
      [invalidUrl, 400, "Invalid URL encoding"],
      [failure, 503, "Something went wrong"],
    ] as const) {
      assert.equal(response.status, status);
      assert.equal(response.headers.get("cache-control"), "no-store");
      assert.deepEqual(await response.json(), { success: false, message: error });
    }
  });

  await t.test("authentication propagates database failures for both modes", async ctx => {
    const userId = new mongoose.Types.ObjectId().toString();
    const session = await createSession(userId);
    ctx.mock.method(User, "findById", async () => { throw new Error("private database detail"); });
    for (const path of ["/me", "/optional"]) {
      const response = await request(path, access(userId, session.id));
      assert.equal(response.status, 500);
      assert.deepEqual(await response.json(), { success: false, message: "Something went wrong" });
    }
  });

  await t.test("cookie authentication, optional auth, roles and bans", async () => {
    const user = await User.create({ phone: "+12125550146" });
    const session = await createSession(user.id);
    const valid = access(user.id, session.id);
    const expired = jwt.sign({ userId: user.id, sessionId: session.id }, secret, { expiresIn: -10 });
    assert.equal((await request("/me")).status, 401);
    assert.equal((await request("/me", cookie(expired))).status, 401);
    assert.deepEqual(await (await request("/me", valid)).json(), { id: user.id, sessionId: session.id });
    assert.deepEqual(await (await request("/optional")).json(), { loggedIn: false });
    assert.deepEqual(await (await request("/optional", valid)).json(), { loggedIn: true });
    assert.equal((await request("/admin", valid)).status, 403);
    const path = "/mixed?id=" + scope;
    assert.deepEqual(await (await request(path)).json(), { id: null });
    const personalized = await request(path, valid);
    assert.equal(personalized.headers.get("cache-control"), "private, no-store");
    assert.deepEqual(await personalized.json(), { id: user.id });
    assert.deepEqual(await (await request(path)).json(), { id: null });
    await user.updateOne({ role: "admin" });
    assert.equal((await request("/admin", valid)).status, 200);
    await user.updateOne({ isBanned: true });
    assert.equal((await request("/me", valid)).status, 403);
    assert.deepEqual(await (await request("/optional", valid)).json(), { loggedIn: false });
  });

  await t.test("only active sessions belonging to the token owner grant access", async () => {
    const user = await User.create({ phone: "+12125550150" });
    const other = await User.create({ phone: "+12125550151" });
    const phone = await createSession(user.id);
    const laptop = await createSession(user.id, "desktop");
    const mobile = access(user.id, phone.id);
    const desktop = access(user.id, laptop.id);
    assert.equal((await request("/me", mobile)).status, 200);
    assert.equal((await request("/me", access(other.id, phone.id))).status, 401);
    const legacy = jwt.sign({ id: user.id }, secret, { expiresIn: 60 });
    assert.equal((await request("/me", cookie(legacy))).status, 401);
    await phone.updateOne({ revokedAt: new Date() });
    assert.equal((await request("/me", mobile)).status, 401);
    assert.deepEqual(await (await request("/optional", mobile)).json(), { loggedIn: false });
    assert.equal((await request("/me", desktop)).status, 200);
    await laptop.updateOne({ expiresAt: new Date(0) });
    assert.equal((await request("/me", desktop)).status, 401);
  });

  await t.test("Redis enforces the IP limit and resets it after expiry", async () => {
    assert.equal((await request("/limit")).status, 200);
    const blocked = await request("/limit");
    assert.equal(blocked.status, 429);
    assert.equal(blocked.headers.get("retry-after"), "1");
    assert.ok(blocked.headers.get("ratelimit")?.includes(scope + '"'));
    await new Promise(resolve => setTimeout(resolve, 1100));
    assert.equal((await request("/limit")).status, 200);
  });

  await t.test("phone limits use independent, normalized, private keys", async () => {
    const send = (phone: string) => request("/phone", {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ phone }),
    });
    assert.equal((await send("+1 (212) 555-0146")).status, 200);
    const blocked = await send("+12125550146");
    assert.equal(blocked.status, 429);
    assert.equal((await blocked.json()).message, "Wait before retrying");
    assert.equal((await send("+12125550147")).status, 200);
    const keys = await redis.keys("rl:" + scope + "_phone:*");
    assert.equal(keys.length, 2);
    assert.ok(keys.every(key => /:[a-f0-9]{64}$/.test(key)));
  });

  await t.test("users sharing an IP have independent counters", async () => {
    const send = async (id: string) => request("/user", access(id, (await createSession(id)).id));
    const a = await User.create({ phone: "+12125550148" });
    const b = await User.create({ phone: "+12125550149" });
    assert.equal((await send(a.id)).status, 200);
    assert.equal((await send(a.id)).status, 429);
    assert.equal((await send(b.id)).status, 200);
  });

  await t.test("Redis errors block requests instead of disabling protection", async ctx => {
    ctx.mock.method(redis, "eval", async () => { throw new Error("offline"); });
    assert.equal((await request("/limit")).status, 503);
  });

  await t.test("cache only public responses", async () => {
    const get = async (path: string, headers?: HeadersInit) => (await (await request(path + "?id=" + scope, { headers })).json()).hits;
    assert.equal(await get("/public"), 1);
    assert.equal(await get("/public"), 1);
    assert.equal(await get("/public", { cookie: "session=test" }), 2);
    assert.equal(await get("/public", { authorization: "Bearer test" }), 3);
    assert.equal(await get("/private"), 4);
    assert.equal(await get("/private"), 5);
    assert.equal(await invalidateCache("/api/public?id=" + scope), 1);
    assert.equal(await get("/public"), 6);
  });

  await t.test("successful deletion invalidates related lists, details and home only", async () => {
    const user = await User.create({ phone: "+12125550152" });
    const session = await createSession(user.id);
    const options = { ...access(user.id, session.id), method: "DELETE" };
    const read = async () => Promise.all([
      "/doctors?page=1", "/doctors?page=2", "/doctors/1", "/home", "/gallery",
    ].map(async path => (await (await request(path)).json()).value));
    const before = await read();
    assert.ok(before.every(Boolean));
    assert.equal((await request("/doctors/1", { method: "DELETE" })).status, 401);
    assert.equal((await request("/doctors/missing", options)).status, 404);
    assert.deepEqual(await read(), before);
    assert.equal((await request("/doctors/1", options)).status, 204);
    const after = await read();
    for (let i = 0; i < 4; i++) assert.notEqual(after[i], before[i]);
    assert.equal(after[4], before[4]);
    assert.deepEqual(await read(), after);
  });

  await t.test("upload checks file contents and size", async () => {
    const send = async (bytes: BlobPart) => {
      const body = new FormData();
      body.set("image", new Blob([bytes], { type: "image/png" }), "photo.png");
      return (await request("/upload", { method: "POST", body })).status;
    };
    assert.equal(await send("plain text"), 415);
    assert.equal(await send(Buffer.alloc(5242881)), 422);
    assert.equal(await send(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=", "base64")), 201);
  });
});
