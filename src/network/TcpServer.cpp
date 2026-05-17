#include "TcpServer.h"

#include <arpa/inet.h>
#include <netinet/in.h>
#include <sys/socket.h>
#include <unistd.h>

#include <iostream>
#include <stdexcept>

using namespace std;

// Creates a TCP server that listens on the given port.
TcpServer::TcpServer(int port, IClientHandler& client_handler)
    : port(port), client_handler(client_handler) {
}

// Starts the server and handles one client at a time.
void TcpServer::start() {
    // Create a TCP socket for the server.
    int server_socket = socket(AF_INET, SOCK_STREAM, 0);

    if (server_socket < 0) {
        throw runtime_error("Failed to create server socket");
    }

    // Configure the server address and port.
    sockaddr_in server_address{};
    server_address.sin_family = AF_INET;
    server_address.sin_addr.s_addr = INADDR_ANY;
    server_address.sin_port = htons(port);

    // Bind the socket to the selected port.
    if (bind(server_socket, (sockaddr*)&server_address, sizeof(server_address)) < 0) {
        close(server_socket);
        throw runtime_error("Failed to bind server socket");
    }

    // Start listening for client connections.
    if (listen(server_socket, 5) < 0) {
        close(server_socket);
        throw runtime_error("Failed to listen on server socket");
    }

    cout << "Server is listening on port " << port << endl;

    // Keep the server running and handle one client at a time.
    while (true) {
        sockaddr_in client_address{};
        socklen_t client_address_size = sizeof(client_address);

        // Wait until a client connects.
        int client_socket = accept(
            server_socket,
            (sockaddr*)&client_address,
            &client_address_size
        );

        if (client_socket < 0) {
            cerr << "Failed to accept client connection" << endl;
            continue;
        }

        try {
            // Pass the connected client to the client handler.
            client_handler.handle_client(client_socket);
        } catch (const exception& e) {
            cerr << "Client error: " << e.what() << endl;
        }

        // Close the client socket after the handler finishes.
        close(client_socket);
    }
}