// src/modules/user/controller.js
const userService = require("./service");
const jwt=require("jsonwebtoken");
require("dotenv").config();
exports.addUser = async (req, res, next) => {
    try {
        console.log("came here")
        const userData = {...req.body,
            status:"Not Aproved",
            isAdmin:false
        }
        const newUser = await userService.createUser(userData);
        res.status(200).json({
            status: "success",
            message: "User created successfully.",
            data: {
                newUser,
            },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ status: "error", message: "Error creating user." });
    }
};
exports.getAllUsers = async (req, res, next) => {
    try {
        const users = await userService.getUsers(req.query);
        res.status(200).json({
            status: "success",
            data: {
                users,
            },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ status: "error", message: "Error fetching users." });
    }
};
exports.loginUser = async (req, res, next) => {
    try {
        console.log(req.body)
        const user = await userService.getUser(req.body);
        if (user == null) {
            res.status(200).json({
                status: "fail",
                data: {

                },
            })
        }
        const payload = {
            user: req.body.userName,
            pass: req.body.password,
            iat: Math.floor(Date.now() / 1000),
            exp: Math.floor(Date.now() / 1000) + (60 * 15)
        }
        const token=jwt.sign(payload,process.env.JWT_SECRET,{algorithm:"HS256"});
        res.status(200).json({
            status: "success",
            data: {
                user,
                token:token
            },
        })
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ status: "error", message: "Error fetching users." });
    }
}