
const Createjob = require("../models/createjobModel");

const getRecruiterDashboard = async (req, res) => {
  try {
    console.log("Recruiter ID:", req.userId);

    const jobs = await Createjob.find({
      user: req.userId,
    }).sort({ _id: -1 });

    res.status(200).json({
      totalJobs: jobs.length,
      jobs,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getRecruiterDashboard,
};