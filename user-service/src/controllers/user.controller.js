const userService = require("../services/user.service");
const apiResponse = require("../../../shared/utils/apiResponse");
const statusCodes = require("../../../shared/constants/statusCodes");

const register = async (req, res, next) => {
    try{
        const user = await userService.registerApi(req.body);
        return apiResponse(res, statusCodes.CREATED, "User Account Created", user);
    }catch(err){
        next(err);
    }
}

const login = async (req, res, next) => {
    try{
        const data = await userService.loginApi(req.body);
        return apiResponse(res, statusCodes.OK, "Login Successful", data);
    }catch(err){
        next(err);
    }
}

module.exports = {register, login};