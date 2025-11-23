import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Attendance from "../models/Attendance.js";

const months = ["2025-06", "2025-07", "2025-08", "2025-09", "2025-10", "2025-11"];

function generateRandomAttendance() {
  const r = Math.random();
  if (r < 0.15) return Math.floor(Math.random() * 15) + 60;
  if (r < 0.75) return Math.floor(Math.random() * 16) + 75;
  return Math.floor(Math.random() * 6) + 90;
}

const router = express.Router();

// ✅ REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role)
      return res.status(400).json({ message: "All fields are required" });

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    // Create user
    const user = new User({ name, email, password, role });
    await user.save();
       console.log("DEBUG: Register route hit");
       console.log("Body role:", role);
       console.log("User role after save:", user.role);
       console.log("Role check:", user.role === "student");


    // ✅ AUTO-GENERATE ATTENDANCE FOR STUDENTS
    if (user.role === "student") {
      const attendanceDocs = months.map((m) => ({
        student: user._id,
        percentage: generateRandomAttendance(),
        month: m,
      }));

      await Attendance.insertMany(attendanceDocs);
      console.log(`📌 Attendance created for new student: ${user.name}`);
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ message: "Server error during registration" });
  }
});



// ✅ LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    // 🔹 Explicitly include password since select:false
    const user = await User.findOne({ email }).select("+password");
    if (!user)
      return res.status(404).json({ message: "User not found" });

    const isMatch = await user.matchPassword(password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error during login" });
  }
});

export default router;


