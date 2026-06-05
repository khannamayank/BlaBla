export function isSigned(req,res,next){
    if(req.cookies.email){
        return next();
    }
    else{
       return res.redirect("/login")
    }
    
}