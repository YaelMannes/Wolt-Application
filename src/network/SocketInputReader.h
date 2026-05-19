#ifndef SOCKET_INPUT_READER_H
#define SOCKET_INPUT_READER_H

#include "../interfaces/IInputReader.h"
#include <string>

using namespace std;

class SocketInputReader : public IInputReader {
private:
    int client_socket;

public:
    /**
     * Creates an input reader for a connected client socket.
     *
     * @param client_socket the socket descriptor of the connected client
     */
    SocketInputReader(int client_socket);

    /**
     * Reads one line from the socket.
     *
     * @return the line that was read from the socket
     */
    string read_line() override;
};

#endif