import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  service: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true },
  startsAt: { type: Date, required: true },
  endsAt: {
    type: Date, required: true,
    validate: {
      validator(this: { startsAt: Date }, end: Date) { return end > this.startsAt; },
      message: "Appointment must end after it starts",
    },
  },
  status: {
    type: String, required: true, default: "pending",
    enum: ["pending", "confirmed", "checked_in", "in_progress", "completed", "cancelled", "no_show"],
  },
  cancelledAt: Date,
}, { timestamps: true });

appointmentSchema.index({ patient: 1, startsAt: -1 });
appointmentSchema.index({ doctor: 1, startsAt: 1 }, {
  unique: true, partialFilterExpression: { status: { $in: ["pending", "confirmed", "checked_in", "in_progress"] } },
});

export default mongoose.model("Appointment", appointmentSchema);
