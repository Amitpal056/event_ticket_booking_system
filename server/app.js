require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const userModel = require("./models/User")

const app = express();

// setting and getting cookies ----
app.use(cookieParser());

// make the data in readable form that comes from frontend
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


//routes 

app.get("/",async (req,res) => {
  const user = await userModel.create({
    name : "amit pal",
    email : "pal319565@gmail.com",
    password : "test@1234"
  })
  
  
  res.json({user : user});
})

//cors for accessing the backend to frontend
app.use(
  cors({
    origin: process.env.ORIGIN,
    credentials: true,
  }),
);

module.exports = app;
