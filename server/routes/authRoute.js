const  express = require("express");
const { userSignup, userSignin } = require("../controller/authController");

const router = express.Router();

// user registration
router.post("/register",userSignup);
router.post("/login",userSignin);

module.exports = router;