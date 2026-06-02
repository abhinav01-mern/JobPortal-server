const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModels"); 

// REGISTER
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    console.log(req.body,"body");


    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10); 

    await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    res.status(201).json({ message: "Registered Successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid Email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Password" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token,user: {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  }, });
  
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// HOME (Protected)
const home = async (req, res) => {
  const user = await User.findById(req.id).select("-password");

  res.json({
    message: "Welcome to Home Page 🔥",
    user,
  });
};

module.exports = { register, login, home };