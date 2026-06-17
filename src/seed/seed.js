const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const connect_db = require("../config/db");
const User = require("../models/user_model");
const Restaurant = require("../models/restaurant_model");
const Product = require("../models/product_model");
const Order = require("../models/order_model");

async function seed() {
    await connect_db();

    await User.deleteMany({});
    await Restaurant.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});

    const password = await bcrypt.hash("Password123", 10);

    const user = await User.create({
        username: "demo_user",
        password,
        name: "Demo User",
        phone: "0501234567",
        email: "demo@example.com",
        address: "Demo Street 1",
        image: "",
        role: "regular"
    });

    const owner = await User.create({
        username: "demo_owner",
        password,
        name: "Demo Owner",
        phone: "0521234567",
        email: "owner@example.com",
        address: "Owner Street 1",
        image: "",
        role: "restaurant_owner"
    });

    const restaurant = await Restaurant.create({
        name: "Demo Pizza",
        description: "Example restaurant for testing",
        address: "Pizza Street 5",
        owner_id: owner._id,
        rating: 4.7
    });

    const product = await Product.create({
        restaurant_id: restaurant._id,
        name: "Margherita Pizza",
        description: "Tomato sauce and cheese",
        price: 42,
        category: "Pizza"
    });

    await Order.create({
        user_id: user._id,
        restaurant_id: restaurant._id,
        items: [{ product_id: product._id, name: product.name, price: product.price, quantity: 1 }],
        total_price: product.price,
        address: user.address
    });

    console.log("Seed completed successfully");
    await mongoose.disconnect();
}

seed().catch(async (error) => {
    console.error("Seed failed:", error);
    await mongoose.disconnect();
    process.exit(1);
});
