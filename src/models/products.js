const { randomUUID } = require('crypto');
const IProductModel = require('../interfaces/IProductModel');

class ProductModel extends IProductModel {
    constructor() {
        super();
        this.products = [];
    }

    // Returns the entire list of products that belong to restaurant Id
    getAllProductsByRestaurantId(restaurantId) {
        const normalizedRestaurantId = String(restaurantId);
        return this.products.filter(p => p.restaurantId === normalizedRestaurantId);
    }

    // Returns the entire list of products in memory
    getAllProducts() {
        return this.products;
    }

    // Search products by query inside product title or description
    searchProducts(query) {
        const normalizedQuery = String(query).trim().toLowerCase();

        if (!normalizedQuery) {
            return [];
        }

        return this.products.filter((product) => {
            return (
                (typeof product.name === 'string' && product.name.toLowerCase().includes(normalizedQuery)) ||
                (typeof product.description === 'string' && product.description.toLowerCase().includes(normalizedQuery))
            );
        });
    }

    // Find a product by unique Id that belong to restaurntId
    getProductById(restaurantId, productId) {
        const normalizedRestaurantId = String(restaurantId);
        const normalizedProductId = String(productId);
        return this.products.find(p => p.restaurantId === normalizedRestaurantId && p.id === normalizedProductId);
    }

    // Creates a new product and add to the product's list by restaurant Id
    createProduct(restaurantId, { name, description, price, calories, ingredients, category, isAvailable, dietaryInfo, preparationTime, imageUrl }) {
        const newProduct = {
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
        };

        this.products.push(newProduct);

        return newProduct;
    }

    // Update existing restaurant details
    updateProduct(restaurantId, productId, { name, description, price, calories, ingredients, category, isAvailable, dietaryInfo, preparationTime, imageUrl }) {
        const normalizedRestaurantId = String(restaurantId);
        const normalizedProductId = String(productId);
        const index = this.products.findIndex(p => p.restaurantId === normalizedRestaurantId && p.id === normalizedProductId);
        
        // Check if the product exists
        if (index === -1) 
            return null;

        this.products[index] = { 
            ...this.products[index], 
            name: name || this.products[index].name,
            description: description || this.products[index].description,
            price: price || this.products[index].price,
            calories: calories || this.products[index].calories,
            ingredients: ingredients || this.products[index].ingredients,
            category: category || this.products[index].category,
            isAvailable: isAvailable !== undefined ? isAvailable : this.products[index].isAvailable,
            dietaryInfo: dietaryInfo !== undefined ? dietaryInfo : this.products[index].dietaryInfo,
            preparationTime: preparationTime !== undefined ? preparationTime : this.products[index].preparationTime,
            imageUrl: imageUrl !== undefined ? imageUrl : this.products[index].imageUrl
        };

        return this.products[index];
    }

    // Remove product from the list by Id
    deleteProduct(restaurantId, productId) {
        const normalizedRestaurantId = String(restaurantId);
        const normalizedProductId = String(productId);
        const index = this.products.findIndex(p => p.restaurantId === normalizedRestaurantId && p.id === normalizedProductId);
        
        // Check if the product exists
        if (index === -1) 
            return false;
    
        this.products.splice(index, 1);
        return true;
    }

}

module.exports = new ProductModel();
