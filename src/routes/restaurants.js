const express = require('express');
const restaurantsController = require('../controllers/restaurants');

const router = express.Router();

router.get('/', restaurantsController.getAllRestaurants);
router.post('/', restaurantsController.createRestaurant);
router.get('/:id', restaurantsController.getRestaurantById);
router.patch('/:id', restaurantsController.updateRestaurant);
router.delete('/:id', restaurantsController.deleteRestaurant);

module.exports = router;