import {Router} from "express";
import { registerUser } from "../controllers/auth.controller.js";
import {body,validationResult} from "express-validator";
import { registerUserValidator } from "../validation/auth.validator.js";

const authRouter = Router();


authRouter.post("/register", registerUserValidator, registerUser)

export default authRouter; 