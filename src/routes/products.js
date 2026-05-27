const express = require('express');
const router = express.Router({ mergeParams: true });
const productsController = require('../controllers/products');

// Routes for the root path: /api/restaurants/:id/products
router.route('/')
    .get(productsController.getAllProductsByRestaurantId)
    .post(productsController.createProduct);

// Routes for the root path: /api/restaurants/:id/products/:pId
router.route('/:pId')
    .get(productsController.getProductById)
    .patch(productsController.updateProduct)
    .delete(productsController.deleteProduct);

module.exports = router;
