
const Applyjob = require("../models/applyjobModel");
const Createjob = require("../models/createjobModel");


const postApplyjob = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      experience,
      company,
      role,
      location,
      jobId,
    } = req.body;

    const applyjob = await Applyjob.create({
      userId: req.userId,
      jobId,
      company,
      role,
      location,
      name,
      email,
      phone,
      experience,
      status: "Applied",
      resume: req.file ? req.file.filename : "",
    });

    res.status(201).json({
      message: "Application Submitted Successfully",
      applyjob,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getAllApplications = async (req, res) => {
  try {
    const data = await Applyjob.find({
  userId: req.userId,
}).sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getfullApplications = async (req, res) => {
  try {
    const applications = await Applyjob.find()
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const getRecruiterApplicants = async (req, res) => {
  try {

   
    const jobs = await Createjob.find({
      user: req.userId,
    });

    const jobIds = jobs.map(job => job._id);

   
    const applications = await Applyjob.find({
      jobId: { $in: jobIds },
    }).sort({ createdAt: -1 });

    res.json(applications);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const application = await Applyjob.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(application);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  postApplyjob,
  getAllApplications,
  getfullApplications,
  getRecruiterApplicants, 
  updateApplicationStatus
};