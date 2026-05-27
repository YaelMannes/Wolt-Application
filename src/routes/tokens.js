const express = require('express');
const router = express.Router();
const tokensController = require('../controllers/tokens');

// Routes for the root path: /api/tokens
router.route('/')
    .post(tokensController.createToken)

module.exports = router;
