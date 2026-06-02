const mongoose = require("mongoose");

const candidateDashboardSchema = new mongoose.Schema(
  {
    company: String,
    role: String,
    location: String,

    name: String,
    email: String,

    status: {type: String, default: "Applied",},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "CandidateDashboard",
  candidateDashboardSchema
);