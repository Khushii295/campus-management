import mongoose from "mongoose";
import User from "./models/User.js";
import Attendance from "./models/Attendance.js";

const MONGO_URI = "mongodb+srv://khushi:Khushi295@cluster0.rgbftd0.mongodb.net/campusDB";

mongoose.set("strictQuery", false);

const connect = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✔ Connected to Atlas");
  } catch (err) {
    console.error("❌ Connection Error:", err);
    process.exit(1);
  }
};

const months = ["2025-06", "2025-07", "2025-08", "2025-09", "2025-10", "2025-11"];

function randomAttendance() {
  const r = Math.random();
  if (r < 0.15) return Math.floor(Math.random() * 15) + 60;
  if (r < 0.75) return Math.floor(Math.random() * 16) + 75;
  return Math.floor(Math.random() * 6) + 90;
}

async function generateAttendance() {
  await connect();

  const students = await User.find({ role: "student" }, { _id: 1 });

  if (!students || students.length === 0) {
    console.log("❌ No students found in Atlas.");
    process.exit(0);
  }

  console.log(`✔ Found ${students.length} students.`);

  const data = [];

  for (const s of students) {
    for (const m of months) {
      data.push({
        student: s._id,
        percentage: randomAttendance(),
        month: m,
      });
    }
  }

  await Attendance.insertMany(data);
  console.log(`🎉 Inserted ${data.length} attendance records.`);
  process.exit(0);
}

generateAttendance();
