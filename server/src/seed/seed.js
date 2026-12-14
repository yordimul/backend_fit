import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import MembershipPlan from "../models/MembershipPlan.js";
import { GymClass } from "../models/ClassBooking.js";

async function seed() {
  await connectDB();

  const passwordHash = await bcrypt.hash("fitsphere123", 10);

  // 1. Membership Plans
  const plansData = [
    {
      name: "Basic Monthly",
      priceEtb: 1500,
      durationDays: 30,
      includesGroupClasses: false,
      perks: ["Unlimited gym floor & cardio zone", "Locker room & showers"],
      isActive: true,
    },
    {
      name: "Pro Athlete",
      priceEtb: 2400,
      durationDays: 30,
      includesGroupClasses: true,
      perks: ["Unlimited group classes", "Full gym floor & sauna", "Priority booking"],
      isActive: true,
    },
    {
      name: "Quarterly Unlimited",
      priceEtb: 6500,
      durationDays: 90,
      includesGroupClasses: true,
      perks: ["All Pro Athlete perks", "2 private trainer sessions", "1 monthly guest pass"],
      isActive: true,
    },
  ];

  const plans = {};
  for (const plan of plansData) {
    plans[plan.name] = await MembershipPlan.findOneAndUpdate(
      { name: plan.name },
      plan,
      { upsert: true, new: true }
    );
  }

  // 2. Staff & Sample Member
  const dawit = await User.findOneAndUpdate(
    { email: "dawit@fitsphere.et" },
    {
      name: "Coach Dawit Mekonnen",
      email: "dawit@fitsphere.et",
      passwordHash,
      phone: "+251 91 110 2233",
      role: "trainer",
      specialty: "HIIT & Strength Conditioning",
      shift: "Morning (06:00 AM – 02:00 PM)",
      isActive: true,
    },
    { upsert: true, new: true }
  );

  const selam = await User.findOneAndUpdate(
    { email: "selam@fitsphere.et" },
    {
      name: "Coach Selam Tadesse",
      email: "selam@fitsphere.et",
      passwordHash,
      phone: "+251 91 220 3344",
      role: "trainer",
      specialty: "Olympic Lifting & Hypertrophy",
      shift: "Evening (02:00 PM – 10:00 PM)",
      isActive: true,
    },
    { upsert: true, new: true }
  );

  await User.findOneAndUpdate(
    { email: "sara.desk@fitsphere.et" },
    {
      name: "Sara Bekele",
      email: "sara.desk@fitsphere.et",
      passwordHash,
      phone: "+251 91 330 4455",
      role: "receptionist",
      specialty: "Front Desk & Member Onboarding",
      shift: "Morning (06:00 AM – 02:00 PM)",
      isActive: true,
    },
    { upsert: true, new: true }
  );

  await User.findOneAndUpdate(
    { email: "admin@fitsphere.et" },
    {
      name: "Admin Manager",
      email: "admin@fitsphere.et",
      passwordHash,
      phone: "+251 91 000 1111",
      role: "admin",
      isActive: true,
    },
    { upsert: true, new: true }
  );

  const thirtyDaysLater = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  await User.findOneAndUpdate(
    { email: "member@fitsphere.et" },
    {
      name: "Yordanos M.",
      email: "member@fitsphere.et",
      passwordHash,
      phone: "+251 91 555 6677",
      role: "member",
      memberCode: "M-101",
      planId: plans["Pro Athlete"]._id,
      subscriptionStatus: "active",
      subscriptionEndDate: thirtyDaysLater,
      isActive: true,
    },
    { upsert: true, new: true }
  );

  // 3. Initial Classes
  const initialClasses = [
    {
      title: "Strength & Iron",
      trainerId: selam._id,
      scheduleText: "Tue / Thu • 05:30 PM",
      room: "Free-Weights Zone",
      capacity: 16,
      isActive: true,
    },
    {
      title: "Partner HIIT Burn",
      trainerId: dawit._id,
      scheduleText: "Mon / Wed / Fri • 07:00 AM",
      room: "Studio A",
      capacity: 16,
      isActive: true,
    },
  ];

  for (const cls of initialClasses) {
    await GymClass.findOneAndUpdate(
      { title: cls.title },
      cls,
      { upsert: true, new: true }
    );
  }

  console.log("Seed completed successfully.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});