// Starts the Express server and listens on the configured port.
const app = require('./app');

const PORT = 8080;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});