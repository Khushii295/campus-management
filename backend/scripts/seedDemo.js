import "dotenv/config.js";
import mongoose from "mongoose";
import User from "../models/User.js";
import Attendance from "../models/Attendance.js";

const MONGO_URI = process.env.MONGO_URI;

async function run() {
  await mongoose.connect(MONGO_URI);

  // create admin if missing
  const adminEmail = "admin@campus.com";
  const admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    await new User({
      name: "Admin One",
      email: adminEmail,
      password: "Admin@123", // will be hashed by pre-save
      role: "admin",
      department: "Management"
    }).save();
  }

  // create students
  const depts = ["CSE", "ECE", "ME", "EEE", "Civil"];
  for (let i = 0; i < 25; i++) {
    const email = `stud${i}@campus.com`;
    const exists = await User.findOne({ email });
    if (!exists) {
      const u = await new User({
        name: `Student ${i}`,
        email,
        password: "Stud@123",
        role: "student",
        department: depts[i % depts.length],
        createdAt: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 20) // spread over last ~20 days
      }).save();

      // attendance snapshots for last 2 months
      await Attendance.create([
        { student: u._id, percentage: Math.floor(50 + Math.random() * 50), month: "2025-10" },
        { student: u._id, percentage: Math.floor(50 + Math.random() * 50), month: "2025-11" },
      ]);
    }
  }

  // create teachers
  for (let i = 0; i < 5; i++) {
    const email = `teacher${i}@campus.com`;
    const exists = await User.findOne({ email });
    if (!exists) {
      await new User({
        name: `Teacher ${i}`,
        email,
        password: "Teach@123",
        role: "teacher",
        department: depts[i % depts.length]
      }).save();
    }
  }

  console.log("Seed done.");
  await mongoose.disconnect();
  process.exit(0);
}

run().catch(e => { console.error(e); process.exit(1); });
