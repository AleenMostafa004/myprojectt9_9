const express = require("express");
const adminRouter = express.Router();
const admincontroller = require("../controllers/admin.controller");
const asyncHandler = require("../utils/asynchandler");
const auth = require("../utils/auth");
const isAdmin = require("../middleware/admin.middleware");

adminRouter.get("/stats", [auth, isAdmin], asyncHandler(admincontroller.getStats));
adminRouter.get("/users", [auth, isAdmin], asyncHandler(admincontroller.getUsers));

module.exports = adminRouter;