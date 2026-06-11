const { randomUUID } = require('crypto');
const IRestaurantModel = require('../interfaces/IRestaurantModel');

class RestaurantModel extends IRestaurantModel {
    constructor() {
        super();
        this.restaurants = [];
    }

    // Returns the entire list of restaurants
    getAllRestaurants = () => this.restaurants

    // Find a restaurant by unique Id
    getRestaurantById = (id) => this.restaurants.find(r => r.id === String(id))

    // Search restaurants by query inside searchable restaurant fields
    searchRestaurants(query) {
        const normalizedQuery = String(query).trim().toLowerCase();

        if (!normalizedQuery) {
            return [];
        }

        return this.restaurants.filter((restaurant) => {
            const searchableFields = [
                restaurant.name,
                restaurant.cuisine,
                restaurant.address,
                restaurant.openingHours,
                ...(restaurant.categories || [])
            ];

            return searchableFields.some(field =>
                typeof field === 'string' && field.toLowerCase().includes(normalizedQuery)
            );
        });
    }

    // Creates a new restaurant and adds to the restaurant's list
    createRestaurant({ name, cuisine, address, openingHours, imageUrl, geolocation, categories, rating, phone }) {
        const newRestaurant = { 
            id: randomUUID(), 
            name, 
            cuisine, 
            address, 
            openingHours,
            imageUrl,
            geolocation,
            categories,
            rating,
            phone,
            products: [] 
        };

        this.restaurants.push(newRestaurant);
        return newRestaurant;
    }

    // Update existing restaurant details - FIXED PARAMETERS
    updateRestaurant(id, { name, cuisine, address, openingHours, imageUrl, geolocation, categories, rating, phone }) {
        const restaurant = this.restaurants.find(r => r.id === String(id));
        
        if (restaurant) {
            restaurant.name = name || restaurant.name;
            restaurant.cuisine = cuisine || restaurant.cuisine;
            restaurant.address = address || restaurant.address;
            restaurant.openingHours = openingHours || restaurant.openingHours;
            restaurant.imageUrl = imageUrl || restaurant.imageUrl;
            restaurant.geolocation = geolocation || restaurant.geolocation;
            restaurant.categories = categories || restaurant.categories;
            restaurant.rating = rating !== undefined ? rating : restaurant.rating;
            restaurant.phone = phone || restaurant.phone;
            
            return restaurant;
        }

        return null;
    }

    // Remove restaurant from the list by Id
    deleteRestaurant = (id) => {
        const index = this.restaurants.findIndex(r => r.id === String(id));
    
        if (index !== -1) {
            this.restaurants.splice(index, 1);
            return true;
        }

        return false;
    }
}

module.exports = new RestaurantModel();