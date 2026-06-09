// Configures the Express application, middleware, routes, and error handling.
const express = require('express');
const cors = require('cors');

const usersRoutes = require('./src/routes/users');
const tokensRoutes = require('./src/routes/tokens');
const restaurantsRoutes = require('./src/routes/restaurants');
const productsRoutes = require('./src/routes/products');
const ordersRoutes = require('./src/routes/orders');
const searchRoutes = require('./src/routes/search');

const app = express();
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    const userId = req.headers['userid'];

    if (typeof userId === 'string' && userId.trim()) {
        req.user = { id: userId.trim() };
    } else {
        req.user = null;
    }

    next();
});

app.use('/api/users', usersRoutes);
app.use('/api/tokens', tokensRoutes);
app.use('/api/restaurants', restaurantsRoutes);
app.use('/api/restaurants/:id/products', productsRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/search', searchRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

module.exports = app;
