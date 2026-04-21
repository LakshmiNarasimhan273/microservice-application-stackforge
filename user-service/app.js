const express = require("express");
const app = express();
require("dotenv").config();
const cors = require("cors");

const dbConnection = require("./src/config/db.config");
const userRoutes = require("./src/routes/user.routes");

const errorHandler = require("../shared/middlewares/errorHandler");

// app middlewares
app.use(cors());
app.use(express.json());

app.use("/", userRoutes);

app.use(errorHandler);

dbConnection();
app.listen(process.env.port, () => {
    console.log(`* User Service up - ${process.env.port}`);
})