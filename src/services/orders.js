const ordersModel = require('../models/orders');
const usersModel = require('../models/users');
const restaurantsModel = require('../models/restaurants');
const productsModel = require('../models/products');

// Validates whether the provided user ID corresponds to an existing authenticated user.
const validateAuthenticatedUser = (userId) => {
    const numericUserId = parseInt(userId);
    // Return 401 if the ID format is not a valid number
    if (Number.isNaN(numericUserId)) {
        return { success: false, status: 401, error: 'Invalid authenticated user id' };
    }
    // Verify user presence in the data repository
    const user = usersModel.getUserById(numericUserId);
    if (!user) {
        return { success: false, status: 401, error: 'Authenticated user not found' };
    }

    return { success: true, user };
};

// Validates order item payloads, verifies product availability, and computes pricing totals.
const validateOrderItems = (restaurantId, items) => {
    // Ensure the items block is a non empty array
    if (!Array.isArray(items) || items.length === 0) {
        return { success: false, status: 400, error: 'Bad Request' };
    }

    const normalizedItems = [];
    let totalPrice = 0;
    // Iterate through each item payload for structure, product existence, and quantity checks
    for (const item of items) {
        if (!item || typeof item.productId === 'undefined' || typeof item.quantity === 'undefined') {
            return { success: false, status: 400, error: 'Bad Request' };
        }

        // Verify the product exists under the specified restaurant scop
        const product = productsModel.getProductById(restaurantId, item.productId);
        if (!product) {
            return { success: false, status: 404, error: `Not Found` };
        }

        const quantity = parseInt(item.quantity);
        // Quantities must be numbers greater than zero
        if (Number.isNaN(quantity) || quantity <= 0) {
            return { success: false, status: 400, error: 'Bad Request' };
        }

        // Calculate line item totals and aggregate into overall order price
        const lineTotal = product.price * quantity;
        totalPrice += lineTotal;

        // Push parsed snapshot to prevent side effects from structural mutations downstream
        normalizedItems.push({
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity,
            total: lineTotal
        });
    }

    return { success: true, normalizedItems, totalPrice };
};

// Handles business workflows for generating a new order record.
const createOrder = (userId, orderData) => {
    // Authenticate user integrity
    const authResult = validateAuthenticatedUser(userId);
    if (!authResult.success) return authResult;

    // Enforce initial payload metadata structure
    if (!orderData || !orderData.restaurantId) {
        return { success: false, status: 400, error: 'Bad Request' };
    }

    // Verify target restaurant legitimacy
    const restaurant = restaurantsModel.getRestaurantById(orderData.restaurantId);
    if (!restaurant) {
        return { success: false, status: 404, error: 'Not Found' };
    }

    // Sanitize and validate requested items menu catalog
    const itemsValidation = validateOrderItems(orderData.restaurantId, orderData.items);
    if (!itemsValidation.success) return itemsValidation;

    // Construct order entity schema blueprint
    const order = {
        userId: authResult.user.id,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        items: itemsValidation.normalizedItems,
        totalPrice: itemsValidation.totalPrice,
        status: 'pending',
        deliveryAddress: orderData.deliveryAddress || authResult.user.address || null,
        notes: orderData.notes || null
    };

    // Commit to data store layer
    const createdOrder = ordersModel.createOrder(order);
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
        return { success: false, status: 403, error: 'Access denied to this order' };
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
        return { success: false, status: 403, error: 'Access denied to this order' };
    }

    const updateData = {};

    // Selectively map provided patch data parameters
    if (data.status) {
        updateData.status = data.status;
    }

    // If modifications include item changes, recompute prices and validate structural bounds
    if (data.items) {
        const itemsValidation = validateOrderItems(order.restaurantId, data.items);
        if (!itemsValidation.success) return itemsValidation;

        updateData.items = itemsValidation.normalizedItems;
        updateData.totalPrice = itemsValidation.totalPrice;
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
        return { success: false, status: 403, error: 'Access denied to this order' };
    }

    const deleted = ordersModel.deleteOrder(id);
    // Handle database or internal repository failures gracefully
    if (!deleted) {
        return { success: false, status: 500, error: 'Failed to delete order' };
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