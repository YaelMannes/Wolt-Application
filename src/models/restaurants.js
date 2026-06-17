const { randomUUID } = require('crypto');
const IRestaurantModel = require('../interfaces/IRestaurantModel');

class RestaurantModel extends IRestaurantModel {
    constructor() {
        super();
        this.restaurants = [];
        this.restaurants = [
            { 
                id: "1", 
                name: "Steak House", 
                cuisine: "Fine Dining", 
                address: "Herzl 10, Tel Aviv", 
                openingHours: "12:00 - 00:00", 
                phone: "050-1234567", 
                rating: 4, 
                categories: ["Kosher"],
                imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
                geolocation: { lat: 32.0667, lng: 34.7733 }
            },
            { 
                id: "2", 
                name: "Pizza Italiano", 
                cuisine: "Italian", 
                address: "Weizmann 5, Haifa", 
                openingHours: "11:00 - 23:00", 
                phone: "052-9988776", 
                rating: 4, 
                categories: ["IGluten-Free", "Kosher"],
                imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
                geolocation: { lat: 32.7940, lng: 34.9896 }
            },
            { 
                id: "3", 
                name: "Sushi Master", 
                cuisine: "Asian", 
                address: "HaNamal 2, Eilat", 
                openingHours: "12:00 - 22:00", 
                phone: "054-6655443", 
                rating: 5, 
                categories: ["Spicy"], 
                imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
                geolocation: { lat: 29.5577, lng: 34.9519 }
            },
            { 
                id: "4", 
                name: "Healthy Bagel", 
                cuisine: "Cafe", 
                address: "HaShalom 8, Jerusalem", 
                openingHours: "07:00 - 18:00", 
                phone: "058-5554433", 
                rating: 3, 
                categories: ["Lactose-Free", "Kosher"],
                imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800",
                geolocation: { lat: 31.7683, lng: 35.2137 }
            }
        ];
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
    createRestaurant({ name, cuisine, address, openingHours, imageUrl, geolocation, categories, rating, phone, ownerId }) {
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
            ownerId,
            products: [] 
        };

        this.restaurants.push(newRestaurant);
        return newRestaurant;
    }

    // Update existing restaurant details - FIXED PARAMETERS
    updateRestaurant(id, { name, cuisine, address, openingHours, imageUrl, geolocation, categories, rating, phone, ownerId }) {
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
            restaurant.ownerId = ownerId || restaurant.ownerId;
            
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