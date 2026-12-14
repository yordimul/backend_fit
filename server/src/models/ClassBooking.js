import mongoose from "mongoose";

const gymClassSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    trainerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    scheduleText: { type: String, required: true },
    room: { type: String, required: true },
    capacity: { type: Number, required: true, min: 1 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const classBookingSchema = new mongoose.Schema(
  {
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "GymClass", required: true },
    memberId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["confirmed", "canceled"], default: "confirmed" },
  },
  { timestamps: true }
);

classBookingSchema.index({ classId: 1, memberId: 1 }, { unique: true });

export const GymClass =
  mongoose.models.GymClass || mongoose.model("GymClass", gymClassSchema);
export const ClassBooking =
  mongoose.models.ClassBooking || mongoose.model("ClassBooking", classBookingSchema);