const isAdmin = (req, res, next) => {
  if (req.user?.isAdmin) {
    return next();
  }
  res.status(403).json({ message: "Admin Only!!!" });
};

module.exports = isAdmin;