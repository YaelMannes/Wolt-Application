const express = require('express');
const router = express.Router()
const restaurantsController = require('../controllers/restaurants');

// Routes for the root path: /api/restaurants
router.route('/')
    .get(restaurantsController.getAllRestaurants)
    .post(restaurantsController.createRestaurant)

// Routes for the root path: /api/restaurants/:id
router.route('/:id')
    .get(restaurantsController.getRestaurantById)
    .patch(restaurantsController.updateRestaurant)
    .delete(restaurantsController.deleteRestaurant)

module.exports = router;
