import type { Server } from "node:http";
import type { RequestHandler } from "express";
import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import { once } from "node:events";
import test from "node:test";
import express from "express";
import mongoose from "mongoose";
import { createApp } from "../app.js";
import { redis } from "../app/config/redis.js";
import { auth, optionalAuth, requireRole } from "../app/middlewares/auth.js";
import { cache, clearCache, invalidateCache } from "../app/middlewares/cache.js";
import { byPhone, byUser, rateLimit } from "../app/middlewares/rate-limit.js";
import { upload } from "../app/middlewares/upload.js";
import { validate } from "../app/middlewares/validate.js";
import { validateObjectId } from "../app/middlewares/validate-object-id.js";
import { loginSchema } from "../app/validator/user.js";
import User from "../app/models/User.js";
import jwt from "jsonwebtoken";
import { ACCESS_COOKIE, signAccess } from "../app/utils/tokens.js";
import Session from "../app/models/session.js";
import { AppError } from "../app/utils/AppError.js";

test("HTTP middleware", async t => {
  const scope = "test_" + randomUUID();
  const doctors = scope + "_doctors";
  const home = scope + "_home";
  const secret = randomBytes(32).toString("hex");
  process.env.ACCESS_TOKEN_SECRET = secret;
  const createSession = (user: string, type = "mobile") => Session.create({
    user, tokenHash: randomBytes(32).toString("hex"),
    device: { type, browser: "test", os: "test" },
    expiresAt: new Date(Date.now() + 3600000),
  });
  const cookie = (token: string) => ({ headers: { cookie: ACCESS_COOKIE + "=" + token } });
  const access = (userId: string, sessionId: string) => cookie(signAccess({ userId, sessionId }));
  process.env.RATE_LIMIT_SECRET = randomBytes(32).toString("hex");
  let server: Server | undefined;
  t.after(async () => {
    server?.close();
    if (redis.isReady) await redis.del([doctors, home].map(name => "nivora:cache:version:" + name));
    if (redis.isOpen) redis.destroy();
    if (mongoose.connection.name === scope) await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });
  await mongoose.connect("mongodb://127.0.0.1:27017", { dbName: scope, serverSelectionTimeoutMS: 3000 });
  await redis.connect();
  const routes = express.Router();
  const json: RequestHandler = (req, res) => res.json(req.validated);
  routes.post("/input/:id", validateObjectId(), validate(loginSchema), json);
  routes.get("/failure", () => { throw new AppError("private detail", 503); });
  routes.get("/me", auth, (req, res) => res.json({ id: req.user?._id, sessionId: req.sessionId }));
  routes.get("/optional", optionalAuth, (req, res) => res.json({ loggedIn: !!req.user }));
  routes.get("/admin", auth, requireRole("admin"), (req, res) => res.sendStatus(200));
  routes.get("/mixed", optionalAuth, cache(10), (req, res) => {
    res.json({ id: req.user?._id ?? null });
  });
  const ok: RequestHandler = (_req, res) => res.sendStatus(200);
  routes.get("/limit", rateLimit({ name: scope, max: 1, windowSec: 1 }), ok);
  routes.post("/phone", validate(loginSchema), rateLimit({
    name: scope + "_phone", max: 1, windowSec: 30, key: byPhone, message: "Wait before retrying",
  }), ok);
  routes.get("/user", auth, rateLimit({
    name: scope + "_user", max: 1, windowSec: 30, key: byUser,
  }), ok);
  routes.post("/upload", upload(), (req, res) => res.sendStatus(201));
  let hits = 0;
  routes.get("/public", cache(10), (req, res) => res.json({ hits: ++hits }));
  routes.get("/private", cache(10), (req, res) => res.set("Cache-Control", "private").json({ hits: ++hits }));
  const snapshot: RequestHandler = (_req, res) => res.json({ value: randomUUID() });
  routes.get("/doctors", cache(30, doctors), snapshot);
  routes.get("/doctors/:id", cache(30, doctors), snapshot);
  routes.get("/home", cache(30, home), snapshot);
  routes.get("/gallery", cache(30, scope + "_gallery"), snapshot);
  routes.delete("/doctors/:id", auth, clearCache(doctors, home), (req, res) => {
    if (req.params.id === "missing") throw new AppError("Not found", 404);
    res.sendStatus(204);
  });
  server = createApp(routes, scope + "_api").listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const request = (path: string, options?: RequestInit) => fetch("http://127.0.0.1:" + address.port + path, options);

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
    assert.equal((await post(id, "{")).status, 400);
    assert.deepEqual(await (await post(id, data)).json(), { params: { id }, body: { phone: "+12125550146" } });
    const missing = await request("/missing?secret=hidden");
    assert.equal(missing.status, 404);
    assert.deepEqual(await missing.json(), { success: false, message: "Not found: GET /missing" });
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
    assert.equal(await invalidateCache("/public?id=" + scope), 1);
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
