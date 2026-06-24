const mongoose = require('mongoose');
const { randomUUID } = require('crypto');
const IRestaurantModel = require('../interfaces/IRestaurantModel');

// Defines the structure of a restaurant document in MongoDB
const restaurantSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },

    name: { type: String, required: true },

    cuisine: { type: String, required: true },

    address: { type: String, required: true },

    openingHours: { type: String, required: true },

    phone: { type: String, required: true },

    rating: { type: Number, required: true },

    // Array of category names, for example: ["Kosher", "Gluten-Free"]
    categories: { type: [String], default: [] },

    imageUrl: { type: String, required: true },

    // Restaurant location coordinates
    geolocation: {
        lat: Number,
        lng: Number
    },

    // The user id of the restaurant owner
    ownerId: { type: String },

    // Products that belong to this restaurant
    products: { type: Array, default: [] }
});

// Creates the MongoDB collection model.
// Mongoose will use the collection name "restaurants".
const Restaurant = mongoose.model('Restaurant', restaurantSchema);

class RestaurantModel extends IRestaurantModel {

    // Returns all restaurants from MongoDB
    async getAllRestaurants() {
        return Restaurant.find({});
    }

    // Finds one restaurant by its custom id field
    async getRestaurantById(id) {
        return Restaurant.findOne({ id: String(id) });
    }

    // Searches restaurants by text inside several fields
    async searchRestaurants(query) {
        const normalizedQuery = String(query).trim();

        // If the query is empty, return an empty array
        if (!normalizedQuery) {
            return [];
        }

        // Searches in name, cuisine, address, opening hours and categories
        return Restaurant.find({
            $or: [
                { name: { $regex: normalizedQuery, $options: 'i' } },
                { cuisine: { $regex: normalizedQuery, $options: 'i' } },
                { address: { $regex: normalizedQuery, $options: 'i' } },
                { openingHours: { $regex: normalizedQuery, $options: 'i' } },
                { categories: { $regex: normalizedQuery, $options: 'i' } }
            ]
        });
    }

    // Creates a new restaurant in MongoDB
    async createRestaurant({ name, cuisine, address, openingHours, imageUrl, geolocation, categories, rating, phone, ownerId }) {
        const newRestaurant = new Restaurant({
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
        });

        return newRestaurant.save();
    }

    // Updates an existing restaurant by id
    async updateRestaurant(id, { name, cuisine, address, openingHours, imageUrl, geolocation, categories, rating, phone, ownerId }) {
        return Restaurant.findOneAndUpdate(
            { id: String(id) },

            // Updates only the fields that were actually sent in the request
            {
                ...(name && { name }),
                ...(cuisine && { cuisine }),
                ...(address && { address }),
                ...(openingHours && { openingHours }),
                ...(imageUrl && { imageUrl }),
                ...(geolocation && { geolocation }),
                ...(categories && { categories }),
                ...(rating !== undefined && { rating }),
                ...(phone && { phone }),
                ...(ownerId && { ownerId })
            },

            // Returns the updated restaurant instead of the old one
            { new: true }
        );
    }

    // Deletes a restaurant from MongoDB by id
    async deleteRestaurant(id) {
        const result = await Restaurant.deleteOne({ id: String(id) });

        // Returns true if a document was deleted, otherwise false
        return result.deletedCount > 0;
    }
}

module.exports = new RestaurantModel();