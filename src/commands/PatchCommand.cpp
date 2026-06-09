#include "PatchCommand.h"

using namespace std;

// Store inputs
PatchCommand::PatchCommand(
    IProductRepository& repository,
    const string& user_id,
    const set<string>& product_ids,
    IStorage& storage,
    IOutputWriter& output_writer
) : repository(repository),
    user_id(user_id),
    product_ids(product_ids),
    storage(storage),
    output_writer(output_writer) {
}

void PatchCommand::execute() {

    // Check if the userId is not exists
    if (!repository.user_exists(user_id)) {
        output_writer.write_line("404 Not Found");
        return;
    }
    
    // Call repository add
    repository.add_products(user_id, product_ids);

    // Save the new data to storage
    storage.save_data(repository.get_all_data());

    // Patch command is valid, products added to userId
    output_writer.write_line("204 No Content");
}
