const ordersService = require('../services/orders');

// Creates a new order for the authenticated user.
const createOrder = async (req, res) => {
    const userId = req.user ? req.user.id : null;

    if (!userId) {
        return res.status(404).json({ error: "User not found" });
    }
    // Call service layer to process order creation
    const result = await ordersService.createOrder(userId, req.body);
    
    // If the service layer fails, forward the corresponding status code and error message
    if (!result.success) {
        return res.status(result.status).json({ error: result.error });
    }

    // Return 201 Created with the newly created order object
    return res.status(201).json(result.order);
};

// Retrieves all orders belonging to the authenticated user.
const getUserOrders = async (req, res) => {
    const userId = req.user ? req.user.id : null;

    if (!userId) {
        return res.status(404).json({ error: "User not found" });
    }
    // Call service layer to fetch user orders
    const result = await ordersService.getUserOrders(userId);
    
    if (!result.success) {
        return res.status(result.status).json({ error: result.error });
    }

    // Return 200 OK with the array of orders
    return res.status(200).json(result.orders);
};

// Retrieves a specific order by its ID, ensuring it belongs to the authenticated user.
const getOrderById = async (req, res) => {
    const userId = req.user ? req.user.id : null;

    if (!userId) {
        return res.status(404).json({ error: "User not found" });
    }

    // Fetch the order using the route parameter ID and verified userId
    const result = await ordersService.getOrderById(req.params.id, userId);
    
    if (!result.success) {
        return res.status(result.status).json({ error: result.error });
    }

    // Return 200 OK with the specific order details
    return res.status(200).json(result.order);
};

// Updates an existing order by its ID.
const updateOrder = async (req, res) => {
    const userId = req.user ? req.user.id : null;

    if (!userId) {
        return res.status(404).json({ error: "User not found" });
    }

    // Call service layer to update the order with new data from request body
    const result = await ordersService.updateOrder(req.params.id, userId, req.body);
    
    if (!result.success) {
        return res.status(result.status).json({ error: result.error });
    }

    // Return 204 No Content with the updated order object
    return res.status(204).json(result.order);
};

// Deletes an existing order by its ID.
const deleteOrder = async (req, res) => {
    const userId = req.user ? req.user.id : null;

    if (!userId) {
        return res.status(404).json({ error: "User not found" });
    }

    // Call service layer to handle order removal
    const result = await ordersService.deleteOrder(req.params.id, userId);
    
    if (!result.success) {
        return res.status(result.status).json({ error: result.error });
    }
    
    // Return 204 No Content upon successful deletion
    return res.status(204).send();
};

// Export the controller methods to be used by the router
module.exports = {
    createOrder,
    getUserOrders,
    getOrderById,
    updateOrder,
    deleteOrder
};
