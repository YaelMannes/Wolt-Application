#ifndef ADD_COMMAND_H
#define ADD_COMMAND_H

#include <set>
#include "../interfaces/ICommand.h"
#include "../core/ProductRepository.h"

using namespace std;

class AddCommand : public ICommand {
private:
    ProductRepository& repository;
    int user_id;
    set<int> product_ids;

public:
    // Creates an add command for one user and one or more products.
    AddCommand(
        ProductRepository& repository,
        int user_id,
        const set<int>& product_ids
    );

    // Adds the products to the user through the repository.
    void execute() override;
};

#endif