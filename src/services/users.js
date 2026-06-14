const usersModel = require('../models/users');

// Create a new user
const createUser = async (userData) => {
    return usersModel.createUser(userData);
};

// Retrieve a user by ID
const getUserById = async (id) => {
    return usersModel.getUserById(id);
};

// Retrieve a user by username
const findUserByUsername = async (username) => {
    return usersModel.findUserByUsername(username);
};

// Update user data 
const updateUser = async (id, updatedData) => {
    return usersModel.updateUser(id, updatedData);
};

module.exports = {
    createUser,
    getUserById,
    findUserByUsername,
    updateUser
};