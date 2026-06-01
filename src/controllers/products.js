const productService = require('../services/products');

// GET /api/restaurants/:id/products
const getAllProductsByRestaurantId = async (req, res) => {
    const { id: restaurantId} = req.params;
    const products = await productService.getAllProductsByRestaurantId(restaurantId);
    res.status(200).json(products);
};

// GET /api/restaurants/:id/products/:pId
const getProductById = async (req, res) => {
    const { id: restaurantId, pId: productId } = req.params;
    const product = await productService.getProductById(restaurantId, productId);
    
    // Verify existence
    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }
    
    res.status(200).json(product);
};

// POST /api/restaurants/:id/products
const createProduct = async (req, res) => {
    const {id: restaurantId } = req.params;
    const { name, description, price, calories, ingredients } = req.body;

    // Validate required fields
    if (!name || !price || !calories || !ingredients) {
        return res.status(400).json({ error: "Name, price, calories and ingredients are required" });
    }

    // Check if the price is negative
    if (price < 0) {
        return res.status(400).json({ error: "Price cannot be negative" });
    }

    const newProduct = await productService.createProduct(restaurantId, { name, description, price, calories, ingredients });
    res.status(201).json(newProduct);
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
    const wasDeleted = await productService.deleteProduct(restaurantId, productId);
    
    // Verify existence
    if (!wasDeleted) {
        return res.status(404).json({ error: "Product not found" });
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
