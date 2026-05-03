#ifndef RECOMMEND_COMMAND_H
#define RECOMMEND_COMMAND_H

#include "../interfaces/ICommand.h"
#include "../interfaces/IRecommender.h"
#include "../interfaces/IOutputWriter.h"
#include "../core/ProductRepository.h"

using namespace std;

/**
 * Command responsible for generating and displaying product recommendations.
 * 
 * This command retrieves user data from the repository, uses the recommender
 * to calculate relevant products, and prints the results using the output writer.
 */
class RecommendCommand : public ICommand {
private:
    ProductRepository& repository;
    IRecommender& recommender;
    IOutputWriter& output_writer;
    int user_id;
    int product_id;

public:
    /**
     * Constructs a RecommendCommand.
     * 
     * @param repository Reference to the product repository containing user data.
     * @param recommender Reference to the recommendation algorithm implementation.
     * @param output_writer Reference to the output writer used to print results.
     * @param user_id The ID of the user receiving recommendations.
     * @param product_id The ID of the product currently being viewed.
     */
    RecommendCommand(
        ProductRepository& repository,
        IRecommender& recommender,
        IOutputWriter& output_writer,
        int user_id,
        int product_id
    );

    /**
     * Executes the recommend command.
     * 
     * Retrieves the relevant user data, calculates recommended products
     * using the recommender, and prints them in the required format.
     */
    void execute() override;
};

#endif