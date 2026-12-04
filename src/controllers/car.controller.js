const car = require("../models/car");
const mongoose = require("mongoose");

class carcontroller {
  getAll = async (req, res) => {
    const {
      brand,
      condition,
      minPrice,
      maxPrice,
      search,
      sort,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};

    if (brand && String(brand).trim() !== "") {
      filter.brand = { $regex: String(brand).trim(), $options: "i" };
    }

    if (condition && String(condition).trim() !== "") {
      filter.condition = String(condition).trim();
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      const priceFilter = {};

      if (minPrice !== undefined && String(minPrice).trim() !== "") {
        const parsedMin = Number(minPrice);
        if (Number.isNaN(parsedMin) || parsedMin < 0) {
          return res.status(400).json({ message: "قيمة minPrice غير صالحة" });
        }
        priceFilter.$gte = parsedMin;
      }

      if (maxPrice !== undefined && String(maxPrice).trim() !== "") {
        const parsedMax = Number(maxPrice);
        if (Number.isNaN(parsedMax) || parsedMax < 0) {
          return res.status(400).json({ message: "قيمة maxPrice غير صالحة" });
        }
        priceFilter.$lte = parsedMax;
      }

      if (
        priceFilter.$gte !== undefined &&
        priceFilter.$lte !== undefined &&
        priceFilter.$gte > priceFilter.$lte
      ) {
        return res.status(400).json({
          message: "الحد الأدنى للسعر لا يمكن أن يكون أكبر من الحد الأقصى",
        });
      }

      if (Object.keys(priceFilter).length > 0) {
        filter.price = priceFilter;
      }
    }

    if (search && String(search).trim() !== "") {
      const term = String(search).trim();
      filter.$or = [
        { brand: { $regex: term, $options: "i" } },
        { model: { $regex: term, $options: "i" } },
      ];
    }

    let sortOption = { createdAt: -1 };
    if (sort === "price_asc") {
      sortOption = { price: 1, createdAt: -1 };
    } else if (sort === "price_desc") {
      sortOption = { price: -1, createdAt: -1 };
    } else if (sort === "newest") {
      sortOption = { createdAt: -1 };
    }

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
    const skip = (pageNum - 1) * limitNum;

    const [cars, total] = await Promise.all([
      car.find(filter).sort(sortOption).skip(skip).limit(limitNum),
      car.countDocuments(filter),
    ]);

    return res.status(200).json({
      cars,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  };

  getfeature = async (req, res) => {
    const feature = await car
      .find({ isFeatured: true, isAvailable: true })
      .sort({ createdAt: -1 })
      .limit(6);

    return res.status(200).json({
      message: "ok",
      feature,
      count: feature.length,
    });
  };

  getbyid = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "ايجدي السيارة غير صالح",
      });
    }

    const carfound = await car.findById(id);

    if (!carfound) {
      return res.status(404).json({
        message: "لا توجد سيارة بهذا الايدي",
      });
    }

    return res.status(200).json({
      message: "ok",
      car: carfound,
    });
  };

  create = async (req, res) => {
    const {
      brand,
      model,
      year,
      price,
      mileage,
      fuelType,
      transmission,
      condition,
      color,
      isAvailable,
      isFeatured,
      images,
      description,
      specifications,
    } = req.body;

    if (!brand || !model || !year || price === undefined || !condition) {
      return res.status(400).json({
        message:
          "يرجى إدخال الحقول المطلوبة: brand, model, year, price, condition",
      });
    }

    const parsedYear = Number(year);
    const parsedPrice = Number(price);
    const parsedMileage = mileage !== undefined ? Number(mileage) : 0;

    if (
      Number.isNaN(parsedYear) ||
      Number.isNaN(parsedPrice) ||
      Number.isNaN(parsedMileage)
    ) {
      return res.status(400).json({
        message: "قيم year أو price أو mileage يجب أن تكون أرقاماً صالحة",
      });
    }

    const newCar = await car.create({
      brand: String(brand).trim(),
      model: String(model).trim(),
      year: parsedYear,
      price: parsedPrice,
      mileage: parsedMileage,
      fuelType,
      transmission,
      condition: String(condition).trim(),
      color,
      isAvailable: isAvailable !== undefined ? Boolean(isAvailable) : true,
      isFeatured: isFeatured !== undefined ? Boolean(isFeatured) : false,
      images,
      description,
      specifications,
      createdBy: req._user?.id || req._user?._id,
    });

    return res.status(201).json({
      message: "تمت إضافة السيارة بنجاح",
      car: newCar,
    });
  };

  update = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "معرف السيارة غير صالح",
      });
    }

    const allowedUpdates = { ...req.body };
    delete allowedUpdates._id;
    delete allowedUpdates.createdBy;

    const updatedCar = await car.findByIdAndUpdate(id, allowedUpdates, {
      new: true,
      runValidators: true,
    });

    if (!updatedCar) {
      return res.status(404).json({
        message: "لا توجد سيارة بهذا الايدي",
      });
    }

    return res.status(200).json({
      message: "تم تحديث بيانات السيارة بنجاح",
      car: updatedCar,
    });
  };

  deleteCar = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "معرف السيارة غير صالح",
      });
    }

    const deletedCar = await car.findByIdAndDelete(id);

    if (!deletedCar) {
      return res.status(404).json({
        message: "لا توجد سيارة بهذا المعرف",
      });
    }

    return res.status(200).json({
      message: "تم حذف السيارة بنجاح",
      deletedCar,
    });
  };

  updateAvailability = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "معرف السيارة غير صالح",
      });
    }

    const carItem = await car.findById(id);

    if (!carItem) {
      return res.status(404).json({
        message: "لا توجد سيارة بهذا المعرف",
      });
    }

    if (typeof req.body?.isAvailable === "boolean") {
      carItem.isAvailable = req.body.isAvailable;
    } else {
      carItem.isAvailable = !carItem.isAvailable;
    }

    await carItem.save();

    return res.status(200).json({
      message: "تم تحديث حالة توفر السيارة بنجاح",
      isAvailable: carItem.isAvailable,
      car: carItem,
    });
  };
}

module.exports = new carcontroller();