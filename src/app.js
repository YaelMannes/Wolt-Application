const express = require('express');

const usersRoutes = require('./routes/users');
const tokensRoutes = require('./routes/tokens');
const restaurantsRoutes = require('./routes/restaurants');
const productsRoutes = require('./routes/products');
const ordersRoutes = require('./routes/orders');
const searchRoutes = require('./routes/search');

const app = express();

app.use(express.json());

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
