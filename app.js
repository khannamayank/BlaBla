import express from "express";
import connectDB from "./config/db.js"
import path from "path";
import welcomeroutes from "./routes/welcomeroute.js";
import authroutes from "./routes/auth.js";
import profileRoute from "./routes/profile.js";
import rides from "./routes/rides.js"
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
dotenv.config();

const app=express();
const port=process.env.PORT||3000;
await connectDB();
app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"))
app.use(cookieParser())

app.use(welcomeroutes);
app.use(authroutes);
app.use(profileRoute);
app.use(rides);

app.listen(port,()=>{
    console.log("server is running...");
})