#include "TcpClientHandler.h"
#include <sys/socket.h>
#include <unistd.h>
#include <iostream>
#include <exception>
#include <algorithm>

// Constructor- initializes the handler with references to dependency injection services
TcpClientHandler::TcpClientHandler(
    ProductRepository& repository,
    IRecommender& recommender,
    IStorage& storage
) : repository(repository), recommender(recommender), storage(storage) {
}

// Handles one client until the client disconnects
void TcpClientHandler::handle_client(int client_socket) {
    std::cout << "[Server] Handling client on socket: " << client_socket << std::endl;

    // Buffer to temporarily hold incoming binary/text data from the network
    char buffer[1024];

    try {
        // Continuous server loop to read and process incoming client commands
        while (true) {
            // Clear the buffer entirely to prevent data leakage from previous iterations
            std::fill(std::begin(buffer), std::end(buffer), 0);
            
            // Read data from the network socket into the buffer
            ssize_t bytes_received = recv(client_socket, buffer, sizeof(buffer) - 1, 0);
            
            // Validate the result of the recv operation
            if (bytes_received < 0) {
                std::cerr << "[Server] Read error on socket " << client_socket << std::endl;
                // Break the session loop to trigger cleanup
                break;
            }
            // Check for a graceful shutdown
            if (bytes_received == 0) {
                std::cout << "[Server] Client disconnected gracefully." << std::endl;
                break;
            }
            
            // Convert the buffer into a standard C++ string for parsing
            std::string command_str(buffer);

            // Clean up trailing protocol delimiters
            while (!command_str.empty() && (command_str.back() == '\n' || command_str.back() == '\r')) {
                command_str.pop_back();
            }
            
            // If the message contained only delimiters, skip further processing
            if (command_str.empty()) {
                continue;
            }

            std::cout << "[Server] Received command: " << command_str << std::endl;
            
            // Evaluate if the client requested an exit sequence
            if (command_str == "exit" || command_str == "EXIT") {
                std::string goodbye = "Goodbye!\n";
                // Transmit acknowledgment before closing the session
                send(client_socket, goodbye.c_str(), goodbye.size(), 0);
                break;
            }
            
            std::string response = "Server received: " + command_str + "\n";
            
            send(client_socket, response.c_str(), response.size(), 0);
        }
    } 
    // Prevent client session failures from crashing the entire server
    catch (const std::exception& e) {
        std::cerr << "[Server] Exception in client session: " << e.what() << std::endl;
    } 
    catch (...) {
        std::cerr << "[Server] Unknown exception in client session." << std::endl;
    }
    // Guarantee the file descriptor is released safely
    if (client_socket >= 0) {
        close(client_socket);
        std::cout << "[Server] Client socket " << client_socket << " closed safely." << std::endl;
    }
}
