import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  description: String,
  image: String,
  icon: String,
  durationMinutes: { type: Number, required: true, min: 1, max: 1440, validate: Number.isInteger },
  isActive: { type: Boolean, default: true, required: true },
}, { timestamps: true });

export default mongoose.model("Service", serviceSchema);
