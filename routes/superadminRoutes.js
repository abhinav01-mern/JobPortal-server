const express = require("express");
const router = express.Router();

const {
  getRecruiters,
  approveRecruiter,
  rejectRecruiter,
  deleteRecruiter,} = require("../controller/superadminController");

router.get("/recruiters", getRecruiters);

router.put("/approve/:id", approveRecruiter);

router.put("/reject/:id", rejectRecruiter);

router.delete("/delete/:id", deleteRecruiter);

module.exports = router;