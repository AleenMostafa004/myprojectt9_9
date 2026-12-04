const express=require("express")
const route1=express.Router()
const authcontroller=require("../controllers/auth.controller")
const asynchandler=require("../utils/asynchandler")
const auth=require("../utils/auth")
console.log({
  sign: typeof authcontroller.sign,
  login: typeof authcontroller.login,
  logout: typeof authcontroller.logout,
  profile: typeof authcontroller.profile,
  put: typeof authcontroller.put,
  auth: typeof auth,
  asynchandler: typeof asynchandler,
});
route1.post("/sign",asynchandler(authcontroller.sign) )
route1.post("/login",asynchandler(authcontroller.login) )
route1.post("/logout",[auth],asynchandler(authcontroller.logout) )
route1.get("/profile",[auth],asynchandler(authcontroller.profile) )
route1.put("/profile",[auth],asynchandler(authcontroller.put) )

module.exports=route1