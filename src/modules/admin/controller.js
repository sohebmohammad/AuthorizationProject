// src/modules/user/controller.js
const userService = require("./service");
const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.aproveUser = async (req, res, next) => {
    try {

        const userData = req.body;
        const aprovedUser = await userService.aproveUser(userData);
        if (aprovedUser != null) {
            res.status(200).json({
                status: "success",
                message: "User updated successfully.",
                data: {
                    aprovedUser,
                },
            });
        }
        else {
            res.status(200).json({
                status: "success",
                message: "User not apdated.",
                data: {
                    aprovedUser,
                },
            });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ status: "error", message: "Error creating user." });
    }
};
exports.authentication = async (req, res, next) => {
    const authheader = req.headers.authorization;
    console.log(req.headers);
    if (!authheader) {
        return res.json({
            message: "Not Authorized"
        })
    }
    const token = authheader.split(" ")[1];
    const decode = jwt.verify(token, process.env.JWT_SECRET, { algorithm: "HS256" });
    console.log(decode)
    next();
}
exports.getAllUsers = async (req, res, next) => {
    try {
        const users = await userService.getUsers();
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
exports.getAllNotAprovedUsers = async (req, res, next) => {
    try {
        const users = await userService.getNotAprovedUsers();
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