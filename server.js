const express = require("express");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const createRoutes = require("./routes/createjobRoutes");
const applyjobRoutes = require("./routes/applyJobRoutes");
// const candidateDashboardRoutes =require("./routes/candidateDashboardRoutes");
const profileRoute = require("./routes/profileRoutes");
const superadminRoutes = require("./routes/superadminRoutes");

const recruiterDashboardRoutes = require(
  "./routes/recruiterDashboardRoutes"
);








require('dotenv').config()

const connectDb = require("./config/db") 



connectDb()

const cors = require("cors");

const app= express() 
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());

app.use("/uploads",express.static("uploads"));
app.use("/api/user",userRoutes)
app.use("/api/auth",authRoutes)
app.use("/api/createjob",createRoutes)
app.use("/api/applyjob",applyjobRoutes)
// app.use("/api/candidateDashboard",candidateDashboardRoutes);
app.use("/api/user", profileRoute);
app.use("/api/admin", superadminRoutes);

app.use(
  "/api/recruiterdashboard",
  recruiterDashboardRoutes
);







console.log(process.env.MONGO_URL,"1");



app.listen(PORT,()=>{
    console.log(`server running at http://local:${PORT}`);
    
});