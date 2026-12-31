export const ENDPOINTS = {
  SEND_CODE: "/auth/send-code",
  VERIFY_CODE: "/auth/verify-code",
  REFRESH: "/auth/refresh",
  SIGN_OUT: "/auth/signout",
} as const;

export const ROUTES = { ACCOUNT: "/portal", ADMIN: "/admin", LOGIN: "/login" } as const;
export const ROLES = { ADMIN: "admin", USER: "user" } as const;
export const AUTH_COOKIES = {
  ACCESS: "accessToken", REFRESH: "refreshToken", LOGGED_IN: "nivora_logged_in",
} as const;
