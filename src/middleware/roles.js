module.exports = (allowed) => (req, res, next) => {
    if (!allowed || allowed.length === 0) return next();
    if (allowed.includes(req.user.role)) return next();
    return res.status(403).json({ message: 'Forbidden' });
  };
  