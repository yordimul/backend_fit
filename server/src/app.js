import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());

app.use('/api/auth', authRoutes);

// Route modules will be mounted here step-by-step:
// app.use("/api/auth", authRoutes);
// app.use("/api/staff", staffRoutes);
// app.use("/api/plans", plansRoutes);
// app.use("/api/classes", classesRoutes);
// app.use("/api/bookings", bookingsRoutes);
// app.use("/api/members", membersRoutes);
// app.use("/api/trainer", trainerRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
});

export default app;