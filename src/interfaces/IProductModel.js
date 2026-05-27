class IProductModel {

    // Retrieve all products by restaurant Id
    getAllProductsByRestaurantId(restaurantId) {
        throw new Error('Not implemented');
    }

    // Retrieve a single product by Id
    getProductById(restaurantId, productId) {
        throw new Error('Not implemented');
    }

    // Add a new product object
    createProduct(restaurantId, productData) {
        throw new Error('Not implemented');
    }

    // Update existing product by Id and data object
    updateProduct(restaurantId, productId, productData) {
        throw new Error('Not implemented');
    }

    // Remove a product by Id
    deleteProduct(restaurantId, productId) {
        throw new Error('Not implemented');
    }
}

module.exports = IProductModel;
