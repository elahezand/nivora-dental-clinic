import cookieParser from "cookie-parser";
import express from "express";
import { rateLimit } from "./app/middlewares/rate-limit.js";
import { errorHandler, notFound } from "./app/middlewares/error-handler.js";
import { authRoutes } from "./app/routes/auth.js";

export function createApp(routes = express.Router(), scope = "api") {
  const app = express();
  app.disable("x-powered-by");
  app.use(rateLimit({ name: scope, max: 120, windowSec: 60 }));
  app.use(express.json({ limit: "100kb" }));
  app.use(cookieParser());
  app.use("/api/auth", authRoutes);
  app.use(routes);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
