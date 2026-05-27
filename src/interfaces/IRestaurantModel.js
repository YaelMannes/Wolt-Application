class IRestaurantModel {

    // Retrieve all restaurants
    getAllRestaurants() {
        throw new Error('Not implemented');
    }

    // Retrieve a single restaurant by Id
    getRestaurantById(id) {
        throw new Error('Not implemented');
    }

    // Add a new restaurant object
    createRestaurant(restaurant) {
        throw new Error('Not implemented');
    }

    // Update existing restaurant by Id and data object
    updateRestaurant(id, data) {
        throw new Error('Not implemented');
    }

    // Remove a restaurant by Id
    deleteRestaurant(id) {
        throw new Error('Not implemented');
    }
}

module.exports = IRestaurantModel;
