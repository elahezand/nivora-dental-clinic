import type User from "../../modules/users/schemas/user.schema.js";

declare global {
  namespace Express {
    interface Request {
      user?: InstanceType<typeof User>;
      sessionId?: string;
    }
  }
}
