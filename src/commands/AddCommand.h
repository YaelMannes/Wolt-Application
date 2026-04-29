#ifndef ADD_COMMAND_H
#define ADD_COMMAND_H

#include <set>
#include "../interfaces/ICommand.h"
#include "../interfaces/IProductRepository.h"

using namespace std;

class AddCommand : public ICommand {
private:
    IProductRepository& repository;
    int user_id;
    set<int> product_ids;

public:
    // Create add command
    AddCommand(
        IProductRepository& repository,
        int user_id,
        const set<int>& product_ids
    );

    // Execute add command
    void execute() override;
};

#endif