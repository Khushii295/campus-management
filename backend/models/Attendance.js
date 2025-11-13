import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    percentage: { type: Number, required: true }, // 0..100
    month: { type: String, required: true } // e.g., "2025-11"
  },
  { timestamps: true }
);

export default mongoose.model("Attendance", attendanceSchema);
