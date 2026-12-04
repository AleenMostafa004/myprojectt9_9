const mongoose=require("mongoose")


const carSchema=new mongoose.Schema({
brand:{type:String,required:true},
model :{type:String,required:true},
year:{type:Number,required:true,min:1990},
price:{type:Number,required:true,min:0},
mileage:{type:Number,required:true,min:0},
fuelType:{type:String,enum:["Petrol","Diesel","Hybrid","Electric"],
    default:"Petrol"},
transmission:{type:String,enum: ["Automatic", "Manual"],default:"Automatic"},
condition:{type:String,enum: ['New', 'Used'], default: 'New'},
 color: {type:String}  ,
isAvailable :{type:Boolean, default: true},
isFeatured :{type:Boolean, default: false},
images:{type:[String]},

description :{type:String, optional:true},

createdBy: {type:mongoose.Schema.Types.ObjectId, ref: 'User',required: true,},

specifications : { engine: {type:String}, horsepower:  {type:Number}, seats: {type:Number} }},

{timestamps:true})

const carmodel=mongoose.model("car",carSchema)
module.exports=carmodel
