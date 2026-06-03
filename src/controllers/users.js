const User = require('../services/users');

// POST /api/users
const createUser = async (req, res) => {
    const { username, password, name, phone, address } = req.body;

    // Validate required fields
    if (!username || !password || !name || !phone || !address) {
        return res.status(400).json({ error: "Username, password, name, phone and address are required"
        });
    }

    const existingUser = await User.findUserByUsername(username);

    // Verify username uniqueness
    if (existingUser) {
        return res.status(400).json({ error: "Username already exists" });
    }

    const newUser = await User.createUser(req.body);
    const { password: userPassword, ...safeUser } = newUser;

return res.status(201).location(`/api/users/${newUser.id}`).end();
};

// GET /api/users/:id
const getUserById = async (req, res) => {
    const user = await User.getUserById(req.params.id);

    // Verify existence
    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    const { password, ...safeUser } = user;

    res.status(200).json(safeUser);
};

module.exports = {
    createUser,
    getUserById
};