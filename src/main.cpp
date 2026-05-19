#include "core/ProductRepository.h"
#include "core/RecommendationEngine.h"
#include "storage/FileStorage.h"

#include "network/TcpClientHandler.h"
#include "network/TcpServer.h"

#include <iostream>

using namespace std;

int main() {
    try {

        // Initialize storage with file path.
        FileStorage storage("data/data.txt");

        // Inject storage into the repository.
        ProductRepository repository(storage);


        // Initialize the recommendation engine.
        RecommendationEngine recommender;

        // Create a handler for connected clients.
        TcpClientHandler client_handler(
            repository,
            recommender,
            storage
        );

        // Create and start the TCP server.
        TcpServer server(6666, client_handler);
        server.start();

    } catch (const std::exception& e) {
        std::cerr << "error in main: " << e.what() << std::endl;
        return 1;
    }

    return 0;
}