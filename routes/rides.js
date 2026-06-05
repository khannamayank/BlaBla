import express from "express";
import ride from "../models/rides.js"
import { bookride, deleteride,bookingride,publishride, showpublishridepage, showpublishrides, showrides, editride, updateride} from "../controllers/rides.js";
import { isavailable } from "../middlewares/rideavailable.js";
const router=express.Router();
router.get("/showpublishridepage/:id",showpublishridepage);
router.post("/publishride",publishride);
router.get("/showrides/:id",showrides);
router.get("/publishrides/:id",showpublishrides)
router.get("/deleteride/:id",deleteride)
router.get("/ride/bookride/:id",bookride)
router.get("/book",isavailable,bookingride)
router.get("/editride/:id",editride)
router.post("/updateride/:id",updateride)
export default router;