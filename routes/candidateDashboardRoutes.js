const express = require("express");
const protect = require("../middleware/authMiddleware");


const {getApplications} = require("../controller/candidateDashboardController");

const router = express.Router();

router.get("/", getApplications);



module.exports = router;