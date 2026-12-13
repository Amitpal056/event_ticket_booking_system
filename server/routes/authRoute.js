// Defines account registration, sign-in, session lookup, and sign-out routes.
const  express = require("express");
const { userSignup, userSignin, userAuth, userLogout } = require("../controller/authController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

// Registration and sign-in create the cookie-backed session.
router.post("/register",userSignup);
router.post("/login",userSignin);
router.get("/me",authMiddleware,userAuth);
router.get("/logout",userLogout)

module.exports = router;
