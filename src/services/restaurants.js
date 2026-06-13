const restaurantModel = require('../models/restaurants');

// Retrieve all restaurants
const getAllRestaurants = async () => {
    return restaurantModel.getAllRestaurants();
};

// Retrieve a single restaurant by Id
const getRestaurantById = async (id) => {
    return restaurantModel.getRestaurantById(id);
};

// Add a new restaurant object
const createRestaurant = async ({ name, cuisine, address, openingHours, imageUrl, geolocation, categories, rating, phone, ownerId }) => {
    return restaurantModel.createRestaurant({ name, cuisine, address, openingHours, imageUrl, geolocation, categories, rating, phone, ownerId });
};

// Update existing restaurant by Id and data object
const updateRestaurant = async (id, { name, cuisine, address, openingHours, imageUrl, geolocation, categories, rating, phone, ownerId }) => {
    return restaurantModel.updateRestaurant(id, { name, cuisine, address, openingHours, imageUrl, geolocation, categories, rating, phone, ownerId });
};

// Remove a restaurant by Id
const deleteRestaurant = async (id) => {
    return restaurantModel.deleteRestaurant(id);
};

module.exports = {
    getAllRestaurants,
    createRestaurant,
    getRestaurantById,
    updateRestaurant,
    deleteRestaurant
};
