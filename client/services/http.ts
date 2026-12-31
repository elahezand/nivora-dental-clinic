import axios, { type AxiosError } from "axios";
import { toApiError } from "../utils/apiError";
import { ENDPOINTS } from "../utils/constant";

declare module "axios" {
  interface AxiosRequestConfig {
    skipAuthRefresh?: boolean;
    errorFallback?: string;
    _retry?: boolean;
    _generation?: number;
  }
}

const config = { baseURL: "/api", withCredentials: true, timeout: 15000, allowAbsoluteUrls: false };
export const http = axios.create(config);
const excluded = new Set<string>(Object.values(ENDPOINTS));
let refreshPromise: Promise<void> | undefined;
let generation = 0;

export function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = axios.post(ENDPOINTS.REFRESH, {}, config)
      .then(() => { generation++; })
      .finally(() => { refreshPromise = undefined; });
  }
  return refreshPromise;
}

http.interceptors.request.use(request => {
  request._generation = generation;
  return request;
});

http.interceptors.response.use(response => response, async (error: AxiosError) => {
  if (axios.isCancel(error)) throw error;
  const request = error.config;
  const path = "/" + (request?.url ?? "").split("?")[0].replace(/^\/+|\/+$/g, "");
  if (typeof window !== "undefined" && request && error.response?.status === 401 &&
      !request.skipAuthRefresh && !request._retry && !excluded.has(path)) {
    request._retry = true;
    try {
      if (request._generation === generation) await refreshSession();
    } catch (cause) {
      const failure = toApiError(cause);
      if (failure.status === 401) window.dispatchEvent(new Event("nivora:session-expired"));
      throw failure;
    }
    return http(request);
  }
  throw toApiError(error, request?.errorFallback);
});

export default http;
