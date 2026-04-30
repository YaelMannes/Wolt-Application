#include "RecommendCommand.h"

// Initializes the recommend command dependencies and arguments.
RecommendCommand::RecommendCommand(
    ProductRepository& repository,
    IRecommender& recommender,
    IOutputWriter& output_writer,
    int user_id,
    int product_id
) : repository(repository),
    recommender(recommender),
    output_writer(output_writer),
    user_id(user_id),
    product_id(product_id) {
}

// Executes the recommend command.
void RecommendCommand::execute() {
    // Get all user-product data from the repository (no copy, just reference)
    const auto& user_products = repository.get_all_data();

    // Call the recommender to get a list of recommended product IDs
    vector<int> recommendations = recommender.recommend(
        user_id,
        product_id,
        user_products
    );

    // Build a single output line containing all recommendations
    string line;

    // Append each product ID to the line with a space separator
    for (int product : recommendations) {
        line += to_string(product) + " ";
    }

    // Remove the trailing space if the line is not empty
    if (!line.empty()) {
        line.pop_back();
    }

    // Output the final result as a single line
    output_writer.write_line(line);
}