import type User from "../models/User.js";

declare global {
  namespace Express {
    interface Request {
      user?: InstanceType<typeof User>;
      sessionId?: string;
      validated?: Partial<Record<"body" | "params" | "query", unknown>>;
    }
  }
}
