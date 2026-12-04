const mongoose=require("mongoose")


const testdriveSchema=new mongoose.Schema({
userId: {type:mongoose.Schema.Types.ObjectId, ref: 'user', required:true},
carId :{type:mongoose.Types.ObjectId, ref: 'car', required:true},
requestedDate :{type:Date, required:true},
status :
{type:String, enum: ['Pending', 'Approved', 'Completed', 'Cancelled'], default: 'Pending'},

notes: {type:String}

},{timestamps:true})

const testdrivemodel=mongoose.model("testdrive",testdriveSchema)
module.exports=testdrivemodel