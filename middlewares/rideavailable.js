import rideDb from "../models/rides.js"
export async function isavailable(req,res,next){
    const {rideid,userid,seats}=req.query;
    if(ride.availableseats==0){
        await rideDb.findOneAndUpdate({_id:rideid},{
            isavailable:false
        })
         if(ride.availableseats>=seats){
        const updateseats=ride.availableseats-seats;
        await rideDb.findOneAndUpdate({_id:ride.id},{availableseats:updateseats})
        user.ridesbook.push(rideid)
        await user.save();
        res.redirect("/user");
    }
    else{
        res.send("seats not avaialable");
    }
    console.log(ride);
        res.redirect(`/showrides/${userid}`);
    }
    else{
        next();
    }
}