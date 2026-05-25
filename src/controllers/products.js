const express = require('express');
const productsController = require('../controllers/products');

const router = express.Router();

router.get('/:id/products', productsController.getProducts);
router.post('/:id/products', productsController.addProduct);
router.get('/:id/products/:pId', productsController.getProductById);
router.patch('/:id/products/:pId', productsController.updateProduct);
router.delete('/:id/products/:pId', productsController.deleteProduct);

module.exports = router;