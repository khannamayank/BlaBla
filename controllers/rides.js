import rideDb from "../models/rides.js"
import userDb from "../models/user.js"

export function showpublishridepage(req,res){
    res.render("publishride",{id:req.params.id});
}
export async function publishride(req,res){
    const {from,to,dateofride,departuretime,availableseats,price,notes,veichleinfo,userid}=req.body;
    const id=await rideDb.insertOne({driver:userid,from,to,dateofride,departuretime,availableseats,price,veichleinfo,notes});
    const user=await userDb.findOne({_id:userid});
    user.ridespublish.push(id);
    await userDb.findOneAndUpdate({_id:user.id},{role:"driver"});
    await user.save();
    console.log(req.body);
    res.redirect(`/publishrides/${userid}`);
}

export async function showrides(req,res){
    const userid=req.params.id;
    const alluserrides=await rideDb.find({});
    const rides=[]
    alluserrides.forEach((ride)=>{
        if(ride.driver != userid){
            rides.push(ride);
        }
    })
    console.log(userid,rides)
    res.render("showrides",{rides});
}

export async function showpublishrides(req,res){
    const userid=req.params.id;
    const user=await userDb.findOne({_id:req.params.id})
    const rides=await rideDb.find({_id:user.ridespublish});
    // // res.render("publishrides",{user});
    console.log(rides);

    res.render("publishrides",{rides,id:userid,user});
}

export async function deleteride(req,res){
    const rideid=req.params.id;
    await rideDb.findOneAndDelete({_id:rideid});
    res.redirect("/user")
}

export async function editride(req,res){
    const rideid=req.params.id;
    // console.log(rideid)
    const ride=await rideDb.findOne({_id:rideid})
    // const formatteddate=new Date(ride.date).toISOString();
    // console.log(ride.dateofride);
    res.render("editride",{ride})
    // console.log(ride)
}

export async function updateride(req,res){
    const {from,to,date,time,price,availableseats}=req.body;
    const rideid=req.params.id;
    console.log(rideid)
    const ride=await rideDb.findOneAndUpdate({_id:rideid},{
        from,to,dateofride:date,departuretime:time,price,availableseats
    })
    console.log(ride);
    res.redirect(`/user`)
}

export async function bookride(req,res){
    const rideid=req.params.id;
    // const ride=await rideDb.findOne({_id:rideid});
    // const userid=ride.user;

    // const availableseats=ride.availableseats-1;
    // await rideDb.findOneAndUpdate({_id:rideid},{availableseats})
    const ride=await rideDb.findOne({_id:rideid})
    const user=await userDb.findOne({_id:ride.driver});
    // console.log(user);
    res.render("booking",{ride,user});
}

export async function bookingride(req,res){
    const {rideid,userid,seats,bookingtime}=req.query;
    const ride=await rideDb.findById(rideid)
    const user=await userDb.findById(userid)
}

