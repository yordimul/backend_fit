import bcrypt from "bcryptjs";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    phone: { type: String, default: "" },
    role: {
      type: String,
      enum: ["member", "receptionist", "trainer", "admin"],
      default: "member",
    },
    specialty: { type: String, default: "" },
    shift: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
    memberCode: { type: String, unique: true, sparse: true },
    planId: { type: mongoose.Schema.Types.ObjectId, ref: "MembershipPlan", default: null },
    subscriptionStatus: {
      type: String,
      enum: ["active", "expired", "none"],
      default: "none",
    },
    subscriptionEndDate: { type: Date, default: null },
  },
  { timestamps: true }


  
);
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.passwordHash);
};

export default mongoose.models.User || mongoose.model("User", userSchema);