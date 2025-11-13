import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Only admins can access this route
router.get("/admin-dashboard", verifyToken, authorizeRoles("admin"), (req, res) => {
  res.json({
    message: `Welcome Admin! Your user ID is ${req.user.id}`,
  });
});

// Example: admin or faculty can access this route
router.get("/faculty-section", verifyToken, authorizeRoles("admin", "faculty"), (req, res) => {
  res.json({
    message: `Welcome ${req.user.role}! You have access to faculty section.`,
  });
});

export default router;
