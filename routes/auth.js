import express from "express";
import {signup,login,deletedb, showUserpage} from "../controllers/auth.js";
import {isSigned} from "../middlewares/session.js"
import multer from "multer";
import path from "path";
const router=express.Router();
let storage;
try{
storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,"public/uploads/");
    },
    filename:function(req,file,cb){
        cb(null,`${Date.now()}${path.extname(file.originalname)}`);
    }
}
)
}
catch(err){
     router.post("/createuser",signup);
}
const upload=multer({storage:storage});

router.post("/createuser",upload.single("profilepic"),signup);
router.get("/user",isSigned,showUserpage)
router.get("/deletedb",deletedb)
router.post("/loginuser",login);

export default router;