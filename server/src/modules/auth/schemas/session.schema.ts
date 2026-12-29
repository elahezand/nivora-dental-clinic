import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  ip: { type: String, select: false },
  userAgent: { type: String, select: false, maxlength: 300 },
  tokenHash: { type: String, required: true, unique: true, select: false, match: /^[a-f0-9]{64}$/ },
  device: {
    type: { type: String, required: true },
    browser: { type: String, required: true },
    os: { type: String, required: true },
  },
  lastSeenAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true, expires: 0 },
  revokedAt: { type: Date, default: null },
}, {
  timestamps: true,
  toJSON: { transform: (_, data) => {
    for (const key of ["tokenHash", "ip", "userAgent"]) Reflect.deleteProperty(data, key);
  } },
});

sessionSchema.index({ user: 1, revokedAt: 1, lastSeenAt: -1 });

export default mongoose.model("Session", sessionSchema);
