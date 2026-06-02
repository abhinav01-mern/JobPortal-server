const getAllApplications = async (req, res) => {
  try {
    const data = await Applyjob.find()
      .sort({ createdAt: -1 });

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};