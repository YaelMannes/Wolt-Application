#include "GetCommand.h"

// Initialize the Get command dependencies and arguments.
GetCommand::GetCommand(
    IProductRepository& repository,
    IRecommender& recommender,
    IOutputWriter& output_writer,
    IStorage& storage,
    int user_id,
    int product_id
) : repository(repository),
    recommender(recommender),
    output_writer(output_writer),
    storage(storage),
    user_id(user_id),
    product_id(product_id) {
}

// Executes the Get command.
void GetCommand::execute() {

    // Get all user product data from the repository
    const auto& user_products = repository.get_all_data();

    // Find user iterator in 'user_products'
    auto user_iterator = user_products.find(user_id);

    /** Check if the userId is not exist
    if (!repository.user_exists(user_id)) {
        output_writer.write_line("404 Not Found");
        return;
    } */ 

    // Update data and saving to the storage
    set<int> product_set = {product_id};
    repository.add_products(user_id, product_set);

    // Call the recommender to get a list of recommended products
    vector<int> recommendations = recommender.recommend(
        user_id,
        product_id,
        user_products
    );

    // Build a single output line containing all recommendations
    string line;

    // Append each product to the line with a space separator
    for (int product : recommendations) {
        line += to_string(product) + " ";
    }

    // Remove the trailing space if the line is not empty
    if (!line.empty()) {
        line.pop_back();
    }

    // Get command is valid, print the top N recommended products
    output_writer.write_line("200 Ok\n");

    // Output the final result as a single line
    output_writer.write_line(line);
}
