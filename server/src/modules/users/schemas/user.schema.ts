import mongoose from "mongoose";

const roles = ["user", "admin"] as const;
export type Role = (typeof roles)[number];

const userSchema = new mongoose.Schema({
  name: String,
  role: { type: String, enum: roles, default: "user", required: true },
  isBanned: { type: Boolean, default: false, required: true },
  lastLoginAt: Date,
  email: { type: String, trim: true, lowercase: true },
  phone: { type: String, required: true, unique: true },
}, {
  timestamps: true,
});

export default mongoose.model("User", userSchema);
