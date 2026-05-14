#include "PostCommand.h"

using namespace std;

// Store inputs
PostCommand::PostCommand(
    IProductRepository& repository,
    int user_id,
    const set<int>& product_ids,
    IStorage& storage,
    IOutputWriter& output_writer
) : repository(repository),
    user_id(user_id),
    product_ids(product_ids),
    storage(storage),
    output_writer(output_writer) {
}

void PostCommand::execute() {

    // Check if the userId is already exists
    if (repository.user_exists(user_id)) {
        output_writer.write_line("404 Not Found");
        return;
    }

    // Get all user product data from the repository
    const auto& user_products = repository.get_all_data();

    // Check if the given products belong to the given user
    for (int product : product_ids) {
        if (user_products.find(product) == user_products.end()) {
            output_writer.write_line("404 Not Found");
            return;
        }
    }
    
    // Call repository add
    repository.add_products(user_id, product_ids);

    // Save the new data to storage
    storage.save_data(repository.get_all_data());

    // Post command is valid, userId created
    output_writer.write_line("201 Created");
}
