import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import LeaveRequest from "../models/LeaveRequest.js";

const router = express.Router();

// 📌 Student: Submit leave request
router.post("/apply", verifyToken, async (req, res) => {
  try {
    const { reason, startDate, endDate } = req.body;

    if (!reason || !startDate || !endDate) {
      return res.status(400).json({ message: "All fields required" });
    }

    const leave = await LeaveRequest.create({
      student: req.user._id,
      reason,
      startDate,
      endDate
    });

    res.json({ message: "Leave request submitted", leave });
  } catch (err) {
    res.status(500).json({ message: "Error submitting leave request" });
  }
});

// 📌 Student: View leave history
router.get("/my", verifyToken, async (req, res) => {
  try {
    const leaveHistory = await LeaveRequest.find({ student: req.user._id })
      .sort({ createdAt: -1 });

    res.json({ history: leaveHistory });
  } catch (err) {
    res.status(500).json({ message: "Error fetching leave history" });
  }
});

export default router;
