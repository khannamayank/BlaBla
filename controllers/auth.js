import userDb from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export async function signup(req,res){
    const {name,age,phone,email,password}=req.body;
    let profilepic;
    try{
    profilepic=req.file.filename;
    }
    catch(err){
        
    }
   const hashpassword=await bcrypt.hash(password,10);
    // console.log(name,age,phone,email,password,profilepic)
    
    const isexist=await userDb.findOne({email:email});
    if(!isexist){
        await userDb.insertOne({name,age,email,phone,password:hashpassword,profilepic});
        const token=await jwt.sign(email,"shhh");
        res.cookie("email",token)
        return res.redirect("/user")
    }
    else{
        return res.redirect("/login");
    }
}

export async function deletedb(req,res){
    await userDb.deleteMany({});
}

export async function login(req,res){
    const {email,password}=req.body;
    const user=await userDb.findOne({email:email});
    console.log(user);
    if(user){
    const ismatched=await bcrypt.compare(password,user.password);
    console.log(ismatched);
    if(ismatched){
        const token=await jwt.sign(email,"shhh");
        res.cookie("email",token);
        res.redirect("/user");
    }
    else{
        res.redirect("/");
    }
}
else{
    res.redirect("/login")
}

}


export async function showUserpage(req,res){
    const email=await jwt.verify(req.cookies.email,"shhh");
    // console.log(email)
    const user=await userDb.findOne({email});
    res.render("userpage",{user});
}