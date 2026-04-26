#ifndef RECOMMEND_COMMAND_H
#define RECOMMEND_COMMAND_H

#include "../interfaces/ICommand.h"
#include "../interfaces/IRecommender.h"
#include "../interfaces/IOutputWriter.h"
#include "../core/ProductRepository.h"

using namespace std;

class RecommendCommand : public ICommand {
private:
    ProductRepository& repository;
    IRecommender& recommender;
    IOutputWriter& output_writer;
    int user_id;
    int product_id;

public:
    // Creates a recommend command for a user and a product.
    RecommendCommand(
        ProductRepository& repository,
        IRecommender& recommender,
        IOutputWriter& output_writer,
        int user_id,
        int product_id
    );

    // Calculates recommendations and prints them.
    void execute() override;
};

#endif