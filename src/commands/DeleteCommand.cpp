#include "DeleteCommand.h"

using namespace std;

// Store inputs
DeleteCommand::DeleteCommand(
    ProductRepository& repository,
    IOutputWriter& output_writer,
    IStorage& storage,
    int user_id,
    const set<int>& product_ids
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
        output_writer.write_line("404 Not Found\n");
        return;
    }
    
    // Call repository delete
    repository.delete_products(user_id, product_ids);

    // Save the new data to storage
    storage.save_data(repository.get_all_data());

    // Delete command is valid, products of userId deleted
    output_writer.write_line("204 No Content\n");
}
