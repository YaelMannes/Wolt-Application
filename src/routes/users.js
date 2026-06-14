const express = require('express');
const router = express.Router();
const usersController = require('../controllers/users');

// Routes for the root path: /api/users
router.route('/')
    .post(usersController.createUser)

// Routes for the root path: /api/users/:id
router.route('/:id')
    .get(usersController.getUserById)

// Routes for the root path: /api/users/:id/favorites
router.route('/:id/favorites')
    .patch(usersController.updateUserFavorites);

module.exports = router;
