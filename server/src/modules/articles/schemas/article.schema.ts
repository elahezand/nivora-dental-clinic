import mongoose from "mongoose";

const articleSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  summary: { type: String, trim: true },
  content: { type: String, required: true },
  coverImage: String,
  tags: [{ type: String, trim: true, lowercase: true }],
  publishedAt: { type: Date, default: null },
}, { timestamps: true });

articleSchema.index({ publishedAt: -1 });

export default mongoose.model("Article", articleSchema);
