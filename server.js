// Starts the Express server only after MongoDB connection is ready.
const app = require('./app');
const connect_db = require('./src/config/db');

const PORT = process.env.PORT || 8080;

connect_db()
    .then(() => {
app.listen(PORT, "0.0.0.0", () => {
});
    })
    .catch(() => {
        process.exit(1);
    });