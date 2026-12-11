const userModel = require("../models/User");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");

//controller for user login

const userSignin = async (req, res) => {
  try {
    const user = await userModel.findOne({ email: req.body.email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password",
      });
    }

    const result = await bcrypt.compare(req.body.password, user.password);
    if (result) {
      const userData = await user.toObject();
      delete userData.password;
      //generate token and set to client --
      const token = generateToken(user._id, user.role);
        res.cookie("token", token, {
          httpOnly: true,
          secure: process.env.ENVIRONMENT !== "development",
          sameSite: "lax",
          maxAge: 24 * 60 * 60 * 1000,
        });
      return res.status(200).json({
        success: true,
        message: "User logged in",
        user: userData,
      });
    }
    return res.status(401).json({
      success: false,
      message: "Invalid username or password",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error! Please try again",
    });
  }
};

// controller for user signup ---

const userSignup = async (req, res) => {
  try {
    const userExist = await userModel.findOne({ email: req.body.email });
    if (userExist) {
      return res.status(409).json({
        success: false,
        message: "User is already registered with this email",
      });
    }
    const pass = req.body.password;
    //password hashing for security purpose
    const hashedPass = await bcrypt.hash(pass, 10);

    //saving user in database---
    const newUser = await userModel.create({
      name: req.body.fullname,
      email: req.body.email.trim().toLowerCase(),
      password: hashedPass,
    });
    //after successfully user saved
    if (newUser) {
      //generate token
      const token = generateToken(newUser._id, newUser.role);
      //setting cookies
      if (token) {
        res.cookie("token", token, {
          httpOnly: true,
          secure: process.env.ENVIRONMENT !== "development",
          sameSite: "lax",
          maxAge: 24 * 60 * 60 * 1000,
        });
      }
      const user = { name: req.body.fullname, email: req.body.email };
      return res.status(201).json({
        success: true,
        message: "User registration successfull",
        user: user,
      });
    }
    return res.status();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again",
    });
  }
};

// controller for user authentication for procted routes
const userAuth = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.userId).select('-password');
    if(!user){
        return res.json(401).json({
            success : false,
            message : "Unauthorized user"
        })
    }

    return res.status(200).json({
        success : true,
        message : "Valid user",
        user : user
    })
  } catch (error) {
    return res.status(500).json({
        success : false,
        message : "Internal server error"
    })
  }
};
module.exports = { userSignup, userSignin, userAuth };
