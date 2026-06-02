const express = require("express");
const { postCreatejob, getCreatejob, updateJob }  = require("../controller/createjobController");
const protect = require("../middleware/authMiddleware");
const Job = require("../models/createjobModel");

const router = express.Router();


router.post("/",protect ,postCreatejob, updateJob)

router.get("/",getCreatejob)

router.put("/:id", protect, updateJob);



router.get("/:id", async (req, res) => {

  try {

    const singleJob = await Job.findById(req.params.id);

    if (!singleJob) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.json(singleJob);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});



router.delete("/:id", protect, async (req, res) => {
  try {
    console.log("DELETE HIT");
    console.log("PARAM ID:", req.params.id);

    const job = await Job.findById(req.params.id);

    console.log("JOB:", job);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    await Job.findByIdAndDelete(req.params.id);

    res.json({
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
});







module.exports = router;