const user = require("../models/user");

const isAdmin = async (req, res, next) => {
  try {
    if (!req._user || !req._user.id) {
      return res.status(401).json({
        message: "غير مصرح لك بالوصول، يجب تسجيل الدخول أولاً",
      });
    }

    const currentUser = await user.findById(req._user.id).select("role");

    if (!currentUser || currentUser.role !== "admin") {
      return res.status(403).json({
        message: "غير مصرح لك بالوصول، هذه الصلاحية للمدير فقط",
      });
    }

    next();
  } catch (err) {
    next(err);
  }
};
console.log("LOADED admin.middleware.js from:", __filename);
module.exports = isAdmin;