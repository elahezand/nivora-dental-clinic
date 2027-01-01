import { NextResponse, type NextRequest } from "next/server";
import type { User } from "./types/auth";
import { AUTH_COOKIES, ROLES, ROUTES } from "./utils/constant";
import { filterApi } from "./utils/filterApi";

const PROTECTED_ROUTES = [ROUTES.ACCOUNT, ROUTES.ADMIN, "/book", "/dashboard", "/appointment/success"];
const GUEST_ROUTES = [ROUTES.LOGIN, "/register"];

const matches = (path: string, routes: readonly string[]) =>
  routes.some(route => path === route || path.startsWith(route + "/"));

type Session = {
  isLoggedIn: boolean;
  role: User["role"] | null;
  isStale: boolean;
  canRefresh: boolean;
};

function readRole(token: string | undefined, kind: "access" | "refresh"): User["role"] | null {
  const parts = token?.split(".");
  if (!parts || parts.length !== 3 || parts.some(part => !part)) return null;
  try {
    const claims = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    if (claims.kind !== kind || !Number.isSafeInteger(claims.exp) || claims.exp <= Date.now() / 1000) return null;
    return claims.role === ROLES.USER || claims.role === ROLES.ADMIN ? claims.role : null;
  } catch {
    return null;
  }
}

function readSession(request: NextRequest): Session {
  const access = request.cookies.get(AUTH_COOKIES.ACCESS)?.value;
  const accessRole = readRole(access, "access");
  const refreshRole = readRole(request.cookies.get(AUTH_COOKIES.REFRESH)?.value, "refresh");
  return {
    isLoggedIn: Boolean(accessRole),
    role: accessRole ?? refreshRole,
    isStale: Boolean(access && !accessRole),
    canRefresh: !accessRole && Boolean(refreshRole),
  };
}

function redirectTo(request: NextRequest, path: string, withNext = false) {
  const url = new URL(path, request.url);
  if (withNext) url.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.redirect(url);
}

function destination(request: NextRequest, role: Session["role"]) {
  const fallback = role === ROLES.ADMIN ? ROUTES.ADMIN : ROUTES.ACCOUNT;
  const next = request.nextUrl.searchParams.get("next");
  if (!next) return fallback;
  const url = URL.parse(next, request.url);
  if (!url || url.origin !== request.nextUrl.origin) return fallback;
  if (!matches(url.pathname, PROTECTED_ROUTES) || url.pathname.startsWith("//")) return fallback;
  if (matches(url.pathname, [ROUTES.ADMIN]) && role !== ROLES.ADMIN) return fallback;
  return url.pathname + url.search;
}

function route(request: NextRequest, session: Session) {
  const { pathname } = request.nextUrl;
  if (session.canRefresh && request.nextUrl.searchParams.get("restored") !== "1") {
    return NextResponse.rewrite(new URL("/restore", request.url));
  }
  if (matches(pathname, PROTECTED_ROUTES) && !session.isLoggedIn) {
    return redirectTo(request, ROUTES.LOGIN, true);
  }
  if (matches(pathname, [ROUTES.ADMIN]) && session.role !== ROLES.ADMIN) {
    return redirectTo(request, ROUTES.ACCOUNT);
  }
  if (matches(pathname, GUEST_ROUTES) && session.isLoggedIn) {
    return redirectTo(request, destination(request, session.role));
  }
  return NextResponse.next();
}

function syncLoggedInFlag(request: NextRequest, response: NextResponse, session: Session) {
  const flag = AUTH_COOKIES.LOGGED_IN;
  const value = session.role === ROLES.ADMIN ? "admin" : "1";
  if (session.isLoggedIn && request.cookies.get(flag)?.value !== value) {
    response.cookies.set(flag, value, { path: "/", sameSite: "lax", secure: request.nextUrl.protocol === "https:" });
  } else if (!session.isLoggedIn && request.cookies.has(flag)) {
    response.cookies.delete(flag);
  }
  if (session.isStale) response.cookies.delete(AUTH_COOKIES.ACCESS);
  return response;
}

export function proxy(request: NextRequest) {
  if (matches(request.nextUrl.pathname, ["/api"])) return filterApi(request);
  const session = readSession(request);
  const response = route(request, session);
  response.headers.set("Cache-Control", "private, no-store");
  return syncLoggedInFlag(request, response, session);
}

export const config = {
  matcher: ["/api/:path*", "/admin/:path*", "/dashboard/:path*", "/login", "/register", "/book", "/portal", "/appointment/success"],
};
