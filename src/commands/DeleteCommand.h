#ifndef DELETE_COMMAND_H
#define DELETE_COMMAND_H

#include <string>
#include "../interfaces/ICommand.h"
#include "../interfaces/IOutputWriter.h"
#include "../core/ProductRepository.h"
#include "../interfaces/IStorage.h"
#include <set>

using namespace std;

/** 
 * Command responsible for deleting a user and all their associated data if the given userId exists in the system.
 * 
 * This command removes the user's products from the repository and 
 * ensures the changes are persisted through the storage mechanism.
 */
class DeleteCommand : public ICommand {
private:
    ProductRepository& repository;
    IOutputWriter& output_writer;
    IStorage& storage;
    string user_id;
    set<string> product_ids;

public:

    /** 
     * Constructs an DeleteCommand.
     * 
     * @param repository Reference to the product repository where data is stored.
     * @param output_writer Reference to the output writer used to print messages.
     * @param storage Reference to the storage mechanism for saving updates.
     * @param user_id The ID of the user to whom the products will be added.
     * @param product_ids A set of product IDs to associate with the user.
     */
    DeleteCommand(
        ProductRepository& repository,
        IOutputWriter& output_writer,
        IStorage& storage,
        const string& user_id,
        const set<string>& product_ids
    );

    /** 
     * Executes the Delete command.
     * 
     * Delete the given products to the specified user in the repository,
     * and ensures the updated data is persisted if needed.
     */
    void execute() override;
};

#endif
