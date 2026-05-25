const IOrderModel = require('../interfaces/IOrderModel');

class OrderModel extends IOrderModel {
    constructor() {
        super();
        this.orders = [];
    }

    create(order) {}

    getById(id) {}

    getByUserId(userId) {}

    update(id, data) {}

    delete(id) {}
}

module.exports = new OrderModel();
