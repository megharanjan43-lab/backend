const express = require("express")
const authController = require("../controllers/auth.controller")
const { json } = require("stream/consumers")
const identifyUser = require("../middlewares/auth.middleware")


const authRouter = express.Router()


authRouter.post('/register',authController.registerController)

authRouter.post('/login',authController.loginContoller)


authRouter.get("/get-me",identifyUser,authController.getMeController)   
module.exports = authRouter