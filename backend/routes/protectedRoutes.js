import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected route example
router.get("/dashboard", verifyToken, (req, res) => {
  res.json({
    message: `Welcome ${req.user.role}! Your user ID is ${req.user.id}`,
  });
});

export default router;
