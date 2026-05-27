const IRestaurantModel = require('../interfaces/IRestaurantModel');

class RestaurantModel extends IRestaurantModel {
    constructor() {
        super();
        this.restaurants = [];
        this.idCounter = 0;
    }

    // Returns the entire list of restaurants
    getAllRestaurants = () => this.restaurants

    // Find a restaurant by unique Id
    getRestaurantById = (id) => this.restaurants.find(r => r.id === parseInt(id))

    // Creates a new restaurant and add to the restaurant's list
    createRestaurant({ name, cuisine, address, openingHours }) {
        const newRestaurant = { 
            id: ++this.idCounter, 
            name, 
            cuisine, 
            address, 
            openingHours,
            products: [] 
        };

        this.restaurants.push(newRestaurant);

        return newRestaurant;
    }

    // Update existing restaurant details
    updateRestaurant(id, { name, cuisine, address, openingHours }) {
        const restaurant = this.restaurants.find(r => r.id === parseInt(id));
        
		// Check if the restaurant exist
		if (restaurant) {
            restaurant.name = name || restaurant.name;
            restaurant.cuisine = cuisine || restaurant.cuisine;
            restaurant.address = address || restaurant.address;
            restaurant.openingHours = openingHours || restaurant.openingHours;
            
            return restaurant;
        }

        return null;
    }

    // Remove restaurant from the list by Id
    deleteRestaurant = (id) => {
        const index = this.restaurants.findIndex(r => r.id === parseInt(id));
    
        // Check if the restaurant exist
        if (index !== -1) {
            this.restaurants.splice(index, 1);

            return true;
        }

        return false;
    }

}

module.exports = new RestaurantModel();
