const User = require('../services/users');

// POST /api/users
const createUser = async (req, res) => {
    const { username, password, name, phone, address, email, image, role, geolocation } = req.body;

    // Validate required fields
    if (!username || !password || !name || !phone || !address || !image || !role || !geolocation) {
        return res.status(400).json({
            error: "Username, password, name, phone, address, image, role, geolocation are required"
        });
    }

    const existingUser = await User.findUserByUsername(username);

    // Verify username uniqueness
    if (existingUser) {
        return res.status(400).json({ error: "Username already exists" });
    }

    // Added favorites lists
    const userData = {
        ...req.body,
        favoriteRestaurants: [],
        favoriteProducts: []
    };

    const newUser = await User.createUser(userData);
    return res.status(201).location(`/api/users/${newUser.id}`).end();
};

// GET /api/users/:id
const getUserById = async (req, res) => {
    const user = await User.getUserById(req.params.id);

    // Verify existence
    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    const safeUser = user.toJSON();
    delete safeUser.password;
    
    res.status(200).json(safeUser);
};

// PATCH /api/users/:id/favorites
const updateUserFavorites = async (req, res) => {
    const { id } = req.params;
    const { favoriteRestaurants, favoriteProducts } = req.body;

    // We use the service to update the user in the model
    const updatedUser = await User.updateUser(id, {
        favoriteRestaurants,
        favoriteProducts
    });

    if (!updatedUser) {
        return res.status(404).json({ error: "User not found" });
    }

    const safeUser = updatedUser.toJSON();
    delete safeUser.password;
    res.status(200).json(safeUser);
};

module.exports = {
    createUser,
    getUserById,
    updateUserFavorites
};