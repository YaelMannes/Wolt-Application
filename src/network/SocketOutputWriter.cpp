#include "SocketOutputWriter.h"

#include <sys/socket.h>
#include <stdexcept>

using namespace std;

// Creates an output writer for a connected client socket.
SocketOutputWriter::SocketOutputWriter(int client_socket)
    : client_socket(client_socket) {
}

// Sends one line through the socket.
void SocketOutputWriter::write_line(const string& line) {
    string message = line + "\n";

    // Send the message to the connected client.
    ssize_t bytes_sent = send(client_socket, message.c_str(), message.size(), 0);

    // An error occurred while writing to the socket.
    if (bytes_sent < 0) {
        throw runtime_error("Failed to write to socket");
    }
}