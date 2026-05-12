#ifndef ICLIENT_HANDLER_H
#define ICLIENT_HANDLER_H

class IClientHandler {
public:
    virtual ~IClientHandler() = default;

    // Handles communication with one connected client.
    virtual void handle_client(int client_socket) = 0;
};

#endif