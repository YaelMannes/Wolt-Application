#ifndef IPRODUCT_REPOSITORY_H
#define IPRODUCT_REPOSITORY_H

#include <set>
#include <map>
#include <string>

using namespace std;

class IProductRepository {
public:
    virtual ~IProductRepository() = default;

    /**
    * Adds watched products to a specific user and saves the updated data.
    * @param user_id: The unique identifier of the user.
    * @param product_ids: A set of product IDs to be added to the user's history.
    */
    virtual void add_products(const string& user_id, const set<string>& product_ids) = 0;

    /**
    * Delete watched products to a specific user and saves the updated data.
    * @param user_id: The unique identifier of the user.
    * @param product_ids: A set of product IDs to be deleted from the user's history.
    */ 
    virtual void delete_products(const string& user_id, const set<string>& product_ids) = 0;

    /**
     * Checks whether a user exists in the system.
     * @param user_id: The unique identifier of the user.
     * @return true if the user exists, false otherwise.
     */
    virtual bool user_exists(const string& user_id) const = 0;

    /**
     * Checks whether a specific user watched a specific product.
     * @param user_id: The unique identifier of the user.
     * @param product_id: The unique identifier of the product.
     * @return true if the interaction exists, false otherwise.
     */
    virtual bool product_watched_by_user(const string& user_id, const string& product_id) const = 0;

    /** Get all users and their products.
     * @return A reference to map that contains all data.
     */
    virtual const map<string, set<string>>& get_all_data() const = 0;
};

#endif
