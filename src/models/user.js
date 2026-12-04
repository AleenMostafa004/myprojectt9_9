const mongoose=require("mongoose")

const userschema=new mongoose.Schema({

name:{type:String,required:true,trim:true},
email:{type:String,unique:true,required:true,trim:true,lowercase:true},
password:{type:String,required:true,minlength:6},
role:{type:String,default:"user",enum: ["user", "admin"]},
phone:{type:String,trim:true},
avatar:{type:String,default:"https://www.threads.com/@world_s_beauty2/post/DFXdu10xY6p?hl=ar"},

},{timestamps:true})



const usermodel=mongoose.model("user",userschema)
module.exports=usermodel
