const express = require('express');
const router = express.Router();
const searchController = require('../controllers/search');

// Routes for the root path: /api/search/:query
router.route('/:query')
    .get(searchController.search)

module.exports = router;
