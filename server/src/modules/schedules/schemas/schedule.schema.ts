import mongoose from "mongoose";
import { intervalSchema, validIntervals } from "./interval.schema.js";

const scheduleSchema = new mongoose.Schema({
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  // Clinic local time, Sunday = 0.
  dayOfWeek: { type: Number, required: true, min: 0, max: 6, validate: Number.isInteger },
  intervals: { type: [intervalSchema], required: true, validate: { validator: (items: unknown[]) => items.length > 0 && validIntervals(items), message: "Expected non-overlapping working hours" } },
}, { timestamps: true });

scheduleSchema.index({ doctor: 1, dayOfWeek: 1 }, { unique: true });

export default mongoose.model("Schedule", scheduleSchema);
