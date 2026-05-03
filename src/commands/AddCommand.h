#ifndef ADD_COMMAND_H
#define ADD_COMMAND_H

#include <set>
#include "../interfaces/ICommand.h"
#include "../interfaces/IProductRepository.h"
#include "../interfaces/IStorage.h"

using namespace std;

/** 
 * Command responsible for adding products to a specific user.
 * 
 * This command updates the repository with new products for the given user,
 * and may trigger persistence through the storage mechanism.
 */
class AddCommand : public ICommand {
private:
    IProductRepository& repository;
    int user_id;
    set<int> product_ids;
    IStorage& storage;

public:
    /** 
     * Constructs an AddCommand.
     * 
     * @param repository Reference to the product repository where data is stored.
     * @param user_id The ID of the user to whom the products will be added.
     * @param product_ids A set of product IDs to associate with the user.
     * @param storage Reference to the storage mechanism for saving updates.
     */
    AddCommand(
        IProductRepository& repository,
        int user_id,
        const set<int>& product_ids, 
        IStorage& storage
    );

    /** 
     * Executes the add command.
     * 
     * Adds the given products to the specified user in the repository,
     * and ensures the updated data is persisted if needed.
     */
    void execute() override;
};

#endif