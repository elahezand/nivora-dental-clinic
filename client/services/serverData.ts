import "server-only";
import type { PublicTag } from "../utils/cache";
import { cache } from "react";
import { cookies } from "next/headers";
import { toApiError } from "../utils/apiError";
import { apiUrl } from "./apiUrl";

type ServerFetchOptions = { endpoint: string } & (
  | { authenticated: true; cacheKey?: never; revalidateTime?: never }
  | { authenticated?: false; cacheKey?: PublicTag; revalidateTime?: number }
);

// React memoizes identical calls only for the current server render.
const load = cache(async (endpoint: string, authenticated: boolean, cacheKey?: string, seconds = 60) => {
  const headers = new Headers({ Accept: "application/json" });
  if (authenticated) {
    const access = (await cookies()).get("accessToken")?.value;
    if (access) headers.set("Cookie", "accessToken=" + encodeURIComponent(access));
  }
  const url = apiUrl(endpoint);
  const response = await fetch(url, {
    headers, redirect: "error", signal: AbortSignal.timeout(15000),
    ...(!authenticated && cacheKey && process.env.NODE_ENV === "production"
      ? { next: { revalidate: seconds, tags: [cacheKey] } }
      : { cache: "no-store" as const }),
  }).catch(error => { throw toApiError(error); });

  const data: unknown = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) throw toApiError({ response: { status: response.status, data } });
  return data;
});

export default function serverData<T>({ endpoint, authenticated = false, cacheKey, revalidateTime }: ServerFetchOptions) {
  return load(endpoint, authenticated, cacheKey, revalidateTime) as Promise<T>;
}
