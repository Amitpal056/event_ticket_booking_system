const User = require("../models/User");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");

const userSignin = async (req, res) => {
  try {
    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = req.body.password;
    if (!email || typeof password !== "string") {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ success: false, message: "Invalid username or password" });
    }
    const userData = user.toObject();
    delete userData.password;
    userData.id = user._id.toString();
    res.cookie("token", generateToken(user._id, user.role), {
      httpOnly: true, secure: process.env.ENVIRONMENT === "production", sameSite: "lax", maxAge: 86400000,
    });
    return res.status(200).json({ success: true, message: "User logged in", user: userData });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error! Please try again" });
  }
};

const userSignup = async (req, res) => {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() :
      (typeof req.body.fullname === "string" ? req.body.fullname.trim() : "");
    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = req.body.password;
    if (!name || !email || typeof password !== "string") {
      return res.status(400).json({ success: false, message: "Name, email, and password are required" });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: "Please provide a valid email address" });
    }
    if (password.length < 8) {
      return res.status(400).json({ success: false, message: "Password must be at least 8 characters" });
    }
    if (await User.findOne({ email })) {
      return res.status(409).json({ success: false, message: "User is already registered with this email" });
    }
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    const userData = user.toObject();
    delete userData.password;
    userData.id = user._id.toString();
    res.cookie("token", generateToken(user._id, user.role), {
      httpOnly: true, secure: process.env.ENVIRONMENT === "production", sameSite: "lax", maxAge: 86400000,
    });
    return res.status(201).json({ success: true, message: "User registered successfully", user: userData });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "User is already registered with this email" });
    }
    return res.status(500).json({ success: false, message: "Internal server error. Please try again" });
  }
};

const userAuth = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");
    if (!user) return res.status(401).json({ success: false, message: "Unauthorized user" });
    return res.status(200).json({ success: true, message: "Valid user", user });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

const userLogout = (req,res) => {
  try{
    res.clearCookie('token',{
      httpOnly : true,
      secure : process.env.ENVIRONMENT !== "development",
      sameSite : "lax",
      path : '/'
    })

    return res.status(200).json({
      success : true,
      message : "User logged out"
    })
  }catch(error){
    return res.status(500).json({
      success : false,
      message : "Please try again"
    })
  }
}


module.exports = { userSignup, userSignin, userAuth, userLogout };
