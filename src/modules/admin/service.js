// src/modules/user/service.js
const { where } = require("sequelize");
const User = require("../user/model.js");




exports.getUsers = () => {
    return User.findAll();
}

exports.getNotAprovedUsers = () => {
    return User.findAll({ where: { status: "Not Aproved" } });
}

exports.aproveUser = (userData) => {
    return User.update(
        { status: "Aproved" },
        {
            where: {
                userName: userData.userName
            }
        }
    )
    .then(([affectedRows]) => {
        if (affectedRows === 0) {
            throw new Error('User not found or status is already approved');
        }
        return { message: 'User approved successfully' };
    })
    .catch((error) => {
        console.error(error);
        throw new Error('An error occurred while approving the user');
    });
};
// < define other services like update, delete, etc >