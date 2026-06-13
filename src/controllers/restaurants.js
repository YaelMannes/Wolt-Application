const Restaurant = require('../services/restaurants');

// GET /api/restaurants
const getAllRestaurants = async (req, res) => {
    const restaurants = await Restaurant.getAllRestaurants();
    res.status(200).json(restaurants);
};

// POST /api/restaurants
const createRestaurant = async (req, res) => {
    const { 
        name,  cuisine, address, openingHours,
        imageUrl, geolocation, categories, rating, phone, ownerId
    } = req.body;
    
    // Validate required fields
    if (!name || !cuisine || !address || !openingHours || !imageUrl || !geolocation || !rating || !phone || !ownerId) {
        return res.status(400).json({ error: "Name, cuisine, address, openingHours, imageUrl, geolocation, rating, phone and ownerId are required" });
    }

    const newRestaurant = await Restaurant.createRestaurant(req.body);
    res.status(201).location(`/api/restaurants/${newRestaurant.id}`).end();
};

// GET /api/restaurants/:id
const getRestaurantById = async (req, res) => {
    const restaurant = await Restaurant.getRestaurantById(req.params.id);
    
    // Verify existence
    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }
    
    res.status(200).json(restaurant);
};

// PATCH /api/restaurants/:id
const updateRestaurant = async (req, res) => {
    const updatedRestaurant = await Restaurant.updateRestaurant(req.params.id, req.body);
    
    // Verify existence
    if (!updatedRestaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }
    
    res.status(204).json(updatedRestaurant);
};

// DELETE /api/restaurants/:id
const deleteRestaurant = async (req, res) => {
    const wasDeleted = await Restaurant.deleteRestaurant(req.params.id);
    
    // Verify existence
    if (!wasDeleted) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    res.status(204).end();
};

module.exports = {
    getAllRestaurants,
    createRestaurant,
    getRestaurantById,
    updateRestaurant,
    deleteRestaurant
};
