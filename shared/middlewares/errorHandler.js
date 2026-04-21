const statusCodes = require("../constants/statusCodes");

const errorHandler = (err, req, res, next) => {
    console.error("ERROR", err.message);

    res.status(err.status || statusCodes.SERVER_ERROR).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
};

module.exports = errorHandler;