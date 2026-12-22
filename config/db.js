const mongoose = require("mongoose");

let cachedPromise = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const uri = process.env.DB_URI;
  if (!uri) {
    throw new Error("DB_URI belum diatur pada file .env");
  }

  if (!cachedPromise) {
    cachedPromise = mongoose.connect(uri).catch((err) => {
      cachedPromise = null;
      throw err;
    });
  }

  await cachedPromise;
  console.log("MongoDB terhubung");
  return mongoose.connection;
}

module.exports = connectDB;
