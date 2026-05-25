const restaurantsModel = require('../models/restaurants');
const productsModel = require('../models/products');
const recommendationClient = require('../network/recommendationClient');

const getProductsByRestaurant = (restaurantId) => {};

const addProductToRestaurant = (restaurantId, productData) => {};

const getProductById = (restaurantId, productId, userId) => {};

const updateProduct = (restaurantId, productId, data) => {};

const deleteProduct = (restaurantId, productId) => {};

module.exports = {
    getProductsByRestaurant,
    addProductToRestaurant,
    getProductById,
    updateProduct,
    deleteProduct
};