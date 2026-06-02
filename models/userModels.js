const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{type:String, required: true},
    email: { type:String},
    password: { type:String},
    role: {type: String, enum: ["candidate", "recruiter","admin"],default: "candidate",},

     status: {type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending",},
    

})

module.exports = mongoose.model("User", userSchema); 




