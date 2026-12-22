const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({
      status: "error",
      message: "Token tidak ditemukan",
      data: null,
    });
  }

  const token = header.slice(7).trim();
  if (!token) {
    return res.status(401).json({
      status: "error",
      message: "Token tidak ditemukan",
      data: null,
    });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    const message = err.name === "TokenExpiredError" ? "Token kedaluwarsa" : "Token tidak valid";
    return res.status(401).json({
      status: "error",
      message,
      data: null,
    });
  }
}

module.exports = verifyToken;
