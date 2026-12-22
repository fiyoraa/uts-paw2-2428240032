function hanyaRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        status: "error",
        message: "Akses ditolak: peran Anda tidak diizinkan",
        data: null,
      });
    }
    next();
  };
}

module.exports = hanyaRole;
