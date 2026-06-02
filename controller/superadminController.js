const User = require("../models/userModels");
const Createjob = require("../models/createjobModel");


const getRecruiters = async (req, res) => {
  try {
    const recruiters = await User.find({
      role: "recruiter",
    });

    const data = await Promise.all(
      recruiters.map(async (recruiter) => {

        
        const jobsCount = await Createjob.countDocuments({
          user: recruiter._id,
        });

       
        const firstJob = await Createjob.findOne({
          user: recruiter._id,
        });

        return {
          _id: recruiter._id,
          company: firstJob?.company || "No Company",
          recruiter: recruiter.name,
          email: recruiter.email,
          jobs: jobsCount,
          status: recruiter.status || "Pending",
        };
      })
    );

    res.status(200).json(data);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};


const approveRecruiter = async (req, res) => {
  try {

    await User.findByIdAndUpdate(
      req.params.id,
      {
        status: "Approved",
      },
      { new: true }
    );

    res.status(200).json({
      message: "Recruiter Approved Successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const rejectRecruiter = async (req, res) => {
  try {

    await User.findByIdAndUpdate(
      req.params.id,
      {
        status: "Rejected",
      },
      { new: true }
    );

    res.status(200).json({
      message: "Recruiter Rejected Successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteRecruiter = async (req, res) => {
  try {

    await User.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message: "Recruiter Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getRecruiters,
  approveRecruiter,
  rejectRecruiter,
  deleteRecruiter,
};