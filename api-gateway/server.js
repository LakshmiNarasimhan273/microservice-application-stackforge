process.noDeprecation = true;

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

app.use(cors());

// proxy config
app.use("/api/users", createProxyMiddleware({
    target: "http://localhost:3000",
    changeOrigin: true,
}));

app.use("/api/posts", createProxyMiddleware({
    target: "http://localhost:3001",
    changeOrigin: true,
}));

const port = process.env.port || 8081

app.listen(port, () => {
    console.log(`API Gateway running on port ${port}`);
});