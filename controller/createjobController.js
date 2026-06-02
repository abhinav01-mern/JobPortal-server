
const Createjob = require("../models/createjobModel");

const postCreatejob = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);

    const {

      title,
      company,
      location,
      salary,
      type,
      experience,
      skills,
      description,
    } = req.body;

    const createjob = await Createjob.create({
      user: req.userId,
      title,
      company,
      location,
      salary,
      type,
      experience,
      skills,
      description,

    });

    res.status(201).json({
      message: "Added successfully",
      createjob,
    });
  } catch (error) {
    console.error("CREATE JOB ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getCreatejob = async (req, res) => {
  try {
    const createjob = await Createjob.find();
    res.json(createjob);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateJob = async (req, res) => {
  try {
    const updatedJob = await Createjob.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedJob);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { postCreatejob, getCreatejob, updateJob };