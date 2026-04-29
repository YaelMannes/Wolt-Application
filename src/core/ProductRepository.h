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
    // Creates a repository that uses the given storage object.
    explicit ProductRepository(IStorage& storage);

    // Loads saved data from storage into memory.
    void load();

    // Adds watched products to a specific user and saves the updated data.
    void add_products(int user_id, const set<int>& product_ids) override;

    // Returns all users who watched a specific product
    const set<int>& get_users_by_product(int product_id) const;

    // Returns all products that belongs to a user
    const set<int>& get_products_by_user(int product_id) const;

    // Returns all users and their watched products.
    const map<int, set<int>>& get_all_data() const;

    // Checks whether a user exists in the system.
    bool user_exists(int user_id) const;

    // Checks whether a specific user watched a specific product.
    bool product_watched_by_user(int user_id, int product_id) const;
};

#endif