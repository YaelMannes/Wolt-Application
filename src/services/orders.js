const net = require('net');
const ordersModel = require('../models/orders');
const usersModel = require('../models/users');
const restaurantsModel = require('../models/restaurants');
const productsModel = require('../models/products');

const reportToRecommendationServer = (message) => {
    const host = process.env.RECOMMENDATION_HOST || 'localhost';
    const port = Number(process.env.RECOMMENDATION_PORT) || 5050;

    const client = net.createConnection({ port, host }, () => {
        client.write(message + '\n');
    });

    client.on('error', (err) => {
        console.error('Recommendation Server Connection Error:', err.message);
    });

    client.on('data', (data) => {
        console.log('Received from C++ server:', data.toString().trim());
        client.end();
    });
};

// Validates whether the provided user ID belongs to an existing user
const validateAuthenticatedUser = async (userId) => {
    if (typeof userId !== 'string' || !userId.trim()) {
        return { success: false, status: 400, error: 'Bad Request' };
    }

    // MongoDB call - must use await
    const user = await usersModel.getUserById(userId);

    if (!user) {
        return { success: false, status: 404, error: 'User not found' };
    }

    return { success: true, user };
};

// Validates order products and calculates the total price
const validateOrderProducts = async (restaurantId, products) => {
    // Products must be a non-empty array
    if (!Array.isArray(products) || products.length === 0) {
        return { success: false, status: 400, error: 'Bad Request' };
    }

    const normalizedProducts = [];
    let totalPrice = 0;

    // Validate each product in the order
    for (const productEntry of products) {
        if (
            !productEntry ||
            typeof productEntry.productId === 'undefined' ||
            typeof productEntry.quantity === 'undefined'
        ) {
            return { success: false, status: 400, error: 'Bad Request' };
        }

        const productId = String(productEntry.productId);

        // MongoDB call - must use await
        const product = await productsModel.getProductById(
            restaurantId,
            productId
        );

        if (!product) {
            return { success: false, status: 404, error: 'Product not found' };
        }

        const quantity = parseInt(productEntry.quantity);

        // Quantity must be a positive number
        if (Number.isNaN(quantity) || quantity <= 0) {
            return {
                success: false,
                status: 400,
                error: 'Quantity must be a positive number'
            };
        }

        // Calculate total price for this product line
        const lineTotal = product.price * quantity;
        totalPrice += lineTotal;

        // Save a snapshot of the product inside the order
        normalizedProducts.push({
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity,
            total: lineTotal
        });
    }

    return { success: true, normalizedProducts, totalPrice };
};

// Creates a new order
const createOrder = async (userId, orderData) => {
    // Validate authenticated user
    const authResult = await validateAuthenticatedUser(userId);

    if (!authResult.success) {
        return authResult;
    }

    // Validate required order fields
    if (
        !orderData ||
        !orderData.restaurantId ||
        !orderData.products ||
        !orderData.deliveryAddress ||
        !orderData.notes
    ) {
        return {
            success: false,
            status: 400,
            error: 'restaurantId, products, deliveryAddress, and notes are required'
        };
    }

    // MongoDB call - must use await
    const restaurant = await restaurantsModel.getRestaurantById(
        orderData.restaurantId
    );

    if (!restaurant) {
        return { success: false, status: 404, error: 'Restaurant not found' };
    }

    // Validate products and calculate total price
    const productsValidation = await validateOrderProducts(
        orderData.restaurantId,
        orderData.products
    );

    if (!productsValidation.success) {
        return productsValidation;
    }

    // Build the order object that will be saved to MongoDB
    const order = {
        userId: authResult.user.id,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        products: productsValidation.normalizedProducts,
        totalPrice: productsValidation.totalPrice,
        status: 'pending',
        deliveryAddress: orderData.deliveryAddress,
        notes: orderData.notes
    };

    // MongoDB call - must use await
    const createdOrder = await ordersModel.createOrder(order);

    const commandMessage = `ORDER ${authResult.user.id} ${restaurant.id}`;
    reportToRecommendationServer(commandMessage);

    return { success: true, order: createdOrder };
};

// Returns all orders that belong to the authenticated user
const getUserOrders = async (userId) => {
    const authResult = await validateAuthenticatedUser(userId);

    if (!authResult.success) {
        return authResult;
    }

    // MongoDB call - must use await
    const orders = await ordersModel.getOrderByUserId(authResult.user.id);

    return { success: true, orders };
};

// Returns one order by id, only if it belongs to the authenticated user
const getOrderById = async (id, userId) => {
    const authResult = await validateAuthenticatedUser(userId);

    if (!authResult.success) {
        return authResult;
    }

    // MongoDB call - must use await
    const order = await ordersModel.getOrderById(id);

    if (!order) {
        return { success: false, status: 404, error: 'Order not found' };
    }

    // Prevent users from accessing orders that do not belong to them
    if (order.userId !== authResult.user.id) {
        return { success: false, status: 404, error: 'Order not found' };
    }

    return { success: true, order };
};

// Updates an existing order
const updateOrder = async (id, userId, data) => {
    const authResult = await validateAuthenticatedUser(userId);

    if (!authResult.success) {
        return authResult;
    }

    // MongoDB call - must use await
    const order = await ordersModel.getOrderById(id);

    if (!order) {
        return { success: false, status: 404, error: 'Order not found' };
    }

    // Prevent users from updating orders that do not belong to them
    if (order.userId !== authResult.user.id) {
        return { success: false, status: 404, error: 'Order not found' };
    }

    const updateData = {};

    // Update status if provided
    if (data.status) {
        updateData.status = data.status;
    }

    // If products were updated, validate them and recalculate total price
    if (data.products) {
        const productsValidation = await validateOrderProducts(
            order.restaurantId,
            data.products
        );

        if (!productsValidation.success) {
            return productsValidation;
        }

        updateData.products = productsValidation.normalizedProducts;
        updateData.totalPrice = productsValidation.totalPrice;
    }

    // Update delivery address if provided
    if (data.deliveryAddress) {
        updateData.deliveryAddress = data.deliveryAddress;
    }

    // Update notes if provided
    if (typeof data.notes !== 'undefined') {
        updateData.notes = data.notes;
    }

    // MongoDB call - must use await
    const updatedOrder = await ordersModel.updateOrder(id, updateData);

    return { success: true, order: updatedOrder };
};

// Deletes an existing order
const deleteOrder = async (id, userId) => {
    const authResult = await validateAuthenticatedUser(userId);

    if (!authResult.success) {
        return authResult;
    }

    // MongoDB call - must use await
    const order = await ordersModel.getOrderById(id);

    if (!order) {
        return { success: false, status: 404, error: 'Order not found' };
    }

    // Prevent users from deleting orders that do not belong to them
    if (order.userId !== authResult.user.id) {
        return { success: false, status: 404, error: 'Order not found' };
    }

    // MongoDB call - must use await
    const deleted = await ordersModel.deleteOrder(id);

    if (!deleted) {
        return { success: false, status: 404, error: 'Not Found' };
    }

    return { success: true };
};

module.exports = {
    createOrder,
    getUserOrders,
    getOrderById,
    updateOrder,
    deleteOrder
};