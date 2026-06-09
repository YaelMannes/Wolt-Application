#include "DeleteCommand.h"

using namespace std;

// Store inputs
DeleteCommand::DeleteCommand(
    ProductRepository& repository,
    IOutputWriter& output_writer,
    IStorage& storage,
    const string& user_id,
    const set<string>& product_ids
) : repository(repository),
    output_writer(output_writer),
    storage(storage),   
    user_id(user_id),
    product_ids(product_ids)
     {
}

void DeleteCommand::execute() {

    // Check if the userId is not exists
    if (!repository.user_exists(user_id)) {
        output_writer.write_line("404 Not Found");
        return;
    }

    // Get all user product data from the repository
    const auto& user_products = repository.get_all_data();

    // Find user iterator in 'user_products'
    auto user_iterator = user_products.find(user_id);

    // Check if the given products belong to the given user
    for (const string& product : product_ids) {
        if (user_iterator == user_products.end() || 
            user_iterator->second.find(product) == user_iterator->second.end()) {

            output_writer.write_line("404 Not Found");
            return;
        }
    }

    // Call repository delete
    repository.delete_products(user_id, product_ids);

    // Save the new data to storage
    storage.save_data(repository.get_all_data());

    // Delete command is valid, products of userId deleted
    output_writer.write_line("204 No Content");
}
