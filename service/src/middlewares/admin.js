export const adminMiddleware = (req, res, next) => {
  const { user } = req.session;

  if (!user) {
    return res.status(401).json({ message: "unauthorized" });
  }

  if (user.role !== "ADMIN") {
    return res.status(403).json({ message: "forbidden" });
  }

  next();
};
