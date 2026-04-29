#include "AddCommand.h"

using namespace std;

// Store inputs
AddCommand::AddCommand(
    ProductRepository& repository,
    int user_id,
    const set<int>& product_ids
) : repository(repository), user_id(user_id), product_ids(product_ids) {}

void AddCommand::execute() {
    // Add products through repository
    repository.add_products(user_id, product_ids);
}