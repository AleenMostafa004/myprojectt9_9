const express = require("express");
const router = express.Router();
const carController = require("../controllers/car.controller");
const auth = require("../utils/auth");
const isAdmin = require("../middleware/admin.middleware");
const asyncHandler = require("../utils/asynchandler");

// مسارات عامة للزوار (تُكتب /featured قبل /:id حتى لا يحدث تعارض)
router.get("/", asyncHandler(carController.getAll));
router.get("/featured", asyncHandler(carController.getfeature));
router.get("/:id", asyncHandler(carController.getbyid ));

// مسارات خاصة بالمدير فقط

console.log("isAdmin value:", isAdmin, "keys:", Object.keys(isAdmin || {}));


router.post("/", [auth, isAdmin], asyncHandler(carController.create));
router.put("/:id", [auth, isAdmin], asyncHandler(carController.update));
router.delete("/:id", [auth, isAdmin], asyncHandler(carController.deleteCar));
router.patch(
  "/:id/availability",
  [auth,isAdmin],
  asyncHandler(carController.updateAvailability)
);

module.exports = router;