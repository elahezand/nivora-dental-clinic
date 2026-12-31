export type SendCodeBody = { phone: string };
export type VerifyCodeBody = SendCodeBody & { code: string };
export type User = {
  _id: string;
  name?: string;
  email?: string;
  phone: string;
  role: "user" | "admin";
  lastLoginAt?: string;
};
