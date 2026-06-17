const usersModel = require('../models/users');

// Validate user credentials and return matching user
const createToken = async ({ username, password }) => {
        const user = await usersModel.findUserByUsername(username);

    if (!user || user.password !== password) {
        return null;
    }

    return user;
};

module.exports = {
    createToken
};