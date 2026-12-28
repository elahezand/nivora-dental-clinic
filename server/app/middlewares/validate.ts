import type { RequestHandler } from "express";
import type { ZodError, ZodType } from "zod";

export function zodErrors(error: ZodError): Record<string, string> {
  const fields = new Map<string, string>();
  for (const issue of error.issues) {
    const field = issue.path.join(".") || "_form";
    if (!fields.has(field)) fields.set(field, issue.message);
  }
  return Object.fromEntries(fields);
}

export function validate(schema: ZodType, source: "body" | "params" | "query" = "body"): RequestHandler {
  return async (req, res, next) => {
    const parsed = await schema.parseAsync(req[source]);
    req.validated ??= {};
    req.validated[source] = parsed;
    if (source === "body") req.body = parsed;
    next();
  };
}
