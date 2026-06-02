
const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");


const upload = require("../middleware/upload");

const {
  postApplyjob,
  getAllApplications,
  getfullApplications,
  getRecruiterApplicants,
  updateApplicationStatus
} = require("../controller/applyjobController");

router.post("/",protect, upload.single("resume"), postApplyjob);

router.get("/",protect, getAllApplications);


router.get("/all", protect, getfullApplications);

router.get("/recruiter-applicants", protect, getRecruiterApplicants);


router.put("/status/:id",protect,updateApplicationStatus);

module.exports = router;