import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const mongo_uri=process.env.MONGO_URI;

export default async function connectDB(){mongoose.connect(mongo_uri).then(()=>{
    console.log("db connected")
}).catch((err)=>{
    console.log("error in connecting db",err)
})
}