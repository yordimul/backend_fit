import mongoose from "mongoose";

const membershipPlanSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    priceEtb: { type: Number, required: true },
    durationDays: { type: Number, required: true, default: 30 },
    includesGroupClasses: { type: Boolean, default: false },
    perks: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.MembershipPlan ||
  mongoose.model("MembershipPlan", membershipPlanSchema);