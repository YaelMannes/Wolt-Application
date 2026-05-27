const IOrderModel = require('../interfaces/IOrderModel');

class OrderModel extends IOrderModel {
    constructor() {
        super();
        this.orders = [];
    }

    createOrder(order) {}

    getOrderById(id) {}

    getOrderByUserId(userId) {}

    updateOrder(id, data) {}

    deleteOrder(id) {}
}

module.exports = new OrderModel();
