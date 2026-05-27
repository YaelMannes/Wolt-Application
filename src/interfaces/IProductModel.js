class IProductModel {

    /** Retrieves all products associated with a specific restaurant
     * @param restaurantId The unique identifier of the restaurant
     * @returns A list of all products for the restaurant
     */
    getAllProductsByRestaurantId(restaurantId) {
        throw new Error('Not implemented');
    }

    /** Retrieves details for a specific product by its Id within a given restaurant
     * @param {string} restaurantId The unique identifier of the restaurant
     * @param {string} productId The unique identifier of the product
     * @returns {Object} The requested product object
     */
    getProductById(restaurantId, productId) {
        throw new Error('Not implemented');
    }

    /** Create a new product and adds it to the restaurant's menu
     * @param {string} restaurantId The unique identifier of the restaurant
     * @param {Object} productData The data object for the new product
     * @returns {Object} The newly created product
     */
    createProduct(restaurantId, productData) {
        throw new Error('Not implemented');
    }

    
    /** Updates the information for an existing product
     * @param {string} restaurantId The unique identifier of the restaurant
     * @param {string} productId The unique identifier of the product to update
     * @param {Object} productData The object containing updated information
     * @returns {Object} The updated product
     */
    updateProduct(restaurantId, productId, productData) {
        throw new Error('Not implemented');
    }

    /** Removes a product from the restaurant's menu by its Id
     * @param {string} restaurantId The unique identifier of the restaurant
     * @param {string} productId The unique identifier of the product to delete
     * @returns {boolean} True if the deletion was successful
     */
    deleteProduct(restaurantId, productId) {
        throw new Error('Not implemented');
    }
}

module.exports = IProductModel;
