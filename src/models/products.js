const IProductModel = require('../interfaces/IProductModel');

class ProductModel extends IProductModel {
    constructor() {
        super();
        this.products = [];
        this.idCounter = 0;
    }

    
    // Returns the entire list of products that belong to restaurant Id
    getAllProductsByRestaurantId(restaurantId) {
        return this.products.filter(p => p.restaurantId === parseInt(restaurantId));
    }

    // Find a product by unique Id that belong to restaurntId
    getProductById(restaurantId, productId) {
        return this.products.find(p => p.restaurantId === parseInt(restaurantId) && p.id === parseInt(productId));
    }

    // Creates a new product and add to the product's list by restaurant Id
    createProduct(restaurantId, { name, description, price, calories, ingredients }) {
        const newProduct = {
            id: ++this.idCounter,
            restaurantId: parseInt(restaurantId),
            name,
            description,
            price,
            calories,
            ingredients
        };

        this.products.push(newProduct);

        return newProduct;
    }

    // Update existing restaurant details
    updateProduct(restaurantId, productId, { name, description, price, calories, ingredients }) {
        const index = this.products.findIndex(p => p.restaurantId === parseInt(restaurantId) && p.id === parseInt(productId));
        
        // Check if the product exists
        if (index === -1) 
            return null;

        this.products[index] = { 
            ...this.products[index], 
            name: name || this.products[index].name,
            description: description || this.products[index].description,
            price: price || this.products[index].price,
            calories: calories || this.products[index].calories,
            ingredients: ingredients || this.products[index].ingredients
        };

        return this.products[index];
    }

    // Remove product from the list by Id
    deleteProduct(restaurantId, productId) {
        const index = this.products.findIndex(p => p.restaurantId === parseInt(restaurantId) && p.id === parseInt(productId));
        
        // Check if the product exists
        if (index === -1) 
            return false;
    
        this.products.splice(index, 1);
        return true;
    }

}

module.exports = new ProductModel();
