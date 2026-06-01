const express = require('express');
const router = express.Router({ mergeParams: true });
const productsController = require('../controllers/products');

// Routes for restaurant menu: /api/restaurants/:restaurantId/products
router.route('/:restaurantId/products')
    .get(productsController.getAllProductsByRestaurantId)
    .post(productsController.createProduct);

// Routes for individual restaurant product: /api/restaurants/:restaurantId/products/:productId
router.route('/:restaurantId/products/:productId')
    .get(productsController.getProductById)
    .patch(productsController.updateProduct)
    .delete(productsController.deleteProduct);

module.exports = router;
