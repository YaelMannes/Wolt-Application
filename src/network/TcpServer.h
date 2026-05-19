#ifndef TCP_SERVER_H
#define TCP_SERVER_H

#include "../interfaces/IServer.h"
#include "../interfaces/IClientHandler.h"

class TcpServer : public IServer {
private:
    int port;
    IClientHandler& client_handler;

public:
    /**
     * Creates a TCP server that listens on the given port.
     *
     * @param port the port number the server will listen on
     * @param client_handler the handler responsible for handling connected clients
     */
    TcpServer(int port, IClientHandler& client_handler);

    /**
     * Starts the server and handles one client at a time.
     */
    void start() override;
};

#endif