const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "username wajib diisi"],
      unique: true,
      trim: true,
      lowercase: true,
      minlength: [3, "username minimal 3 karakter"],
    },
    password: {
      type: String,
      required: [true, "password wajib diisi"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
