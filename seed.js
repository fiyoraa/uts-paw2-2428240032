require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const Kursus = require("./models/kursus");
const Instruktur = require("./models/instruktur");
const User = require("./models/user");

async function seed() {
  await connectDB();
  await Kursus.deleteMany({});
  await Instruktur.deleteMany({});
  await User.deleteMany({});

  const instruktur = await Instruktur.insertMany([
    { kode: "INS01", nama: "Budi Santoso" },
    { kode: "INS02", nama: "Sari Wijaya" },
    { kode: "INS03", nama: "Dimas Pratama" },
  ]);

  await Kursus.insertMany([
    {
      kodeKursus: "KRS001",
      judul: "Bahasa Inggris Dasar",
      biaya: 750000,
      level: "dasar",
      jadwal: { hari: "Senin", jam: "16:00" },
      instrukturId: instruktur[0]._id,
    },
    {
      kodeKursus: "KRS002",
      judul: "Microsoft Office",
      biaya: 650000,
      level: "menengah",
      jadwal: { hari: "Rabu", jam: "16:00" },
      instrukturId: instruktur[1]._id,
    },
    {
      kodeKursus: "KRS003",
      judul: "Desain Grafis Dasar",
      biaya: 900000,
      level: "dasar",
      jadwal: { hari: "Selasa", jam: "14:00" },
      instrukturId: instruktur[2]._id,
    },
    {
      kodeKursus: "KRS004",
      judul: "Pemrograman Web Frontend",
      biaya: 1200000,
      level: "menengah",
      jadwal: { hari: "Kamis", jam: "19:00" },
      instrukturId: instruktur[2]._id,
    },
    {
      kodeKursus: "KRS005",
      judul: "Analisis Data Excel",
      biaya: 850000,
      level: "menengah",
      jadwal: { hari: "Jumat", jam: "16:00" },
      instrukturId: instruktur[1]._id,
    },
    {
      kodeKursus: "KRS006",
      judul: "IELTS Preparation Intensif",
      biaya: 1500000,
      level: "lanjutan",
      jadwal: { hari: "Sabtu", jam: "09:00" },
      instrukturId: instruktur[0]._id,
    },
  ]);

  const hashedPassword = await bcrypt.hash("2428240032", 10);
  await User.insertMany([
    { username: "2428240032", password: hashedPassword, role: "admin" },
    { username: "user2428240032", password: hashedPassword, role: "user" },
  ]);

  console.log("Seeding selesai: 3 instruktur, 6 kursus, dan 2 akun pengguna");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
