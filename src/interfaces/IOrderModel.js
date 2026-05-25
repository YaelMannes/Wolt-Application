class IOrderModel {
    create(order) {
        throw new Error('Not implemented');
    }

    getById(id) {
        throw new Error('Not implemented');
    }

    getByUserId(userId) {
        throw new Error('Not implemented');
    }

    update(id, data) {
        throw new Error('Not implemented');
    }

    delete(id) {
        throw new Error('Not implemented');
    }
}

module.exports = IOrderModel;