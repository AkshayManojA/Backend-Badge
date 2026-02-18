const express = require("express")
const router = express.Router();

const {signup,login} = require("../controllers/authController")
const validateSignup = require("../middileware/validateMiddleware")
const checkLoggedIn = require("../middileware/checkLoggedIn")



router.post("/signup",checkLoggedIn,validateSignup,signup)
router.post("/login",checkLoggedIn,login)


module.exports = router