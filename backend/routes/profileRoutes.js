import express from "express";
import User from "../models/User.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// ⭐ Update profile fields
router.put("/update", verifyToken, async (req, res) => {
  try {
    const { name, phone, skills, resumeLink } = req.body;
    const userId = req.user.id;

    const updateFields = {};

    if (name) updateFields.name = name;
    if (phone) updateFields.phone = phone;

    if (skills) {
      updateFields.skills = Array.isArray(skills)
        ? skills.map(s => s.trim()).filter(Boolean)
        : skills.split(",").map(s => s.trim()).filter(Boolean);
    }

    if (resumeLink) updateFields.resumeLink = resumeLink;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateFields },
      { new: true }
    ).select("-password");

    res.json({ message: "Profile updated successfully", user: updatedUser });

  } catch (err) {
    console.error("Profile update error:", err);
    res.status(500).json({ message: "Server error updating profile" });
  }
});

// ⭐ Upload profile image
router.post("/upload-image", verifyToken, upload.single("profileImage"), async (req, res) => {
  try {
    if (!req.file || !req.file.path) {
      return res.status(400).json({ message: "No image uploaded" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { profileImage: req.file.path },
      { new: true }
    ).select("-password");

    res.json({
      message: "Profile image uploaded",
      user: updatedUser
    });

  } catch (err) {
    console.error("Image upload error:", err);
    res.status(500).json({ message: "Server error uploading image" });
  }
});

export default router;
