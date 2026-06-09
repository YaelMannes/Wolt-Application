#ifndef GET_COMMAND_H
#define GET_COMMAND_H

#include <string>
#include "../interfaces/ICommand.h"
#include "../interfaces/IRecommender.h"
#include "../interfaces/IOutputWriter.h"
#include "../core/ProductRepository.h"
#include "../interfaces/IStorage.h"

using namespace std;

/**
 * Command responsible for generating and displaying product recommendations.
 * 
 * This command retrieves user data from the repository, uses the recommender
 * to calculate relevant products, and prints the results using the output writer.
 */
class GetCommand : public ICommand {
private:
    IProductRepository& repository;
    IRecommender& recommender;
    IOutputWriter& output_writer;
    IStorage& storage;
    string user_id;
    string product_id;

public:
    /**
     * Constructs a GetCommand.
     * 
     * @param repository Reference to the product repository containing user data.
     * @param recommender Reference to the recommendation algorithm implementation.
     * @param output_writer Reference to the output writer used to print results.
     * @param storage Reference to the storage mechanism for saving updates.
     * @param user_id The ID of the user receiving recommendations.
     * @param product_id The ID of the product currently being viewed.
     */
    GetCommand(
        IProductRepository& repository,
        IRecommender& recommender,
        IOutputWriter& output_writer,
        IStorage& storage,
        const string& user_id,
        const string& product_id
    );

    /**
     * Executes the Get command.
     * 
     * Retrieves the relevant user data, calculates recommended products
     * using the recommender, and prints them in the required format.
     */
    void execute() override;
};

#endif
