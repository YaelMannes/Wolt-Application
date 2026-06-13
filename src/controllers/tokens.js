const Token = require('../services/tokens');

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

    res.status(200).json({ 
        id: user.id,
        role: user.role
    });
};

module.exports = {
    createToken
};