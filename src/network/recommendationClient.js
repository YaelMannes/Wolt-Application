const net = require('net');
const IRecommendationClient = require('../interfaces/IRecommendationClient');

class RecommendationClient extends IRecommendationClient {
    constructor(host = 'localhost', port = 5050) {
        super();
        this.host = host;
        this.port = port;
    }

    sendProductView(userId, productId) {}

    getRecommendations(userId, productId) {}

    sendCommand(command) {}
}

module.exports = new RecommendationClient();