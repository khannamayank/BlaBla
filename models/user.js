import mongoose from "mongoose";
import rides from "./rides.js";

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    phone:String,
    age:Number,
    password:String,
    profilepic:{
        type:String,
        default:"defaultprofile"
    },
    role:{
        type:String,
        enum:["passenger","driver"],
        default:"passenger"
    },
    ridespublish:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"ride"
    }],
    ridesbook:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"ride"
        }
    ]
},{timestamps:true});

export default mongoose.model("user",userSchema);