#ifndef PRODUCT_REPOSITORY_H
#define PRODUCT_REPOSITORY_H

#include <map>
#include <set>
#include "../interfaces/IStorage.h"
#include "../interfaces/IProductRepository.h"

using namespace std;

class ProductRepository : public IProductRepository {
private:
    IStorage& storage;
    // Maps User ID -> Set of watched products
    map<int, set<int>> user_products;
    // Reverse Index: Maps Product ID -> Set of users who watched it
    // Used to optimize recommendation similarity calculations
    map<int, set<int>> product_to_users;

public:
    /**
    * Creates a repository that uses the given storage object.
    * @param storage Reference to an IStorage implementation
    */ 
    explicit ProductRepository(IStorage& storage);

    // Loads saved data from storage into memory.
    void load();

    /**
    * Adds watched products to a specific user and saves the updated data.
    * @param user_id: The unique identifier of the user.
    * @param product_ids: A set of product IDs to be added to the user's history.
    */ 
    void add_products(int user_id, const set<int>& product_ids) override;

    /**
    * Delete watched products to a specific user and saves the updated data.
    * @param user_id: The unique identifier of the user.
    * @param product_ids: A set of product IDs to be deleted from the user's history.
    */ 
    void delete_products(int user_id, const set<int>& product_ids) override;

    /**
     * Returns all users who watched a specific product
     * @param product_id: The unique identifier of the product.
     * @return A constant reference to the set of user IDs.
     */
    const set<int>& get_users_by_product(int product_id) const;

    /**
     * Returns all products that belongs to a user
     * @param user_id: The unique identifier of the user.
     * @return A constant reference to the set of product IDs.
     */
    const set<int>& get_products_by_user(int user_id) const;

    /** Get all users and their products.
     * @return A reference to map that contains all data.
     */
    const map<int, set<int>>& get_all_data() const override;

    /**
     * Checks whether a user exists in the system.
     * @param user_id: The unique identifier of the user.
     * @return true if the user exists, false otherwise.
     */
    bool user_exists(int user_id) const override;

    /**
     * Checks whether a specific user watched a specific product.
     * @param user_id: The unique identifier of the user.
     * @param product_id: The unique identifier of the product.
     * @return true if the interaction exists, false otherwise.
     */
    bool product_watched_by_user(int user_id, int product_id) const override;
};

#endif
