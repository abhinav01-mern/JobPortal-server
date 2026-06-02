const express = require("express");
const { register, login, home } = require("../controller/authController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/home", protect, home);

module.exports = router;