#ifndef SOCKET_OUTPUT_WRITER_H
#define SOCKET_OUTPUT_WRITER_H

#include "../interfaces/IOutputWriter.h"
#include <string>

using namespace std;

class SocketOutputWriter : public IOutputWriter {
private:
    int client_socket;

public:
    /**
     * Creates an output writer for a connected client socket.
     *
     * @param client_socket the socket descriptor of the connected client
     */
    SocketOutputWriter(int client_socket);

    /**
     * Sends one line through the socket.
     *
     * @param line the line to send through the socket
     */
    void write_line(const string& line) override;
};

#endif