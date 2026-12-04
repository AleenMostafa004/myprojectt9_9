
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./src/models/user");
const Car = require("./src/models/car");

const seed = async () => {
  try {
    await mongoose.connect(process.env.URL);
    console.log("MongoDB connected");

    // إنشاء حساب Admin
    let admin = await User.findOne({
      email: "admin@carstore.com",
    });

    if (!admin) {
      const hashedPassword = await bcrypt.hash("Admin123456", 10);

      admin = await User.create({
        name: "Admin",
        email: "admin@carstore.com",
        password: hashedPassword,
        role: "admin",
      });

      console.log("Admin created");
    } else {
      console.log("Admin already exists");
    }

    // إضافة السيارات
    const cars = [
      {
        brand: "BMW",
        model: "M5",
        year: 2024,
        price: 85000,
        mileage: 5000,
        fuelType: "Petrol",
        transmission: "Automatic",
        condition: "New",
        color: "Black",
        isAvailable: true,
        isFeatured: true,
        images: [],
        description: "Luxury BMW M5",
        specifications: {
          engine: "4.4L V8",
          horsepower: 600,
          seats: 5,
        },
        createdBy: admin._id,
      },
      {
        brand: "Mercedes",
        model: "E-Class",
        year: 2023,
        price: 70000,
        mileage: 10000,
        fuelType: "Diesel",
        transmission: "Automatic",
        condition: "Used",
        color: "White",
        isAvailable: true,
        isFeatured: true,
        images: [],
        description: "Mercedes E-Class",
        specifications: {
          engine: "2.0L",
          horsepower: 250,
          seats: 5,
        },
        createdBy: admin._id,
      },
      {
        brand: "Toyota",
        model: "Camry",
        year: 2022,
        price: 30000,
        mileage: 20000,
        fuelType: "Hybrid",
        transmission: "Automatic",
        condition: "Used",
        color: "Silver",
        isAvailable: true,
        isFeatured: false,
        images: [],
        description: "Toyota Camry Hybrid",
        specifications: {
          engine: "2.5L",
          horsepower: 208,
          seats: 5,
        },
        createdBy: admin._id,
      },
      {
        brand: "Tesla",
        model: "Model 3",
        year: 2024,
        price: 45000,
        mileage: 0,
        fuelType: "Electric",
        transmission: "Automatic",
        condition: "New",
        color: "Red",
        isAvailable: true,
        isFeatured: true,
        images: [],
        description: "Tesla Model 3 Electric",
        specifications: {
          engine: "Electric",
          horsepower: 283,
          seats: 5,
        },
        createdBy: admin._id,
      },
    ];

    for (const car of cars) {
      const exists = await Car.findOne({
        brand: car.brand,
        model: car.model,
        year: car.year,
      });

      if (!exists) {
        await Car.create(car);
        console.log(`${car.brand} ${car.model} added`);
      } else {
        console.log(`${car.brand} ${car.model} already exists`);
      }
    }

    console.log("Seed completed successfully");
  } catch (error) {
    console.error("Seed error:", error);
  } finally {
    await mongoose.disconnect();
  }
};

seed();
