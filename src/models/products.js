const IProductModel = require('../interfaces/IProductModel');

class ProductModel extends IProductModel {
    constructor() {
        super();
        this.products = [];
    }

    getByRestaurantId(restaurantId) {}

    getById(productId) {}

    create(product) {}

    update(productId, data) {}

    delete(productId) {}
}

module.exports = new ProductModel();
