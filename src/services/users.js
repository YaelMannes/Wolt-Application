const usersModel = require('../models/users');

// Removes the password field before returning user data to the client.
const removePassword = (user) => {
    if (!user) {
        return null;
    }

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
};

// Creates a new user after validating the input.
if (!userData.username || !userData.password || !userData.name || !userData.phone || !userData.address) {
    return {
        error: 'Missing one or more required fields: username, password, name, phone or address',
        status: 400
    };
}

    const existingUser = usersModel.findUserByUsername(userData.username);

    if (existingUser) {
        return { error: 'Username already exists', status: 400 };
    }

    const newUser = usersModel.createUser(userData);

    return {
        data: removePassword(newUser),
        status: 201
    };
};

// Retrieves a user by ID without exposing the password.
const getUserById = (id) => {
    const user = usersModel.getUserById(id);

    if (!user) {
        return { error: 'User not found', status: 404 };
    }

    return {
        data: removePassword(user),
        status: 200
    };
};

module.exports = {
    createUser,
    getUserById
};