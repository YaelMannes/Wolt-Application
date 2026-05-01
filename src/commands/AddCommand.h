#ifndef ADD_COMMAND_H
#define ADD_COMMAND_H

#include <set>
#include "../interfaces/ICommand.h"
#include "../interfaces/IProductRepository.h"
#include "../interfaces/IStorage.h"

using namespace std;

class AddCommand : public ICommand {
private:
    IProductRepository& repository;
    int user_id;
    set<int> product_ids;
    IStorage& storage;

public:
    // Create add command
    AddCommand(
        IProductRepository& repository,
        int user_id,
        const set<int>& product_ids, 
        IStorage& storage
    );

    // Execute add command
    void execute() override;
};

#endif