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

// Validates whether the provided user ID corresponds to an existing authenticated user.
const validateAuthenticatedUser = (userId) => {
    const numericUserId = parseInt(userId);
    // Return 400 if the ID format is not a valid number
    if (Number.isNaN(numericUserId)) {
        return { success: false, status: 400, error: 'Bad Request' };
    }
    // Verify user presence in the data repository
    const user = usersModel.getUserById(numericUserId);
    if (!user) {
        return { success: false, status: 404, error: 'User not found' };
    }

    return { success: true, user };
};

// Validates order products payloads, verifies product availability, and computes pricing totals.
const validateOrderProducts = (restaurantId, products) => {
    // Ensure the products block is a non empty array
    if (!Array.isArray(products) || products.length === 0) {
        return { success: false, status: 400, error: 'Bad Request' };
    }

    const normalizedProducts = [];
    let totalPrice = 0;
    // Iterate through each product payload for structure, product existence, and quantity checks
    for (const productEntry of products) {
        if (!productEntry || typeof productEntry.productId === 'undefined' || typeof productEntry.quantity === 'undefined') {
            return { success: false, status: 400, error: 'Bad Request' };
        }

        // Verify the product exists under the specified restaurant scope
        const product = productsModel.getProductById(restaurantId, productEntry.productId);
        if (!product) {
            return { success: false, status: 404, error: `Product not found` };
        }

        const quantity = parseInt(productEntry.quantity);
        // Quantities must be numbers greater than zero
        if (Number.isNaN(quantity) || quantity <= 0) {
            return { success: false, status: 400, error: 'Quantity must be a positive number' };
        }

        // Calculate line item totals and aggregate into overall order price
        const lineTotal = product.price * quantity;
        totalPrice += lineTotal;

        // Push parsed snapshot to prevent side effects from structural mutations downstream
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

// Handles business workflows for generating a new order record.
const createOrder = (userId, orderData) => {
    // Authenticate user integrity
    const authResult = validateAuthenticatedUser(userId);
    if (!authResult.success) return authResult;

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

    // Verify target restaurant legitimacy
    const restaurant = restaurantsModel.getRestaurantById(orderData.restaurantId);
    if (!restaurant) {
        return { success: false, status: 404, error: 'Restaurant not found' };
    }
    // Sanitize and validate requested products menu catalog
    const productsValidation = validateOrderProducts(orderData.restaurantId, orderData.products);
    if (!productsValidation.success) return productsValidation;

    // Construct order entity schema blueprint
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

    // Commit to data store layer
    const createdOrder = ordersModel.createOrder(order);

    const commandMessage = `ORDER ${authResult.user.id} ${restaurant.id}`;
    reportToRecommendationServer(commandMessage);

    return { success: true, order: createdOrder };
};

// Obtains all history orders assigned to a valid account profile.
const getUserOrders = (userId) => {
    const authResult = validateAuthenticatedUser(userId);
    if (!authResult.success) return authResult;

    const orders = ordersModel.getOrderByUserId(authResult.user.id);
    return { success: true, orders };
};

// Fetches an individual order while enforcing strict ownership guard permissions.
const getOrderById = (id, userId) => {
    const authResult = validateAuthenticatedUser(userId);
    if (!authResult.success) return authResult;

    const order = ordersModel.getOrderById(id);
    if (!order) {
        return { success: false, status: 404, error: 'Order not found' };
    }
    // Prevent resource extraction if it doesn't belong to the requesting caller
    if (order.userId !== authResult.user.id) {
        return { success: false, status: 404, error: 'Order not found' };
    }

    return { success: true, order };
};

// Processes mutations and edits on fields within existing orders.
const updateOrder = (id, userId, data) => {
    const authResult = validateAuthenticatedUser(userId);
    if (!authResult.success) return authResult;

    const order = ordersModel.getOrderById(id);
    if (!order) {
        return { success: false, status: 404, error: 'Order not found' };
    }
    // Access control validation check to ensure only the owner can modify their order
    if (order.userId !== authResult.user.id) {
        return { success: false, status: 404, error: 'Order not found' };
    }

    const updateData = {};

    // Selectively map provided patch data parameters
    if (data.status) {
        updateData.status = data.status;
    }

    // If modifications include product changes, recompute prices and validate structural bounds
    if (data.products) {
        const productsValidation = validateOrderProducts(order.restaurantId, data.products);
        if (!productsValidation.success) return productsValidation;

        updateData.products = productsValidation.normalizedProducts;
        updateData.totalPrice = productsValidation.totalPrice;
    }

    if (data.deliveryAddress) {
        updateData.deliveryAddress = data.deliveryAddress;
    }

    if (data.notes) {
        updateData.notes = data.notes;
    }

    // Push selective changes to model repository layer
    const updatedOrder = ordersModel.updateOrder(id, updateData);
    return { success: true, order: updatedOrder };
};

// Eliminates an order reference tracking entity.
const deleteOrder = (id, userId) => {
    const authResult = validateAuthenticatedUser(userId);
    if (!authResult.success) return authResult;

    const order = ordersModel.getOrderById(id);
    if (!order) {
        return { success: false, status: 404, error: 'Order not found' };
    }
    // Ownership assertion check to prevent unauthorized deletions of orders
    if (order.userId !== authResult.user.id) {
        return { success: false, status: 404, error: 'Order not found' };
    }

    const deleted = ordersModel.deleteOrder(id);
    // Handle database or internal repository failures gracefully
    if (!deleted) {
        return { success: false, status: 404, error: 'Not Found' };
    }

    return { success: true };
};

// Export business logic wrappers
module.exports = {
    createOrder,
    getUserOrders,
    getOrderById,
    updateOrder,
    deleteOrder
};
