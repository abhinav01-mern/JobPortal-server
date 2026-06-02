const CandidateDashboard = require("../models/candidateDashboardModel");

const getApplications = async (req, res) => {
  try {
    const applications =
      await CandidateDashboard.find().sort({
        createdAt: -1,
      });

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



module.exports = {
  getApplications,
};