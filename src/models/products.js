const mongoose = require('mongoose');
const { randomUUID } = require('crypto');
const IProductModel = require('../interfaces/IProductModel');

// Defines the structure of a product document in MongoDB
const productSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },

    // The restaurant this product belongs to
    restaurantId: {
        type: String,
        required: true
    },

    name: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    price: {
        type: Number,
        required: true
    },

    calories: {
        type: Number,
        required: true
    },

    // Product ingredients list
    ingredients: {
        type: [String],
        required: true
    },

    category: {
        type: String,
        required: true
    },

    // Indicates if the product can currently be ordered
    isAvailable: {
        type: Boolean,
        default: true
    },

    // For example: ["Vegan", "Gluten-Free"]
    dietaryInfo: {
        type: [String],
        default: []
    },

    preparationTime: {
        type: Number
    },

    imageUrl: {
        type: String
    }
});

// Creates the MongoDB collection model.
// Mongoose will use the collection name "products".
const Product = mongoose.model('Product', productSchema);

class ProductModel extends IProductModel {

    // Returns all products that belong to a specific restaurant
    async getAllProductsByRestaurantId(restaurantId) {
        return Product.find({
            restaurantId: String(restaurantId)
        });
    }

    // Returns all products from MongoDB
    async getAllProducts() {
        return Product.find({});
    }

    // Searches products by text inside product name or description
    async searchProducts(query) {
        const normalizedQuery = String(query).trim();

        // If the query is empty, return an empty array
        if (!normalizedQuery) {
            return [];
        }

        return Product.find({
            $or: [
                { name: { $regex: normalizedQuery, $options: 'i' } },
                { description: { $regex: normalizedQuery, $options: 'i' } }
            ]
        });
    }

    // Finds one product by restaurant id and product id
    async getProductById(restaurantId, productId) {
        return Product.findOne({
            restaurantId: String(restaurantId),
            id: String(productId)
        });
    }

    // Creates a new product in MongoDB
    async createProduct(
        restaurantId,
        {
            name,
            description,
            price,
            calories,
            ingredients,
            category,
            isAvailable,
            dietaryInfo,
            preparationTime,
            imageUrl
        }
    ) {
        const newProduct = new Product({
            id: randomUUID(),
            restaurantId: String(restaurantId),
            name,
            description,
            price,
            calories,
            ingredients,
            category,
            isAvailable,
            dietaryInfo,
            preparationTime,
            imageUrl
        });

        return newProduct.save();
    }

    // Updates an existing product by restaurant id and product id
    async updateProduct(
        restaurantId,
        productId,
        {
            name,
            description,
            price,
            calories,
            ingredients,
            category,
            isAvailable,
            dietaryInfo,
            preparationTime,
            imageUrl
        }
    ) {
        return Product.findOneAndUpdate(
            {
                restaurantId: String(restaurantId),
                id: String(productId)
            },

            // Updates only the fields that were actually sent in the request
            {
                ...(name && { name }),
                ...(description && { description }),
                ...(price !== undefined && { price }),
                ...(calories !== undefined && { calories }),
                ...(ingredients && { ingredients }),
                ...(category && { category }),
                ...(isAvailable !== undefined && { isAvailable }),
                ...(dietaryInfo && { dietaryInfo }),
                ...(preparationTime !== undefined && { preparationTime }),
                ...(imageUrl && { imageUrl })
            },

            // Returns the updated product instead of the old one
            { new: true }
        );
    }

    // Deletes a product from MongoDB by restaurant id and product id
    async deleteProduct(restaurantId, productId) {
        const result = await Product.deleteOne({
            restaurantId: String(restaurantId),
            id: String(productId)
        });

        // Returns true if a document was deleted, otherwise false
        return result.deletedCount > 0;
    }
}

module.exports = new ProductModel();