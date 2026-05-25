class IRecommendationClient {
    sendProductView(userId, productId) {
        throw new Error('Not implemented');
    }

    getRecommendations(userId, productId) {
        throw new Error('Not implemented');
    }
}

module.exports = IRecommendationClient;