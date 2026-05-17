#include "TcpServer.h"
#include <sys/socket.h>
#include <netinet/in.h>
#include <unistd.h>
#include <iostream>

// Constructor
TcpServer::TcpServer(int port, IClientHandler& client_handler) 
    : port(port), client_handler(client_handler) {
}

// Starts the server and handles one client at a time
void TcpServer::start() {
    // Connection initialization (Server side)
    int server_fd = socket(AF_INET, SOCK_STREAM, 0);
    if (server_fd < 0) {
        std::cerr << "[Server] Error: Failed to create server socket." << std::endl;
        return;
    }

    int opt = 1;
    setsockopt(server_fd, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt));

    sockaddr_in address{};
    address.sin_family = AF_INET;
    address.sin_addr.s_addr = INADDR_ANY; 
    address.sin_addr.s_addr = INADDR_ANY;
    address.sin_port = htons(port);

    //  Bind 
    if (bind(server_fd, (struct sockaddr*)&address, sizeof(address)) < 0) {
        std::cerr << "[Server] Error: Bind failed on port " << port << std::endl;
        close(server_fd);
        return;
    }

    //  Listen
    if (listen(server_fd, 3) < 0) {
        std::cerr << "[Server] Error: Listen failed." << std::endl;
        close(server_fd);
        return;
    }

    std::cout << "[Server] Server started successfully. Listening on port " << port << "..." << std::endl;

    try {
        int addrlen = sizeof(address);
        
        int client_socket = accept(server_fd, (struct sockaddr*)&address, (socklen_t*)&addrlen);
        if (client_socket < 0) {
            std::cerr << "[Server] Error: Accept failed." << std::endl;
        } else {

            client_handler.handle_client(client_socket);
        }
    } catch (...) {
        std::cerr << "[Server] Unexpected error in server loop." << std::endl;
    }

    //א Resource lifecycle management
    close(server_fd);
    std::cout << "[Server] Main server socket closed safely." << std::endl;
}