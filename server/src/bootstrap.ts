import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import type { NestExpressApplication } from "@nestjs/platform-express";
import cookieParser from "cookie-parser";
import type { ErrorRequestHandler } from "express";
import { AppError } from "./common/utils/app-error.js";
import { AppModule } from "./app.module.js";
import { RateLimitGuard } from "./common/guards/rate-limit.guard.js";

export async function createApp(scope = "api", root = AppModule) {
  const app = await NestFactory.create<NestExpressApplication>(root, {
    bodyParser: false,
    abortOnError: false,
  });
  app.disable("x-powered-by");
  app.setGlobalPrefix("api");
  app.useGlobalGuards(new RateLimitGuard({ name: scope, max: 120, windowSec: 60 }));
  app.useBodyParser("json", { limit: "100kb" });
  // Avoid exposing a fragment of the request body in Nest's syntax error message.
  const normalizeJsonError: ErrorRequestHandler = (error, _req, _res, next) => {
    next(error?.type === "entity.parse.failed" ? new AppError("Invalid JSON", 400) : error);
  };
  app.use(normalizeJsonError);
  app.use(cookieParser());
  return app;
}
