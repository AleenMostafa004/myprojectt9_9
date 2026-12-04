const mongoose = require("mongoose");
const testdrivemodel = require("../models/testdrive");
const car = require("../models/car");

class testdrivecontroller {
  create = async (req, res) => {
    const { carId, requestedDate, notes } = req.body;
    const userId = req._user.id;

    if (!carId || !mongoose.Types.ObjectId.isValid(carId)) {
      return res.status(400).json({
        message: "معرف السيارة غير صالح أو مفقود",
      });
    }

    if (!requestedDate) {
      return res.status(400).json({
        message: "يرجى تحديد التاريخ المطلوب لتجربة القيادة",
      });
    }

    const carItem = await car.findById(carId);
    if (!carItem) {
      return res.status(404).json({
        message: "السيارة غير موجودة",
      });
    }

    if (carItem.isAvailable === false) {
      return res.status(400).json({
        message: "السيارة غير متاحة حالياً لتجربة القيادة",
      });
    }

    const newRequest = await testdrivemodel.create({
      userId,
      carId,
      requestedDate: new Date(requestedDate),
      notes,
    });

    return res.status(201).json({
      message: "تم تقديم طلب تجربة القيادة بنجاح",
      testDrive: newRequest,
    });
  };

  getMy = async (req, res) => {
    const userId = req._user.id;

    const myRequests = await testdrivemodel
      .find({ userId })
      .populate("carId", "brand model year price isAvailable")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "ok",
      count: myRequests.length,
      testDrives: myRequests,
    });
  };

  getAll = async (req, res) => {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const allRequests = await testdrivemodel
      .find(filter)
      .populate("userId", "name email phone")
      .populate("carId", "brand model year price isAvailable")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "ok",
      count: allRequests.length,
      testDrives: allRequests,
    });
  };

  updateStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const allowedStatuses = ["Pending", "Approved", "Completed", "Cancelled"];

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "معرف الطلب غير صالح",
      });
    }

    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        message:
          "حالة الطلب غير صالحة. القيم المسموحة: Pending, Approved, Completed, Cancelled",
      });
    }

    const updatedRequest = await testdrivemodel.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedRequest) {
      return res.status(404).json({
        message: "طلب تجربة القيادة غير موجود",
      });
    }

    return res.status(200).json({
      message: "تم تحديث حالة طلب تجربة القيادة بنجاح",
      testDrive: updatedRequest,
    });
  };
}

module.exports = new testdrivecontroller();