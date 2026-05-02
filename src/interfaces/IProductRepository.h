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

    /** Get all users and their products.
     * @return A reference to map that contains all data.
     */
    virtual const map<int, set<int>>& get_all_data() const = 0;
};

#endif