export function apiUrl(endpoint: string) {
  const base = new URL(process.env.API_URL ?? "http://127.0.0.1:5000/api");
  const prefix = base.pathname.replace(/\/+$/, "") + "/";
  const url = new URL(prefix + endpoint.replace(/^\/+/, ""), base.origin);
  if (url.origin !== base.origin || !url.pathname.startsWith(prefix)) {
    throw new Error("Invalid API endpoint");
  }
  return url;
}
