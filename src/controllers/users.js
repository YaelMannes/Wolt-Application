// Temporary handlers until the user logic is implemented.
const usersService = require('../services/users');

const createUser = (req, res) => {
    res.status(501).json({ error: 'Not implemented yet' });
};

const getUserById = (req, res) => {
    res.status(501).json({ error: 'Not implemented yet' });
};

module.exports = {
    createUser,
    getUserById
};