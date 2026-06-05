import express from "express";
import {showProfile, ShowupdateProfile, updateProfile} from "../controllers/Profile.js"; 
const router = express.Router();

router.get("/profile/:id",showProfile)
router.get("/updateProfile/:id",ShowupdateProfile);
router.post("/updateuser/:id",updateProfile);
export default router;