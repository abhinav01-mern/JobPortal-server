
const mongoose = require("mongoose");

const applySchema = new mongoose.Schema(
  {
    userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true,
},
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: "CreateJob",},

    company: String,
    role: String,
    location: String,

    name: { type: String, required: true },
    email: String,
    phone: String,
    experience: String,

    resume: String,

    status: { type: String, default: "Applied",},
  },
  { timestamps: true }
);

module.exports = mongoose.model("Applyjob", applySchema);