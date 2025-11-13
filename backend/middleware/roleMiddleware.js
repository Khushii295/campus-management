// middleware to allow only certain roles
export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    const userRole = req.user.role; // role comes from JWT token (set in verifyToken middleware)

    if (!allowedRoles.includes(userRole)) {
      // if user role is not allowed
      return res.status(403).json({ message: "Access denied: insufficient role" });
    }
    next(); // user role is allowed, continue
  };
};
