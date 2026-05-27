class IRestaurantModel {

    /** Retrieves all exsiting restaurants
     * @returns {Array} A list of all restaurants
     */
    getAllRestaurants() {
        throw new Error('Not implemented');
    }

    /** Retrieves details for a specific restaurant by its unique Id
     * @param {string} id The unique identifier of the restaurant
     * @returns {Object} The requested restaurant object
     */
    getRestaurantById(id) {
        throw new Error('Not implemented');
    }

    /** Creates a new restaurant
     * @param {Object} restaurant The data object for the new restaurant
     * @returns {Object} The newly created restaurant
     */
    createRestaurant(restaurant) {
        throw new Error('Not implemented');
    }

    /** Updates specific details of an existing restaurant
     * @param {string} id The unique identifier of the restaurant to update
     * @param {Object} data The object containing updated information
     * @returns {Object} The updated restaurant
     */
    updateRestaurant(id, data) {
        throw new Error('Not implemented');
    }

    /** Removes a restaurant record from the system by its Id
     * @param {string} id The unique identifier of the restaurant to delete
     * @returns {boolean} True if the deletion was successful
     */
    deleteRestaurant(id) {
        throw new Error('Not implemented');
    }
}

module.exports = IRestaurantModel;
