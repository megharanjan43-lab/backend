const express = require('express');
const UserController = require("../controllers/user.controller")
const identifyUser = require("../middlewares/auth.middleware")

const userRouter = express.Router();

/**
 * @route POST/api/Users/follow/:userid
 * @description Follow a user
 * @access Private
 */
userRouter.post("/follow/:username",identifyUser,UserController.followUserController)

userRouter.post('/unfollow/:username',identifyUser,UserController.unfollowUserController)





module.exports = userRouter;
