import mongoose from "mongoose";

const rideSchema = new mongoose.Schema({
    driver:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    from:String,
    to:String,
    dateofride:String,
    departuretime:String,
    availableseats:Number,
    price:Number,
    veichleinfo:String,
    notes:String,
    isavailable:{
        type:Boolean,
        default:true
    }
})

export default mongoose.model("ride",rideSchema);