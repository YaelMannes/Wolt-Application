const IOrderModel = require('../interfaces/IOrderModel');

class OrderModel extends IOrderModel {

    // Initializes an empty orders array and an incremental ID counter.
    constructor() {
        super();
        this.orders = [];
        this.idCounter = 0;
    }

    // Creates a new order with a unique ID and current timestamp.
    createOrder(order) {
        const newOrder = {
            id: ++this.idCounter,
            ...order,
            userId: parseInt(order.userId),
            restaurantId: parseInt(order.restaurantId),
            createdAt: new Date().toISOString()
        };
        // Persist to the in memory array
        this.orders.push(newOrder);
        return newOrder;
    }

    // Finds a single order by its unique ID.
    getOrderById(id) {
        return this.orders.find(order => order.id === parseInt(id));
    }

    // Retrieves all orders associated with a specific user.
    getOrderByUserId(userId) {
        return this.orders.filter(order => order.userId === parseInt(userId));
    }

    // Updates field details of an existing order if found.
    updateOrder(id, data) {
        const order = this.getOrderById(id);
        if (!order) {
            return null;
        }
        // Conditionally update existing fields or retain current values as fallback
        order.products = data.products || order.products;
        order.totalPrice = typeof data.totalPrice !== 'undefined' ? data.totalPrice : order.totalPrice;
        order.status = data.status || order.status;
        order.deliveryAddress = data.deliveryAddress || order.deliveryAddress;
        order.notes = typeof data.notes !== 'undefined' ? data.notes : order.notes;

        return order;
    }

    // Removes an order from the repository by its ID.
    deleteOrder(id) {
        const index = this.orders.findIndex(order => order.id === parseInt(id));
        if (index === -1) {
            return false;
        }
        // Remove 1 element at the found index position
        this.orders.splice(index, 1);
        return true;
    }
}

// Export a singleton instance of the model class.
module.exports = new OrderModel();
