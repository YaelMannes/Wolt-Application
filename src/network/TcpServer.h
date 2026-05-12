#ifndef TCP_SERVER_H
#define TCP_SERVER_H

#include "../interfaces/IServer.h"
#include "../interfaces/IClientHandler.h"

class TcpServer : public IServer {
private:
    int port;
    IClientHandler& client_handler;

public:
    // Creates a TCP server that listens on the given port.
    TcpServer(int port, IClientHandler& client_handler);

    // Starts the server and handles one client at a time.
    void start() override;
};

#endif