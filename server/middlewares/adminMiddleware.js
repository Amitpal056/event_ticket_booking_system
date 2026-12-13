// Restricts protected event-management actions to admin session claims.
const adminMiddleware = (req, res, next) => {
  if (req.user?.userRole !== "admin") {
    return res.status(403).json({ success: false, message: "Admin access required" });
  }
  return next();
};

module.exports = adminMiddleware;
