const mongoose = require("mongoose");

const connect = async (app) => {
  try {
    await mongoose.connect(process.env.URL); // أو اسم المتغير الموجود في .env
    console.log("Database connected");

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
      console.log("Server running  ")
    });
  } catch (err) {
    console.error("DB connection error:", err.message);
  }
};

module.exports = connect;