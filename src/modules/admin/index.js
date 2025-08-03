// src/modules/user/index.js
const express = require("express");
const userController = require("./controller");
const router = express.Router();
router.post("/aproveUser",userController.authentication, userController.aproveUser);
router.get("/getUsers",userController.authentication, userController.getAllUsers);
router.get("/getNotAprovedUsers",userController.authentication,userController.getAllNotAprovedUsers);
module.exports = router;