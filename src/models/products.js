const { randomUUID } = require('crypto');
const IProductModel = require('../interfaces/IProductModel');

class ProductModel extends IProductModel {
    constructor() {
        super();
        this.products = [
            // Steak House (1)
            { id: "p1", restaurantId: "1", name: "Ribeye Steak", description: "Aged beef steak", price: 120, calories: 900, ingredients: ["Beef", "Salt", "Pepper"], category: "Main Course", isAvailable: false, dietaryInfo: ["Gluten-Free"], preparationTime: 20, imageUrl: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=500" },
            { id: "p2", restaurantId: "1", name: "Classic Burger", description: "Beef patty in a bun", price: 65, calories: 750, ingredients: ["Beef", "Bun", "Lettuce"], category: "Main Course", isAvailable: true, dietaryInfo: ["Special"], preparationTime: 15, imageUrl: "https://img.mako.co.il/2017/08/10/HJIJIJIJJIO_i.jpg" },
            { id: "p3", restaurantId: "1", name: "Homemade Fries", description: "Crispy potatoes", price: 25, calories: 400, ingredients: ["Potato", "Oil"], category: "Appetizers", isAvailable: true, dietaryInfo: ["Vegan"], preparationTime: 10, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500" },
            { id: "p4", restaurantId: "1", name: "Green Salad", description: "Fresh seasonal vegetables", price: 35, calories: 150, ingredients: ["Lettuce", "Cucumber", "Tomato"], category: "Salads", isAvailable: true, dietaryInfo: ["Gluten-Free"], preparationTime: 5, imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500" },

            // Pizza Italiano (2)
            { id: "p5", restaurantId: "2", name: "Margherita Pizza", description: "Pizza with mozzarella", price: 55, calories: 600, ingredients: ["Dough", "Tomato", "Mozzarella"], category: "Main Course", isAvailable: true, dietaryInfo: ["Vegetarian"], preparationTime: 12, imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500" },
            { id: "p6", restaurantId: "2", name: "Pasta Alfredo", description: "Pasta in creamy sauce", price: 48, calories: 550, ingredients: ["Pasta", "Cream", "Parmesan"], category: "Main Course", isAvailable: true, dietaryInfo: ["Vegetarian"], preparationTime: 15, imageUrl: "https://nfarm.co.il/wp-content/uploads/2023/03/penne_white.jpg" },
            { id: "p7", restaurantId: "2", name: "Garlic Bread", description: "Garlic and parmesan bread", price: 22, calories: 300, ingredients: ["Dough", "Garlic", "Butter"], category: "Appetizers", isAvailable: false, dietaryInfo: ["Vegetarian"], preparationTime: 8, imageUrl: "https://www.pascalpr.co.il/wp-content/uploads/%D7%9C%D7%97%D7%9D-%D7%A9%D7%95%D7%9D3-696x466.png" },
            { id: "p8", restaurantId: "2", name: "Tiramisu", description: "Classic Italian dessert", price: 30, calories: 450, ingredients: ["Mascarpone", "Coffee", "Ladyfingers"], category: "Dessert", isAvailable: true, dietaryInfo: ["Vegetarian"], preparationTime: 5, imageUrl: "https://i.ytimg.com/vi/V3We5zttM04/maxresdefault.jpg" },

            // Sushi Master (3)
            { id: "p9", restaurantId: "3", name: "Special Tuna Roll", description: "Sushi with red tuna", price: 45, calories: 300, ingredients: ["Rice", "Nori", "Tuna"], category: "Sushi", isAvailable: true, dietaryInfo: ["Gluten-Free"], preparationTime: 15, imageUrl: "https://images.wcdn.co.il/f_auto,q_auto,w_1000,t_54/6/3/1/3/631307-46.jpg" },
            { id: "p10", restaurantId: "3", name: "Edamame", description: "Steamed soybeans", price: 18, calories: 120, ingredients: ["Soybeans", "Salt"], category: "Appetizers", isAvailable: true, dietaryInfo: ["Vegan"], preparationTime: 5, imageUrl: "https://www.infomed.co.il/get-image?f=articles/6337/&i=dff48707-87ff-4238-bee7-a760c57971c3.jpg" },
            { id: "p11", restaurantId: "3", name: "Miso Soup", description: "Traditional Japanese soup", price: 20, calories: 80, ingredients: ["Miso", "Tofu"], category: "Soups", isAvailable: false, dietaryInfo: ["Vegan"], preparationTime: 5, imageUrl: "https://d3o5sihylz93ps.cloudfront.net/wp-content/uploads/2021/01/11114600/%D7%9E%D7%99%D7%A1%D7%95-%D7%98%D7%91%D7%A2%D7%95%D7%A0%D7%99-5.jpg" },
            { id: "p12", restaurantId: "3", name: "Chicken Noodles", description: "Stir-fried noodles with chicken", price: 52, calories: 600, ingredients: ["Noodles", "Chicken", "Vegetables"], category: "Main Course", isAvailable: true, dietaryInfo: ["Nut-Free"], preparationTime: 20, imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },

            // Healthy Bagel (4)
            { id: "p13", restaurantId: "4", name: "Salmon Bagel", description: "Cream cheese and salmon", price: 38, calories: 400, ingredients: ["Bagel", "Salmon", "Cheese"], category: "Breakfast", isAvailable: true, dietaryInfo: ["Lactose-Free"], preparationTime: 10, imageUrl: "https://medias.hashulchan.co.il/www/uploads/2019/11/sarit_goffen-3579_H-2000x1125.jpg" },
            { id: "p14", restaurantId: "4", name: "Cheese Toast", description: "Yellow cheese toast with veggies", price: 28, calories: 500, ingredients: ["Bread", "Cheese"], category: "Breakfast", isAvailable: true, dietaryInfo: ["Vegetarian"], preparationTime: 8, imageUrl: "https://d3o5sihylz93ps.cloudfront.net/app/uploads/2018/09/14184950/homeubuntureleasesrelease_20180906092839migrationtmp1536241282-3eD2Xn.jpg" },
            { id: "p15", restaurantId: "4", name: "Orange Juice", description: "Freshly squeezed", price: 15, calories: 120, ingredients: ["Oranges"], category: "Drinks", isAvailable: true, dietaryInfo: ["Vegan"], preparationTime: 2, imageUrl: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500" },
            { id: "p16", restaurantId: "4", name: "Chocolate Muffin", description: "Sweet muffin", price: 12, calories: 350, ingredients: ["Flour", "Chocolate"], category: "Dessert", isAvailable: false, dietaryInfo: ["Vegetarian"], preparationTime: 2, imageUrl: "https://d3o5sihylz93ps.cloudfront.net/wp-content/uploads/2020/03/29130720/%D7%9E%D7%90%D7%A4%D7%99%D7%A0%D7%A1-%D7%A9%D7%95%D7%A7%D7%95%D7%9C%D7%93-1.jpg" }
        ];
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
