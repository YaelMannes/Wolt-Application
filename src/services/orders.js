const ordersModel = require('../models/orders');
const usersModel = require('../models/users');
const restaurantsModel = require('../models/restaurants');
const productsModel = require('../models/products');

const createOrder = (userId, orderData) => {};

const getUserOrders = (userId) => {};

const getOrderById = (id, userId) => {};

const updateOrder = (id, userId, data) => {};

const deleteOrder = (id, userId) => {};

module.exports = {
    createOrder,
    getUserOrders,
    getOrderById,
    updateOrder,
    deleteOrder
};