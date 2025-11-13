import express from "express";
import User from "../models/User.js";
import Attendance from "../models/Attendance.js";
import { verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/overview", verifyAdmin, async (req, res) => {
  try {
    // Counts
    const [totalStudents, totalTeachers, totalAdmins] = await Promise.all([
      User.countDocuments({ role: "student" }),
      User.countDocuments({ role: "teacher" }),
      User.countDocuments({ role: "admin" }),
    ]);

    const ratio =
      totalTeachers > 0
        ? Number((totalStudents / totalTeachers).toFixed(2))
        : 0;

    // Department distribution
    const departmentData = await User.aggregate([
      { $match: { role: "student" } },
      { $group: { _id: "$department", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // Daily registrations (30 days)
    const since = new Date();
    since.setDate(since.getDate() - 30);

    const dailyRegistrations = await User.aggregate([
      { $match: { createdAt: { $gte: since } } },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Weekly growth
    const now = new Date();
    const startOfThisWeek = new Date(now);
    startOfThisWeek.setDate(now.getDate() - now.getDay());
    const startOfLastWeek = new Date(startOfThisWeek);
    startOfLastWeek.setDate(startOfThisWeek.getDate() - 7);

    const [thisWeekRegs, lastWeekRegs] = await Promise.all([
      User.countDocuments({
        createdAt: { $gte: startOfThisWeek, $lte: now },
      }),
      User.countDocuments({
        createdAt: { $gte: startOfLastWeek, $lt: startOfThisWeek },
      }),
    ]);

    const growthRate =
      lastWeekRegs > 0
        ? Number(
            (((thisWeekRegs - lastWeekRegs) / lastWeekRegs) * 100).toFixed(2)
          )
        : thisWeekRegs > 0
        ? 100
        : 0;

    // -------------------------
    // FIXED AT-RISK STUDENT LOGIC
    // -------------------------
    const atRisk = await Attendance.aggregate([
      {
        $group: {
          _id: "$student",
          avgAttendance: { $avg: "$percentage" },
        },
      },
      { $match: { avgAttendance: { $lt: 75 } } },
      { $sort: { avgAttendance: 1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "studentData",
        },
      },
      { $unwind: "$studentData" },
      {
        $project: {
          _id: 0,
          studentId: "$studentData._id",
          name: "$studentData.fullName",
          email: "$studentData.email",
          department: "$studentData.department",
          avgAttendance: 1,
        },
      },
    ]);

    // -------------------------
    // Final Response
    // -------------------------
    res.json({
      totals: { totalStudents, totalTeachers, totalAdmins },
      ratio,
      departmentData,
      dailyRegistrations,
      growthRate,
      atRisk,
    });
  } catch (err) {
    console.error("Analytics error:", err);
    res.status(500).json({ message: "Error fetching analytics" });
  }
});

export default router;

