const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// register user api
const registerApi = async (data) => {
    const {name, email, password} = data;

    const existing = await userModel.findOne({ email });
    if(existing){
        const err = new Error("User Account already exists");
        err.status = 400;
        throw err;
    }

    // password hashing
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        name, email, password: hashedPassword
    });
    return user;
}

// login user api
const loginApi = async (data) => {
    const {email, password} = data;

    const user = await userModel.findOne({ email });

    if(!user){
        const err = new Error("Invalid email");
        err.status = 401;
        throw err;
    }

    const passwordMatch = await bcrypt.compare(password, user.password)

    if(!passwordMatch){
        const err = new Error("Password Mismatch");
        err.status = 401;
        throw err;
    }
    const token = jwt.sign(
        {userId: user._id},
        process.env.jwt_secret,
        {expiresIn: "1d"}
    );

    return { token };
};

module.exports = { registerApi, loginApi };