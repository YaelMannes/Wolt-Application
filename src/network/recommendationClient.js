const net = require('net');
const IRecommendationClient = require('../interfaces/IRecommendationClient');

class RecommendationClient extends IRecommendationClient {
    constructor(host = process.env.RECOMMENDATION_HOST || 'localhost', port = process.env.RECOMMENDATION_PORT ? Number(process.env.RECOMMENDATION_PORT) : 5050) {
        super();
        this.host = host;
        this.port = port;
        this.client = null;
        this.pendingRequests = [];
        this.dataBuffer = '';
        // this.connect();
    }

    connect() {
        this.client = new net.Socket();

        this.client.connect(this.port, this.host);

        this.client.on('data', (chunk) => {
            this.dataBuffer += chunk.toString('utf-8');
            this.processBuffer();
        });

        this.client.on('error', (err) => {
            console.error('Recommendation Server Socket Error:', err.message);
            this.handleSocketClose();
        });

        this.client.on('close', () => {
            console.log('Connection to Recommendation Server closed. Reconnecting...');
            this.handleSocketClose();
            // Automatically attempt reconnection after 3 seconds
            setTimeout(() => this.connect(), 3000);
        });
    }

    handleSocketClose() {
        // Reject all outstanding requests pending a response
        while (this.pendingRequests.length > 0) {
            const { reject } = this.pendingRequests.shift();
            reject(new Error('Connection to recommendation server lost.'));
        }
        this.dataBuffer = '';
    }

    processBuffer() {
        // Assuming your C++ server responses terminate with a double newline or single newline
        // Adjust the delimiter according to how your Ex2 server builds its response string
        let newlineIndex;
        while ((newlineIndex = this.dataBuffer.indexOf('\n')) !== -1) {
            const line = this.dataBuffer.substring(0, newlineIndex).trim();
            this.dataBuffer = this.dataBuffer.substring(newlineIndex + 1);

            if (this.pendingRequests.length > 0) {
                const { resolve } = this.pendingRequests.shift();
                resolve(line);
            }
        }
    }

    async sendCommand(command) {
        return new Promise((resolve, reject) => {
            if (!this.client || this.client.destroyed) {
                return reject(new Error('Recommendation client is not connected.'));
            }

            // Queue the promise context to match TCP stream responses sequentially
            this.pendingRequests.push({ resolve, reject });
            this.client.write(`${command}\n`);
        });
    }

    parseRecommendationResponse(rawResponse) {
        // Split space-separated item/product IDs returned from your C++ algorithm structure
        const tokens = rawResponse.split(/\s+/).filter(Boolean);
        
        // If your Ex2 server prefixes responses with a status header (e.g. "200 Ok 4 12 9")
        const status = tokens[0] === '200' || tokens[0] === 'OK' ? 'OK' : 'UNKNOWN';
        const recommendations = tokens
            .map(Number)
            .filter(val => !isNaN(val));

        return {
            status,
            recommendations,
            rawResponse
        };
    }

    // Send that the product viewed
    async sendProductView(userId, productId) {
        const command = `GET, ARGUMENTS: ${userId} ${productId}`;
        const rawResponse = await this.sendCommand(command);
        return this.parseRecommendationResponse(rawResponse);
    }

    // Send that product getted
    async getRecommendations(userId, productId) {
        const command = `GET, ARGUMENTS: ${userId} ${productId}`;
        const rawResponse = await this.sendCommand(command);
        return this.parseRecommendationResponse(rawResponse);
    }

    // Send that the product deleted
    async sendProductDeletion(userId, productId) {
        const command = `DELETE, ARGUMENTS: ${userId} ${productId}`;
        const rawResponse = await this.sendCommand(command);
        return this.parseRecommendationResponse(rawResponse);
    }
}

module.exports = new RecommendationClient();