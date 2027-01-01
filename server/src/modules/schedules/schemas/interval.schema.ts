import mongoose from "mongoose";
import { z } from "zod";

// Minutes from local midnight. Adjacent intervals may share a boundary.
export const intervalSchema = new mongoose.Schema({
  startMinute: { type: Number, required: true },
  endMinute: { type: Number, required: true },
}, { _id: false });

const hours = z.array(z.object({
  startMinute: z.int().min(0).max(1439),
  endMinute: z.int().min(1).max(1440),
})).refine(items => items.every(({ startMinute, endMinute }, i) =>
  startMinute < endMinute && (i === 0 || items[i - 1].endMinute <= startMinute)
));

export const validIntervals = (items: unknown[]) => hours.safeParse(items).success;
