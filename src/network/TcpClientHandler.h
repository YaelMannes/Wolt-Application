#ifndef TCP_CLIENT_HANDLER_H
#define TCP_CLIENT_HANDLER_H

#include "../interfaces/IClientHandler.h"
#include "../interfaces/IRecommender.h"
#include "../interfaces/IStorage.h"
#include "../core/ProductRepository.h"

class TcpClientHandler : public IClientHandler {
private:
    ProductRepository& repository;
    IRecommender& recommender;
    IStorage& storage;

public:
    // Creates a handler for one connected client.
    TcpClientHandler(
        ProductRepository& repository,
        IRecommender& recommender,
        IStorage& storage
    );

    // Handles one client until the client disconnects.
    void handle_client(int client_socket) override;
};

#endif