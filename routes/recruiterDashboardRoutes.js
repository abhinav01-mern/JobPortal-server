
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {getRecruiterDashboard,} = require("../controller/recruiterDashboardController");

router.get("/", protect, getRecruiterDashboard);

module.exports = router;