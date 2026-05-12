#ifndef SOCKET_OUTPUT_WRITER_H
#define SOCKET_OUTPUT_WRITER_H

#include "../interfaces/IOutputWriter.h"
#include <string>

using namespace std;

class SocketOutputWriter : public IOutputWriter {
private:
    int client_socket;

public:
    // Creates an output writer for a connected client socket.
    SocketOutputWriter(int client_socket);

    // Sends one line through the socket.
    void write_line(const string& line) override;
};

#endif