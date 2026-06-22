const mongoose = require('mongoose');
const { randomUUID } = require('crypto');
const IOrderModel = require('../interfaces/IOrderModel');

// Defines the structure of an order document in MongoDB
const orderSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },

    userId: {
        type: String,
        required: true
    },

    restaurantId: {
        type: String,
        required: true
    },

    restaurantName: {
        type: String,
        required: true
    },

    // Snapshot of ordered products
    products: {
        type: Array,
        required: true
    },

    totalPrice: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        default: 'pending'
    },

    deliveryAddress: {
        type: String,
        required: true
    },

    notes: {
        type: String
    },

    createdAt: {
        type: String,
        required: true
    }
});

// Creates the MongoDB collection model.
// Mongoose will use the collection name "orders".
const Order = mongoose.model('Order', orderSchema);

class OrderModel extends IOrderModel {

    // Creates a new order in MongoDB
    async createOrder(order) {
        const newOrder = new Order({
            id: randomUUID(),
            ...order,
            userId: String(order.userId),
            restaurantId: String(order.restaurantId),
            createdAt: new Date().toISOString()
        });

        return newOrder.save();
    }

    // Finds a single order by its custom id field
    async getOrderById(id) {
        return Order.findOne({ id: String(id) });
    }

    // Retrieves all orders that belong to a specific user
    async getOrderByUserId(userId) {
        return Order.find({
            userId: String(userId)
        });
    }

    // Updates an existing order by id
    async updateOrder(id, data) {
        return Order.findOneAndUpdate(
            { id: String(id) },

            // Updates only the fields that were actually sent
            {
                ...(data.products && { products: data.products }),
                ...(data.totalPrice !== undefined && { totalPrice: data.totalPrice }),
                ...(data.status && { status: data.status }),
                ...(data.deliveryAddress && { deliveryAddress: data.deliveryAddress }),
                ...(data.notes !== undefined && { notes: data.notes })
            },

            // Returns the updated order instead of the old one
            { new: true }
        );
    }

    // Deletes an order from MongoDB by id
    async deleteOrder(id) {
        const result = await Order.deleteOne({
            id: String(id)
        });

        // Returns true if a document was deleted, otherwise false
        return result.deletedCount > 0;
    }
}

module.exports = new OrderModel();