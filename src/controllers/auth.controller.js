
const user=require("../models/user")
const hash=require("../utils/hashservice")
const jwt=require("../utils/jwtservice")
class authcontroller{


sign=async(req,res)=>{
const {name,email,password,phone,avatar}=req.body
console.log("DEBUG user:", typeof user, user?.modelName, typeof user?.findOne);
const checkemail=await user.findOne({email:email})
if(checkemail){return res.status(404).json({message:"يوجد حساب بها الايميل"})}

const hashpassword=await hash.hash(password)

const createuser=await user.create({
name,email,password:hashpassword,phone,avatar

})

const data=createuser.toObject()
delete data.password

 return res.status(201).json({ message: "تم انشاء المستخدم بنجاح", data });
  };


//عملية تسجيل الدخول 

login=async(req,res)=>{
const {email,password}=req.body
const founduser=await user.findOne({email})
  if (!founduser) {
      return res.status(400).json({
        message: "البريد الإلكتروني غير موجود",
      });}
//هنا اتحقق من كلمة السلر المدخلة من كلمة السر الخاصة بالمستخدم 
const compare=await hash.compare(password,founduser.password)

if (!compare) {
      return res.status(400).json({
        message: "password invalid كلمة السر غير صحيحة",
      });
    }


console.log("JWT OBJECT:", typeof jwt.sign);
console.log("SECRET:", !!process.env.SECRET_KEY);
console.log("SECRET LENGTH:", process.env.SECRET_KEY?.length);

const token=await jwt.sign({email:founduser.email,id:founduser._id})
return res.status(200).json({message:"تم تسجيل الدخول بنجاح ",token})

}





//عملية تسجيل الخروج 

logout=async(req,res)=>{

return res.status(200).json({message:"تم تسجيل الخروج بنجاح "})
}




//تعديل اللبياتات الخاصة بمستخدم معين 

//فكرة التعديل 
put=async(req,res)=>{
    const id=req._user.id

    const {name,phone,avatar} = req.body;
const currentuser=await user.findById(id)

if (!currentuser) {
      return res.status(404).json({ message: "لا يوجد مستخدم" });
    }
currentuser.name = name || currentuser.name;

currentuser.phone = phone || currentuser.phone;
currentuser.avatar = avatar || currentuser.avatar;



await currentuser.save()

   const updatedUser = currentuser.toObject();
    delete updatedUser.password;
    return res.status(200).json({
      message: "تم تحديث المعلومات بنجاح",
      user: updatedUser,
    });
}

//معلومات ال profile الحصوول على معلومات المستخدم







profile=async(req,res)=>{


const id=req._user.id
const userrequire=await user.findById(id).select("-password")
  if (!userrequire) {
      return res.status(404).json({ message: "لا يوجد مستخدم" });
    }
  return res.status(200).json({
      message: "هذه هي المعلومات الخاصة بك",
      user: userrequire,
    });
  }
















}

module.exports=new authcontroller()