const jwt = require('jsonwebtoken');
const Token = require('../services/tokens');
const JWT_SECRET = 'exercise4_secret_key';
// POST /api/tokens
const createToken = async (req, res) => {
    const { username, password } = req.body;

    // Validate required fields
    if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required"
        });
    }

    const user = await Token.createToken(req.body);

    // Verify credentials
    if (!user) {
        return res.status(404).json({ error: "Invalid username or password"
        });
    }

    const token = jwt.sign(
    {
        id: user.id,
        role: user.role
    },
    JWT_SECRET,
    {
        expiresIn: '2h'
    }
    );

res.status(200).json({
    token: token,
    user: {
        id: user.id,
        username: user.username,
        name: user.name,
        phone: user.phone,
        address: user.address,
        email: user.email,
        role: user.role,
        image: user.image,
        geolocation: user.geolocation,
        favoriteRestaurants: user.favoriteRestaurants || [], 
        favoriteProducts: user.favoriteProducts || []
    }
});
};

module.exports = {
    createToken
};