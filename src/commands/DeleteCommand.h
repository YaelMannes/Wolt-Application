#ifndef DELETE_COMMAND_H
#define DELETE_COMMAND_H

#include "../interfaces/ICommand.h"
#include "../interfaces/IOutputWriter.h"
#include "../core/ProductRepository.h"
#include <set>

using namespace std;

class DeleteCommand : public ICommand {
private:
    ProductRepository& repository;
    IOutputWriter& output_writer;
    int user_id;
    set<int> product_ids;

public:
    // Creates a DELETE command for removing products from a user.
    DeleteCommand(
        ProductRepository& repository,
        IOutputWriter& output_writer,
        int user_id,
        const set<int>& product_ids
    );

    // Executes the DELETE command.
    void execute() override;
};

#endif
