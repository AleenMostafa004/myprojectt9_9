const user = require("../models/user");
const car = require("../models/car");
const testdrivemodel = require("../models/testdrive");

class admincontroller {
  // GET /api/admin/stats — إحصائيات سريعة للمدير
  getStats = async (req, res) => {
    const [
      availableCarsCount,
      unavailableCarsCount,
      usersCount,
      pendingTestDrivesCount,
    ] = await Promise.all([
      car.countDocuments({ isAvailable: true }),
      car.countDocuments({ isAvailable: false }),
      user.countDocuments({ role: "user" }),
      testdrivemodel.countDocuments({ status: "Pending" }),
    ]);

    return res.status(200).json({
      message: "ok",
      stats: {
        cars: {
          available: availableCarsCount,
          unavailableOrSold: unavailableCarsCount,
          total: availableCarsCount + unavailableCarsCount,
        },
        usersCount,
        pendingTestDrives: pendingTestDrivesCount,
      },
    });
  };

  // GET /api/admin/users — استعراض قائمة العملاء المسجلين
  getUsers = async (req, res) => {
    const filter = {};

    if (req.query.role) {
      filter.role = req.query.role;
    } else {
      filter.role = "user";
    }

    const users = await user
      .find(filter)
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "ok",
      count: users.length,
      users,
    });
  };
}

module.exports = new admincontroller();