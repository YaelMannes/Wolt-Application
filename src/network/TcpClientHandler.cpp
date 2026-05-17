#include "TcpClientHandler.h"
#include <sys/socket.h>
#include <unistd.h>
#include <iostream>
#include <exception>

// Constructor
TcpClientHandler::TcpClientHandler(
    ProductRepository& repository,
    IRecommender& recommender,
    IStorage& storage
) : repository(repository), recommender(recommender), storage(storage) {
}

// Handles one client until the client disconnects
void TcpClientHandler::handle_client(int client_socket) {
    std::cout << "[Server] Handling client on socket: " << client_socket << std::endl;

    try {
        // to do 
        std::cout << "[Server] Client communication session started." << std::endl;

    } catch (const std::exception& e) {

        std::cerr << "[Server] Exception caught during client session: " << e.what() << std::endl;
    } catch (...) {
        std::cerr << "[Server] Unknown error caught during client session." << std::endl;
    }

    if (client_socket >= 0) {
        close(client_socket);
        std::cout << "[Server] Client socket " << client_socket << " closed safely. Resource lifecycle ended." << std::endl;
    }
}
