const express = require('express');
const ordersController = require('../controllers/orders');

const router = express.Router();

router.post('/', ordersController.createOrder);
router.get('/', ordersController.getUserOrders);
router.get('/:id', ordersController.getOrderById);
router.patch('/:id', ordersController.updateOrder);
router.delete('/:id', ordersController.deleteOrder);

module.exports = router;