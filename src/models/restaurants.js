const IRestaurantModel = require('../interfaces/IRestaurantModel');
var idCounter = 0

class RestaurantModel extends IRestaurantModel {
    constructor() {
        super();
        this.restaurants = [];
    }

    // Returns the entire list of restaurants
    getAllRestaurants = () => this.restaurants

    // Find a restaurant by unique Id
    getRestaurantById = (id) => this.restaurants.find(r => r.id === id)

    // Creates a new restaurant and add to the restaurant's list
    createRestaurant = (name, cuisine, address) => {
        const newRestaurant = { id: ++idCounter, name, cuisine, address, products: [] }
        this.restaurants.push(newRestaurant)

        return newRestaurant
    }

    // Update existing restaurant details
    updateRestaurant = (id, name, cuisine, address) => {
        const restaurant = this.restaurants.find(r => r.id === id)

        // Check if the restaurant exist
        if (restaurant) {
            restaurant.name = name
            restaurant.cuisine = cuisine
            restaurant.address = address

            return restaurant
        }
        
        return null
    }

    // Remove restaurant from the list by Id
    deleteRestaurant = (id) => {
        const index = this.restaurants.findIndex(r => r.id === id);
    
        // Check if the restaurant exist
        if (index !== -1) {
            this.restaurants.splice(index, 1);

            return true;
        }

        return false;
    }

}

module.exports = new RestaurantModel();
