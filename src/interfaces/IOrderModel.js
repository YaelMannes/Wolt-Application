class IOrderModel {
    createOrder(order) {
        throw new Error('Not implemented');
    }

    getOrderById(id) {
        throw new Error('Not implemented');
    }

    getOrderByUserId(userId) {
        throw new Error('Not implemented');
    }

    updateOrder(id, data) {
        throw new Error('Not implemented');
    }

    deleteOrder(id) {
        throw new Error('Not implemented');
    }
}

module.exports = IOrderModel;
