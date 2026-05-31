const usersModel = require('../models/users');

// Validates login credentials and returns the user ID on success.
const createToken = (credentials) => {
    if (!credentials.username || !credentials.password) {
        return { error: 'Username and password are required', status: 400 };
    }

    const user = usersModel.findUserByUsername(credentials.username);

    if (!user || user.password !== credentials.password) {
        return { error: 'Invalid username or password', status: 404 };
    }

    return {
        data: { id: user.id },
        status: 200
    };
};

module.exports = {
    createToken
};