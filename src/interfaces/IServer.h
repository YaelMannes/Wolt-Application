#ifndef ISERVER_H
#define ISERVER_H

class IServer {
public:
    virtual ~IServer() = default;

    /**
     * Starts the server.
     */
    virtual void start() = 0;
};

#endif