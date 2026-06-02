const mongoose = require("mongoose");

const createjobSchema = new mongoose.Schema({
    user:{type: mongoose.Schema.Types.ObjectId, ref: "User"},
    title:{type:String, required: true},
    company: { type:String} ,
    location: { type:String} ,
    salary: { type:String} ,
    type: { type:String} ,
    experience: { type:String} ,
    skills: { type:String} ,
    description: { type:String}
    



})

module.exports = mongoose.model("Createjob", createjobSchema); 