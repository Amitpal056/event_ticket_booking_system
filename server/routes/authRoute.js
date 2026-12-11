const  express = require("express");
const { userSignup } = require("../controller/authController");

const router = express.Router();

// user registration
router.post("/register",userSignup);

module.exports = router;