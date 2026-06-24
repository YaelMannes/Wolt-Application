const mongoose = require("mongoose");

async function connect_db() {
    const mongo_uri = process.env.MONGO_URI || "mongodb://localhost:27017/wolt_ex5";
    await mongoose.connect(mongo_uri);
}

module.exports = connect_db;
