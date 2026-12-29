import type { PipeTransform } from "@nestjs/common";
import type { ZodError, ZodType } from "zod";

export function zodErrors(error: ZodError): Record<string, string> {
  const fields = new Map<string, string>();
  for (const issue of error.issues) {
    const field = issue.path.join(".") || "_form";
    if (!fields.has(field)) fields.set(field, issue.message);
  }
  return Object.fromEntries(fields);
}

export class ZodValidationPipe implements PipeTransform {
  constructor(private readonly schema: ZodType) {}

  transform(value: unknown) {
    return this.schema.parseAsync(value);
  }
}
