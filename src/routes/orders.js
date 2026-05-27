const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/orders');


// Routes for the root path: /api/orders
router.route('/')
    .post(ordersController.createOrder)
    .get(ordersController.getUserOrders)

// Routes for the root path: /api/orders/:id
router.route('/:id')
    .get(ordersController.getOrderById)
    .patch(ordersController.updateOrder)
    .delete(ordersController.deleteOrder)

module.exports = router;
