const express = require("express");
const verifyToken = require("../middlewares/verifyToken");
const hanyaRole = require("../middlewares/hanyaRole");
const controller = require("../controllers/kursusController");

const router = express.Router();
router.get("/", controller.getAllKursus);
router.get("/:id", controller.getKursusById);
router.post("/", verifyToken, hanyaRole("user", "admin"), controller.createKursus);
router.put("/:id", verifyToken, hanyaRole("user", "admin"), controller.updateKursus);
router.delete("/:id", verifyToken, hanyaRole("admin"), controller.deleteKursus);

module.exports = router;
