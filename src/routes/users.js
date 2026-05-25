const express = require('express');
const usersController = require('../controllers/users');

const router = express.Router();

router.post('/', usersController.createUser);
router.get('/:id', usersController.getUserById);

module.exports = router;