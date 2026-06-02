const User = require("../models/userModels");

const getProfile = async (req, res) => {
  try {
    console.log("User ID:", req.userId);

    const user = await User.findById(req.userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(user);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { getProfile };