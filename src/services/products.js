const productModel = require('../models/products');
const recommendationClient = require('../network/recommendationClient');

// Retrieve all products by restaurant Id
const getAllProductsByRestaurantId = async (restaurantId) => {
    return productModel.getAllProductsByRestaurantId(restaurantId);
};

// Retrieve a single product by Id
const getProductById = async (restaurantId, productId, userId = null) => {
    const product = productModel.getProductById(restaurantId, productId);

    if (product && userId) {
        try {
            await recommendationClient.sendProductView(userId, productId);
        } catch (error) {
            // Fail silently for recommendation tracking so product lookup still succeeds.
            console.warn('Recommendation server tracking failed:', error.message);
        }
    }

    return product;
};

// Add a new product object
const createProduct = async (restaurantId, { name, description, price, calories, ingredients, category, isAvailable, dietaryInfo, preparationTime, imageUrl }) => {
    return productModel.createProduct(restaurantId, { name, description, price, calories, ingredients, category, isAvailable, dietaryInfo, preparationTime, imageUrl });
};

// Update existing product by Id and data object
const updateProduct = async (restaurantId, productId, { name, description, price, calories, ingredients, category, isAvailable, dietaryInfo, preparationTime, imageUrl }) => {
    return productModel.updateProduct(restaurantId, productId, { name, description, price, calories, ingredients, category, isAvailable, dietaryInfo, preparationTime, imageUrl });
};

// Remove a product by Id
const deleteProduct = async (restaurantId, productId) => {
    return productModel.deleteProduct(restaurantId, productId);
};

module.exports = {
    getAllProductsByRestaurantId,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
