const express = require("express");
const testdriveRouter = express.Router();
const testdrivecontroller = require("../controllers/testdrive.controller");
const asyncHandler = require("../utils/asynchandler");
const auth = require("../utils/auth");
const isAdmin = require("../middleware/admin.middleware");

// مسارات محمية للمستخدم المسجل
testdriveRouter.post("/", [auth], asyncHandler(testdrivecontroller.create));
testdriveRouter.get("/my", [auth], asyncHandler(testdrivecontroller.getMy));

// مسارات خاصة بالمدير (Admin)
testdriveRouter.get("/", [auth, isAdmin], asyncHandler(testdrivecontroller.getAll));
testdriveRouter.patch(
  "/:id/status",
  [auth, isAdmin],
  asyncHandler(testdrivecontroller.updateStatus)
);

module.exports = testdriveRouter;