import mongoose from "mongoose";
import { z } from "zod";
import { ZodValidationPipe } from "./zod-validation.pipe.js";

export const objectIdSchema = z.union([
  z.string().regex(/^[a-f0-9]{24}$/i),
  z.instanceof(mongoose.Types.ObjectId),
]);

export class ObjectIdPipe extends ZodValidationPipe {
  constructor() {
    super(objectIdSchema);
  }
}
