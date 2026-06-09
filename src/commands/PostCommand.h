#ifndef POST_COMMAND_H
#define POST_COMMAND_H

#include <string>
#include <set>
#include "../interfaces/ICommand.h"
#include "../interfaces/IProductRepository.h"
#include "../interfaces/IStorage.h"
#include "../interfaces/IOutputWriter.h"

using namespace std;

/** 
 * Command responsible for Posting products to a specific user if the given userId is not exist.
 * 
 * This command updates the repository with new products for the given user,
 * and may trigger persistence through the storage mechanism.
 */
class PostCommand : public ICommand {
private:
    IProductRepository& repository;
    string user_id;
    set<string> product_ids;
    IStorage& storage;
    IOutputWriter& output_writer;

public:
    /** 
     * Constructs an PostCommand.
     * 
     * @param repository Reference to the product repository where data is stored.
     * @param user_id The ID of the user to whom the products will be added.
     * @param product_ids A set of product IDs to associate with the user.
     * @param storage Reference to the storage mechanism for saving updates.
     * @param output_writer Reference to the output writer used to print messages.
     */
    PostCommand(
        IProductRepository& repository,
        const string& user_id,
        const set<string>& product_ids, 
        IStorage& storage,
        IOutputWriter& output_writer
    );

    /** 
     * Executes the Post command.
     * 
     * Posts the given products to the specified user in the repository,
     * and ensures the updated data is persisted if needed.
     */
    void execute() override;
};

#endif
