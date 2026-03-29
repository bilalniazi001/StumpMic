const adminMiddleware = (roles = ['Admin']) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Forbidden: You do not have permission to perform this action'
      });
    }
    next();
  };
};

module.exports = adminMiddleware;
