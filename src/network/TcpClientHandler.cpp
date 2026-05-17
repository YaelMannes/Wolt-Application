#include "TcpClientHandler.h"
#include <sys/socket.h>
#include <unistd.h>
#include <iostream>
#include <exception>
#include <algorithm>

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

    char buffer[1024];

    try {
        while (true) {
            std::fill(std::begin(buffer), std::end(buffer), 0);
            
            ssize_t bytes_received = recv(client_socket, buffer, sizeof(buffer) - 1, 0);
            
            if (bytes_received < 0) {
                std::cerr << "[Server] Read error on socket " << client_socket << std::endl;
                break;
            }
            
            if (bytes_received == 0) {

                std::cout << "[Server] Client disconnected gracefully." << std::endl;
                break;
            }
            
            std::string command_str(buffer);
            while (!command_str.empty() && (command_str.back() == '\n' || command_str.back() == '\r')) {
                command_str.pop_back();
            }
            
            if (command_str.empty()) {
                continue;
            }

            std::cout << "[Server] Received command: " << command_str << std::endl;
            
            if (command_str == "exit" || command_str == "EXIT") {
                std::string goodbye = "Goodbye!\n";
                send(client_socket, goodbye.c_str(), goodbye.size(), 0);
                break;
            }
            
            std::string response = "Server received: " + command_str + "\n";
            
            send(client_socket, response.c_str(), response.size(), 0);
        }
    } 
    catch (const std::exception& e) {
        std::cerr << "[Server] Exception in client session: " << e.what() << std::endl;
    } 
    catch (...) {
        std::cerr << "[Server] Unknown exception in client session." << std::endl;
    }

    if (client_socket >= 0) {
        close(client_socket);
        std::cout << "[Server] Client socket " << client_socket << " closed safely." << std::endl;
    }
}
