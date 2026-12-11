const userModel = require("../models/user");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");

//controller for user login
const userSignin =async (req,res) => {
    try{
        const user = await userModel.findOne({email : req.body.email});
        if(!user){
            res.status(401).json({
                success : false,
                message : "Invalid username or password"
            })
        }

    }catch(error){

    }
}

// controller for user signup ---

 const userSignup = async (req,res) => {
    try{
        const userExist = await userModel.findOne({email : req.body.email});
        if(userExist){
            return res.status(409).json({
                success : false,
                message : "User is already registered with this email"
            })
        }
        const pass = req.body.password;
        //password hashing for security purpose
        const hashedPass = await bcrypt.hash(pass,10);

        //saving user in database---
        const user = await userModel.create({
            name : req.body.fullname,
            email : req.body.email.trim().toLowerCase(),
            password : hashedPass
        })

        //after successfully user saved 
        if(user){
            //generate token
            const token = generateToken(user._id,user.role);
            //setting cookies 
            if(token){
                res.cookie("token",token,{
                    httpOnly : true,
                    secure : process.env.ENVIRONMENT !== "development",
                    sameSite : "lax",
                    maxAge : 24*60*60*1000
                }
                )
            }
            
            return res.status(201).json({
                success : true,
                message : "User registration successfull",
                user : user
            })

        }
        return res.status()
    }catch(error){

    }
}

module.exports = {userSignup};