const IRestaurantModel = require('../interfaces/IRestaurantModel');

class RestaurantModel extends IRestaurantModel {
    constructor() {
        super();
        this.restaurants = [];
    }

    getAll() {}

    getById(id) {}

    create(restaurant) {}

    update(id, data) {}

    delete(id) {}
}

module.exports = new RestaurantModel();
