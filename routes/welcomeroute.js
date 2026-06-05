import express from "express";
import userDb from "../models/user.js"
import {loginpage, signuppage, welcome} from "../controllers/welcome.js";
import { isSigned } from "../middlewares/session.js";
const router=express.Router();

router.get("/",welcome);
router.get("/login",loginpage);
router.get("/signup",signuppage);
export default router;