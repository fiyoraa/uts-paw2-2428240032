require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const kursusRoutes = require("./routes/kursusRoutes");
const instrukturRoutes = require("./routes/instrukturRoutes");
const logger = require("./middlewares/logger");
const { notFound, errorHandler } = require("./middlewares/errorHandler");

const app = express();
const port = process.env.PORT || 3000;

const ensureDB = async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
};

app.use(cors());
app.use(logger);
app.use(express.json());
app.get("/", (req, res) => {
  res.status(200).json({ status: "success", message: "API Lembaga Kursus aktif" });
});
app.use("/auth", ensureDB, authRoutes);
app.use("/kursus", ensureDB, kursusRoutes);
app.use("/instruktur", ensureDB, instrukturRoutes);
app.use(notFound);
app.use(errorHandler);

if (process.env.NODE_ENV !== "test" && !process.env.VERCEL) {
  connectDB()
    .then(() => app.listen(port, () => console.log(`Server berjalan di http://localhost:${port}`)))
    .catch((err) => {
      console.error("Gagal memulai server:", err.message);
      process.exit(1);
    });
}

module.exports = app;
