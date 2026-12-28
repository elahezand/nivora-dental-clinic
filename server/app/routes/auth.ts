import { Router } from "express";
import { sendCode, verifyCode, refresh, signout } from "../controllers/auth/auth.js";
import { byPhone, rateLimit } from "../middlewares/rate-limit.js";
import { validate } from "../middlewares/validate.js";
import { loginSchema, verifyOtpSchema } from "../validator/user.js";

export const authRoutes = Router();

authRoutes.use((_req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

authRoutes.post("/send-code",
  validate(loginSchema),
  rateLimit({ name: "send-otp", max: 3, windowSec: 120, key: byPhone }),
  sendCode,
);
authRoutes.post("/verify-code",
  validate(verifyOtpSchema),
  rateLimit({ name: "verify-otp", max: 5, windowSec: 300, key: byPhone }),
  verifyCode,
);
authRoutes.post("/refresh", refresh);
authRoutes.post("/signout", signout);
