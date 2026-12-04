
require("dotenv").config();
console.log("SECRET_KEY:", !!process.env.SECRET_KEY);
const authRouter = require("./routes/auth.routes");
const carRouter = require("./routes/car.routes");
const testdriveRouter = require("./routes/testdrive.routes");
const adminRouter = require("./routes/admin.routes");


const error = require("./middleware/error");
const express = require("express");
const app = express();
const morgan = require("morgan");
const notFound = require("./middleware/notfound");
const connect = require("./utils/conect");

app.use(express.json());
app.use(morgan("dev"));

app.use("/api/auth", authRouter);
app.use("/api/cars", carRouter);
app.use("/api/test-drives", testdriveRouter);
app.use("/api/admin", adminRouter);
console.log("notFound type:", typeof notFound, "| error type:", typeof error);
app.use(notFound);
app.use(error);

connect(app);