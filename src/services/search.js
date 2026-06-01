const restaurantsModel = require('../models/restaurants');
const productsModel = require('../models/products');

const search = (query) => {
    const sanitizedQuery = String(query || '').trim();

    if (!sanitizedQuery) {
        return {
            restaurants: [],
            products: []
        };
    }

    const restaurants = restaurantsModel.searchRestaurants(sanitizedQuery);
    const products = productsModel.searchProducts(sanitizedQuery);

    return {
        query: sanitizedQuery,
        restaurants,
        products
    };
};

module.exports = {
    search
};