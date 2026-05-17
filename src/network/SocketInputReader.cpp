#include "SocketInputReader.h"

#include <sys/socket.h>
#include <stdexcept>

using namespace std;

// Creates an input reader for a connected client socket.
SocketInputReader::SocketInputReader(int client_socket)
    : client_socket(client_socket) {
}

// Reads one line from the socket.
string SocketInputReader::read_line() {
    string line;
    char ch;

    // Read characters until the end of the line.
    while (true) {
        ssize_t bytes_read = recv(client_socket, &ch, 1, 0);

        // The client closed the connection.
        if (bytes_read == 0) {
            throw runtime_error("Client disconnected");
        }

        // An error occurred while reading from the socket.
        if (bytes_read < 0) {
            throw runtime_error("Failed to read from socket");
        }

        // Stop reading when a newline is received.
        if (ch == '\n') {
            break;
        }

        // Ignore carriage return characters.
        if (ch != '\r') {
            line += ch;
        }
    }

    return line;
}