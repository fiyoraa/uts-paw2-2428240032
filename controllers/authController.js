const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

exports.register = async (req, res, next) => {
  try {
    const rawUsername = String(req.body.username || "").trim();
    const password = String(req.body.password || "");

    if (rawUsername.length < 3) {
      return res.status(400).json({
        status: "error",
        message: "Username minimal 3 karakter",
        data: null,
      });
    }

    if (/\s/.test(rawUsername)) {
      return res.status(400).json({
        status: "error",
        message: "Username tidak boleh mengandung spasi",
        data: null,
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        status: "error",
        message: "Password minimal 8 karakter",
        data: null,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username: rawUsername.toLowerCase(),
      password: hashedPassword,
      role: "user",
    });

    res.status(201).json({
      id: user._id,
      username: user.username,
      role: user.role,
    });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const username = String(req.body.username || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (!username || !password) {
      return res.status(400).json({
        status: "error",
        message: "Username dan password wajib diisi",
        data: null,
      });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({
        status: "error",
        message: "Username atau password salah",
        data: null,
      });
    }

    const cocok = await bcrypt.compare(password, user.password);
    if (!cocok) {
      return res.status(401).json({
        status: "error",
        message: "Username atau password salah",
        data: null,
      });
    }

    const token = jwt.sign(
      { id: user._id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "2h" }
    );

    res.status(200).json({ token });
  } catch (err) {
    next(err);
  }
};

exports.me = (req, res) => {
  res.status(200).json({
    id: req.user.id,
    username: req.user.username,
    role: req.user.role,
    berlakuSampai: new Date(req.user.exp * 1000),
  });
};
