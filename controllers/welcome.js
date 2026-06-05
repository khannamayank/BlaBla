export function welcome(req,res){
    res.cookie("email","");
    res.render("index");
}

export function loginpage(req,res){
    res.render("login");
}

export function signuppage(req,res){
    res.render("signup");
}