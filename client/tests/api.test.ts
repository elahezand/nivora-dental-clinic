import assert from "node:assert/strict";
import test from "node:test";
import axios, { AxiosError, type AxiosAdapter } from "axios";
import { NextRequest } from "next/server";
import { proxy } from "../proxy";
import { QueryClient } from "@tanstack/react-query";
import { invalidate } from "../utils/cache";
import http from "../services/http";

test("concurrent 401s share a single refresh and auth failures never loop", async t => {
  const original = axios.defaults.adapter;
  const previous = http.defaults.adapter;
  const windowDescriptor = Object.getOwnPropertyDescriptor(globalThis, "window");
  Object.defineProperty(globalThis, "window", { value: new EventTarget(), configurable: true });
  t.after(() => {
    axios.defaults.adapter = original;
    http.defaults.adapter = previous;
    if (windowDescriptor) Object.defineProperty(globalThis, "window", windowDescriptor);
    else Reflect.deleteProperty(globalThis, "window");
  });
  let refreshes = 0;
  const adapter: AxiosAdapter = async config => {
    const ok = { data: { success: true }, status: 200, statusText: "OK", config, headers: {} };
    if (config.url === "/auth/refresh") {
      refreshes++;
      await new Promise(resolve => setTimeout(resolve, 10));
      return ok;
    }
    if (config._retry && config.url !== "/always-denied") return ok;
    throw new AxiosError("Unauthorized", "401", config, undefined, {
      ...ok, status: 401, data: { message: "Expired" },
    });
  };
  axios.defaults.adapter = http.defaults.adapter = adapter;
  await Promise.all([http.get("/first"), http.get("/second")]);
  assert.equal(refreshes, 1);
  await assert.rejects(http.post("/auth/verify-code"), { status: 401 });
  await assert.rejects(http.get("/private", { skipAuthRefresh: true }), { status: 401 });
  assert.equal(refreshes, 1);
  await assert.rejects(http.get("/always-denied"), { status: 401 });
  assert.equal(refreshes, 2);
});

test("API proxy restricts cookies and rejects cross-origin mutations", async () => {
  const request = (path: string, origin = "https://clinic.test") => new NextRequest("https://clinic.test/api/" + path, {
    method: "POST",
    headers: { host: "clinic.test", origin, cookie: "accessToken=a; refreshToken=b; unrelated=c" },
  });
  const normal = proxy(request("visits?page=2"));
  assert.equal(normal.headers.get("x-middleware-request-cookie"), "accessToken=a");
  assert.equal(normal.headers.get("x-middleware-next"), "1");
  const refresh = proxy(request("auth/refresh"));
  assert.equal(refresh.headers.get("x-middleware-request-cookie"), "accessToken=a; refreshToken=b");
  assert.equal((proxy(request("auth/signout", "https://other.test"))).status, 403);
  assert.equal((proxy(request("auth/refresh", "null"))).status, 403);
});

test("navigation uses cookies without a network request", async t => {
  const page = (path: string, cookie = "") => new NextRequest("https://clinic.test" + path, { headers: { cookie } });
  const fetchSpy = t.mock.method(globalThis, "fetch", () => { throw new Error("Unexpected network call"); });
  const cookieFor = (role: string, exp = Math.floor(Date.now() / 1000) + 60, kind = "access") =>
    kind + "Token=header." + Buffer.from(JSON.stringify({ role, exp, kind })).toString("base64url") + ".signature";
  let token = cookieFor("user");
  assert.equal((proxy(page("/portal"))).headers.get("location"), "https://clinic.test/login?next=%2Fportal");
  assert.equal((proxy(page("/login", token))).headers.get("location"), "https://clinic.test/portal");
  assert.equal((proxy(page("/portal", token))).status, 200);
  assert.equal((proxy(page("/admin", token))).headers.get("location"), "https://clinic.test/portal");
  assert.equal((proxy(page("/login?next=//other.test", token))).headers.get("location"), "https://clinic.test/portal");
  assert.equal((proxy(page("/portal", token))).cookies.get("nivora_logged_in")?.value, "1");
  token = cookieFor("admin");
  assert.equal((proxy(page("/login", token))).headers.get("location"), "https://clinic.test/admin");
  assert.equal((proxy(page("/admin", token))).status, 200);
  assert.equal((proxy(page("/login?next=%2Fportal%3Fa%3D1", token))).headers.get("location"), "https://clinic.test/portal?a=1");
  token = cookieFor("admin", 1);
  assert.equal((proxy(page("/portal", token))).status, 307);
  assert.equal((proxy(page("/login", token))).status, 200);
  assert.equal(proxy(page("/login?next=%2Fbook%3Fdoctor%3Dellis", cookieFor("user"))).headers.get("location"), "https://clinic.test/book?doctor=ellis");
  const refresh = cookieFor("admin", undefined, "refresh");
  assert.equal(proxy(page("/admin", cookieFor("admin", 1, "refresh"))).status, 307);
  assert.equal(proxy(page("/admin", refresh.replace("refreshToken=", "accessToken="))).status, 307);
  for (const cookies of [refresh, token + "; " + refresh]) {
    const pending = proxy(page("/admin", cookies));
    assert.equal(pending.headers.get("x-middleware-rewrite"), "https://clinic.test/restore");
    assert.equal(pending.headers.get("location"), null);
  }
  assert.equal(proxy(page("/admin", "accessToken=bad; refreshToken=bad")).status, 307);
  assert.equal(proxy(page("/login?restored=1", refresh)).headers.get("x-middleware-next"), "1");
  assert.equal(proxy(page("/portal", cookieFor("user") + "; " + refresh)).headers.get("x-middleware-next"), "1");
  assert.equal(fetchSpy.mock.callCount(), 0);
});

test("invalidates related query variants and batches public tags only once", async () => {
  const client = new QueryClient();
  const list = ["/doctors", { page: 2 }];
  const other = ["/services"];
  client.setQueryData(list, []);
  client.setQueryData(other, []);
  const calls: string[][] = [];
  const action = async (tags: string[]) => { calls.push(tags); };
  await invalidate(client, "/doctors", { tags: ["doctors", "gallery", "doctors"] }, action);
  assert.deepEqual(calls, [["doctors", "gallery"]]);
  assert.equal(client.getQueryState(list)?.isInvalidated, true);
  assert.equal(client.getQueryState(other)?.isInvalidated, false);
  await invalidate(client, "/private", { queryKeys: [other] }, action);
  assert.equal(client.getQueryState(other)?.isInvalidated, true);
  assert.equal(calls.length, 1);
  client.clear();
});
