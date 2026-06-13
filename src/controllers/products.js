const productService = require('../services/products');
const restaurantService = require('../services/restaurants');
const recommendationClient = require('../network/recommendationClient');

// GET /api/restaurants/:id/products
const getAllProductsByRestaurantId = async (req, res) => {
    const { id: restaurantId} = req.params;
    const products = await productService.getAllProductsByRestaurantId(restaurantId);
    res.status(200).json(products);
};

// GET /api/restaurants/:id/products/:pId
const getProductById = async (req, res) => {
    const { id: restaurantId, pId: productId } = req.params;

    // Check if the user connected
    const userId = req.user ? req.user.id : 0;

    const product = await productService.getProductById(restaurantId, productId);
    
    // Verify existence
    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    // Send product to recommendation client
    try {
        await recommendationClient.sendProductView(userId, productId);
    } catch (err) {
        console.error("Could not reach recommendation server:", err.message);
    }
    
    res.status(200).json(product);
};

// POST /api/restaurants/:id/products
const createProduct = async (req, res) => {
    const {id: restaurantId } = req.params;
    const {
        name, description, price, calories, ingredients,
        category, isAvailable, dietaryInfo, preparationTime, imageUrl
    } = req.body;

    // Check if restaurant exist
    const restaurant = await restaurantService.getRestaurantById(restaurantId);
    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    // Validate required fields
    if (!name || !price || !calories || !ingredients || !category) {
        return res.status(400).json({ error: "Name, price, calories, ingredients and category are required" });
    }

    // Check if the price, calories and preparationTime are negative
    if (price < 0 || calories < 0 || preparationTime < 0) {
        return res.status(400).json({ error: "Price cannot be negative" });
    }

    const newProduct = await productService.createProduct(restaurantId, { name, description, price, calories, ingredients, category, isAvailable, dietaryInfo, preparationTime, imageUrl });
    res.status(201).location(`/api/restaurants/${restaurantId}/products/${newProduct.id}`).end();
};

// PATCH /api/restaurants/:id/products/:pId
const updateProduct = async (req, res) => {
    const { id: restaurantId, pId: productId } = req.params;
    const updatedProduct = await productService.updateProduct(restaurantId, productId, req.body);
    
    // Verify existence
    if (!updatedProduct) {
        return res.status(404).json({ error: "Product not found" });
    }
    
    res.status(204).json(updatedProduct);
};

// DELETE /api/restaurants/:id/products/:pId
const deleteProduct = async (req, res) => {
    const { id: restaurantId, pId: productId } = req.params;

    // Check if the user connected
    const userId = req.user ? req.user.id : 0;

    const wasDeleted = await productService.deleteProduct(restaurantId, productId);
    
    // Verify existence
    if (!wasDeleted) {
        return res.status(404).json({ error: "Product not found" });
    }

    // Delete product from recommendation client
    try {
        await recommendationClient.sendProductDeletion(userId, productId);
    } catch (err) {
        console.error("Could not reach recommendation server for deletion:", err.message);
    }

    res.status(204).end();
};

module.exports = {
    getAllProductsByRestaurantId,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
