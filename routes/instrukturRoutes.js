const express = require("express");
const verifyToken = require("../middlewares/verifyToken");
const hanyaRole = require("../middlewares/hanyaRole");
const controller = require("../controllers/instrukturController");

const router = express.Router();
router.get("/", controller.getAllInstruktur);
router.get("/:id", controller.getInstrukturById);
router.post("/", verifyToken, hanyaRole("admin"), controller.createInstruktur);
router.put("/:id", verifyToken, hanyaRole("admin"), controller.updateInstruktur);
router.delete("/:id", verifyToken, hanyaRole("admin"), controller.deleteInstruktur);

module.exports = router;
