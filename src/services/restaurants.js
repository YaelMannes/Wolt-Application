const restaurantModel = require('../models/restaurantModel');

// Retrieve all restaurants
getAllRestaurants = async () => {
    return restaurantModel.getAllRestaurants();
};

// Retrieve a single restaurant by Id
getRestaurantById = async (id) => {
    return restaurantModel.getRestaurantById(id);
};

// Add a new restaurant object
createRestaurant = async (name, cuisine, address) => {
    return restaurantModel.createRestaurant(name, cuisine, address);
};

// Update existing restaurant by Id and data object
updateRestaurant = async (id, name, cuisine, address) => {
    return restaurantModel.updateRestaurant(id, name, cuisine, address);
};

// Remove a restaurant by Id
deleteRestaurant = async (id) => {
    return restaurantModel.deleteRestaurant(id);
};

module.exports = {
    getAllRestaurants,
    createRestaurant,
    getRestaurantById,
    updateRestaurant,
    deleteRestaurant
};
