#ifndef IPRODUCT_REPOSITORY_H
#define IPRODUCT_REPOSITORY_H

#include <set>

using namespace std;

class IProductRepository {
public:
    virtual ~IProductRepository() = default;

    // Add products to a user
    virtual void add_products(int user_id, const set<int>& product_ids) = 0;
};

#endif