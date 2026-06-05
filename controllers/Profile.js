import contactDb from "../models/user.js";
export async function showProfile(req,res){
    const id =req.params.id;
    const users=await contactDb.findOne({_id:id});
    res.render("profile",{user:users});
}
export async function ShowupdateProfile(req,res){
    const id=req.params.id;
    const user=await contactDb.findOne({_id:id});
    res.render("updateProfile",{user})
}

export async function updateProfile(req,res){
    const {name,email,phone,age}=req.body;
    const id=req.params.id;
    await contactDb.findOneAndUpdate({_id:id},{name,phone,email,age});
    res.redirect(`/user`);
}