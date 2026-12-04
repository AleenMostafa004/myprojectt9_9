const user = require("../models/user");
const jwt = require("../utils/jwtservice");

const auth = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({ message: "التوكن مطلوب أو غير صالح" });
    }

    const token = authorization.split(" ")[1];
    const decode = jwt.verify(token);

    const userId = decode.id 
    const userfoundedin = await user.findOne({ email: decode.email });

    if (!userfoundedin) {
      return res.status(401).json({ message: "مصادقة خاطئة" });
    }

    req._user = {
      id:userId,
      email:userfoundedin.email,
    role: userfoundedin.role,
    };

    next();
  } catch (e) {
    console.log(e.message);
    return res.status(401).json({ message: "التوكن غير صالح أو منتهي الصلاحية" });
  }
};
console.log("AUTH FILE LOADED:", typeof auth);
module.exports = auth;