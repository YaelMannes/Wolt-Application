#include "AddCommand.h"

using namespace std;

// Store inputs
AddCommand::AddCommand(
    IProductRepository& repository,
    int user_id,
    const set<int>& product_ids,
    IStorage& storage
) : repository(repository), user_id(user_id), product_ids(product_ids), storage(storage) {}

void AddCommand::execute() {
    // Call repository add
    repository.add_products(user_id, product_ids);

    // Save the new data to storage
    storage.save_data(repository.get_all_data());
}
