#include "TcpClientHandler.h"
#include "SocketInputReader.h"
#include "SocketOutputWriter.h"
#include "../core/Application.h"
#include "../core/CommandParser.h"

#include <iostream>
#include <exception>

using namespace std;

// Constructor - initializes the handler with references to system services.
TcpClientHandler::TcpClientHandler(
    ProductRepository& repository,
    IRecommender& recommender,
    IStorage& storage
) : repository(repository), recommender(recommender), storage(storage) {
}

// Handles one connected client.
void TcpClientHandler::handle_client(int client_socket) {
    cout << "[Server] Handling client on socket: " << client_socket << endl;

    try {
        SocketInputReader input_reader(client_socket);
        SocketOutputWriter output_writer(client_socket);

        CommandParser command_parser(
            repository,
            recommender,
            output_writer,
            storage
        );

        Application app(
            input_reader,
            command_parser,
            repository
        );

        app.run();
    } catch (const exception& e) {
        cerr << "[Server] Client session ended: " << e.what() << endl;
    }
}