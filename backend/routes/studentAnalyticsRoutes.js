import express from "express";
import Attendance from "../models/Attendance.js";
import User from "../models/User.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import mongoose from "mongoose";

const router = express.Router();

router.get("/attendance", verifyToken, async (req, res) => {
  try {
    const studentId = new mongoose.Types.ObjectId(req.user._id || req.user.id);

    const data = await Attendance.aggregate([
      { $match: { student: studentId } },
      { $sort: { month: 1 } },
      { $project: { month: 1, percentage: 1 } }
    ]);

    const student = await User.findById(studentId);

    const classAvg = await Attendance.aggregate([
      {
        $lookup: {
          from: "users",
          localField: "student",
          foreignField: "_id",
          as: "studentData"
        }
      },
      { $unwind: "$studentData" },
      { $match: { "studentData.department": student.department } },
      {
        $group: {
          _id: "$month",
          month: { $first: "$month" },
          avgPercentage: { $avg: "$percentage" }
        }
      },
      { $sort: { month: 1 } },
      { $project: { _id: 0, month: 1, avgPercentage: 1 } }
    ]);

    res.json({ trend: data, classAverage: classAvg });

  } catch (err) {
    console.error("Attendance analytics error:", err);
    res.status(500).json({ message: "Error fetching attendance analytics" });
  }
});

export default router;

