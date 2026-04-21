const express = require("express");
const app = express();
require("dotenv").config();
const cors = require("cors");
const dbConnection = require("./src/config/db.config");

const postRoutes = require("./src/routes/post.routes");
const errorHandler = require("../shared/middlewares/errorHandler");

// app middlewares
app.use(cors());
app.use(express.json());

app.use("/", postRoutes);
app.use(errorHandler);

dbConnection();
app.listen(process.env.port, () => {
    console.log(`} Post Service up - ${process.env.port}`)
});