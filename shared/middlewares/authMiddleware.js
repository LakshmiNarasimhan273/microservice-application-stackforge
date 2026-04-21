const jwt = require("jsonwebtoken");
const statusCodes = require("../../../shared/constants/statusCodes");

const authMiddleware = (req, res, next) => {
    try{
        const header = req.headers.authorization;

        if(!header || !header.startsWith("Bearer ")){
            const err = new Error("No token provided");
            err.status = statusCodes.UNAUTHORIZED;
            throw err;
        }

        const token = header.split(" ")[1];

        const decoded = jwt.verify(token, process.env.jwt_secret);

        req.user = decoded;

        next();
    }catch(err){
        err.status = statusCodes.UNAUTHORIZED;
        next(err);
    }
};

module.exports = authMiddleware;