const  express = require("express");
const { userSignup, userSignin, userAuth, userLogout } = require("../controller/authController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

// user registration
router.post("/register",userSignup);
router.post("/login",userSignin);
router.get("/me",authMiddleware,userAuth);
router.get("/logout",userLogout)

module.exports = router;