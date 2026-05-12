#ifndef IPRODUCT_REPOSITORY_H
#define IPRODUCT_REPOSITORY_H

#include <set>
#include <map>

using namespace std;

class IProductRepository {
public:
    virtual ~IProductRepository() = default;

    // Add products to a user
    virtual void add_products(int user_id, const set<int>& product_ids) = 0;

    virtual bool update_products(int user_id, const set<int>& product_ids) = 0;

    virtual bool delete_products(int user_id, const set<int>& product_ids) = 0;

    virtual bool user_exists(int user_id) const = 0;

    virtual bool product_watched_by_user(int user_id, int product_id) const = 0;

    /** Get all users and their products.
     * @return A reference to map that contains all data.
     */
    virtual const map<int, set<int>>& get_all_data() const = 0;
};

#endif