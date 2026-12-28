import { z } from "zod";
import { objectIdSchema } from "../validator/session.js";
import { validate } from "./validate.js";

export function validateObjectId(...names: string[]) {
  const keys = names.length ? names : ["id"];
  const fields = Object.fromEntries(keys.map(name => [name, objectIdSchema]));
  return validate(z.object(fields), "params");
}
