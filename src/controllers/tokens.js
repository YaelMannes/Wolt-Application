const tokensService = require('../services/tokens');

const createToken = (req, res) => {
    res.status(501).json({ error: 'Not implemented yet' });
};

module.exports = {
    createToken
};