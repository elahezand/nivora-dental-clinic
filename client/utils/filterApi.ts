import { NextResponse, type NextRequest } from "next/server";


export function filterApi(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const origin = request.headers.get("origin");
  if (!["GET", "HEAD"].includes(request.method) &&
      (request.headers.get("sec-fetch-site") === "cross-site" ||
       (origin && origin !== request.nextUrl.protocol + "//" + request.headers.get("host")))) {
    return NextResponse.json({ success: false, message: "Invalid origin" }, { status: 403 });
  }

  const headers = new Headers(request.headers);
  const names = ["accessToken"];
  if (pathname === "/api/auth/refresh" || pathname === "/api/auth/signout") names.push("refreshToken");
  const auth = names.flatMap(name => {
    const value = request.cookies.get(name)?.value;
    return value ? [name + "=" + encodeURIComponent(value)] : [];
  });
  headers.delete("cookie");
  if (auth.length) headers.set("cookie", auth.join("; "));
  return NextResponse.next({ request: { headers } });
}

