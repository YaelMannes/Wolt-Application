#ifndef PATCH_COMMAND_H
#define PATCH_COMMAND_H

#include "../interfaces/ICommand.h"
#include "../interfaces/IOutputWriter.h"
#include "../core/ProductRepository.h"
#include <set>

using namespace std;

class PatchCommand : public ICommand {
private:
    ProductRepository& repository;
    IOutputWriter& output_writer;
    int user_id;
    set<int> product_ids;

public:
    // Creates a PATCH command for updating an existing user.
    PatchCommand(
        ProductRepository& repository,
        IOutputWriter& output_writer,
        int user_id,
        const set<int>& product_ids
    );

    // Executes the PATCH command.
    void execute() override;
};

#endif
