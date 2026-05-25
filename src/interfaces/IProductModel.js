class IProductModel {
    getByRestaurantId(restaurantId) {
        throw new Error('Not implemented');
    }

    getById(productId) {
        throw new Error('Not implemented');
    }

    create(product) {
        throw new Error('Not implemented');
    }

    update(productId, data) {
        throw new Error('Not implemented');
    }

    delete(productId) {
        throw new Error('Not implemented');
    }
}

module.exports = IProductModel;