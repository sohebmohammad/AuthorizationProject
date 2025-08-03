// src/modules/user/model.js
const { DataTypes } = require("sequelize");
const sequelize = require("../../utils/db"); // Import the database connection
const { type } = require("os");
const User = sequelize.define(
    "user",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            autoIncrement: true,
        },
        userName: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
        },
        password:{
            type: DataTypes.STRING(100),
            allowNull:false,
        },
        gender: {
            type: DataTypes.ENUM("Male", "Female", "Other"),
            allowNull: false,
        },
        isAdmin:{
            type:DataTypes.BOOLEAN
        },
        status:{
            type:DataTypes.ENUM("Aproved","Not Aproved"),
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
        deletedAt: {
            type: DataTypes.DATE,
            allowNull: true,
        },
    },
    {
        paranoid: true, // Enables soft deletes
    }
);
module.exports = User;