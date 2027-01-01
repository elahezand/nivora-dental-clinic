import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true, sparse: true },
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  specialty: { type: String, required: true, trim: true },
  bio: String,
  image: String,
  services: [{ type: mongoose.Schema.Types.ObjectId, ref: "Service" }],
  isActive: { type: Boolean, default: true, required: true },
}, { timestamps: true });

export default mongoose.model("Doctor", doctorSchema);
