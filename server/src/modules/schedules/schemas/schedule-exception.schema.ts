import mongoose from "mongoose";
import { z } from "zod";
import { intervalSchema, validIntervals } from "./interval.schema.js";

const scheduleExceptionSchema = new mongoose.Schema({
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  // Local calendar date. Empty intervals close the day, otherwise they replace weekly hours.
  date: { type: String, required: true, validate: (value: string) => z.iso.date().safeParse(value).success },
  intervals: { type: [intervalSchema], required: true, default: undefined, validate: validIntervals },
  reason: { type: String, trim: true },
}, { timestamps: true });

scheduleExceptionSchema.index({ doctor: 1, date: 1 }, { unique: true });

export default mongoose.model("ScheduleException", scheduleExceptionSchema);
