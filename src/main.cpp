#include "core/ProductRepository.h"
#include "core/RecommendationEngine.h"
#include "storage/FileStorage.h"

#include "network/TcpClientHandler.h"
#include "network/TcpServer.h"

#include <iostream>
#include <string>

using namespace std;


int main(int argc, char* argv[]) {
    try {
        if (argc != 2) {
            cerr << "Usage: ./recommendation_system <port>" << endl;
            return 1;
        }

        int port = stoi(argv[1]);

        if (port < 1 || port > 65535) {
            cerr << "Invalid port number" << endl;
            return 1;
        }

        // Initialize storage with file path.
        FileStorage storage("data/data.txt");

        // Inject storage into the repository.
        ProductRepository repository(storage);

        // Initialize the recommendation engine.
        RecommendationEngine recommender;

        // Create a handler for connected clients.
        TcpClientHandler client_handler(repository, recommender, storage);

        // Create and start the TCP server.
        TcpServer server(port, client_handler);
        server.start();

    } catch (const exception& e) {
        cerr << "Fatal error in main: " << e.what() << endl;
        return 1;
    }

    return 0;
}