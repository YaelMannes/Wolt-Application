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
    map<int, set<int>> user_products;

public:
    // Creates a repository that uses the given storage object.
    explicit ProductRepository(IStorage& storage);

    // Loads saved data from storage into memory.
    void load();

    // Adds watched products to a specific user and saves the updated data.
    void add_products(int user_id, const set<int>& product_ids) override;

    // Returns all users and their watched products.
    const map<int, set<int>>& get_all_data() const;

    // Checks whether a user exists in the system.
    bool user_exists(int user_id) const;

    // Checks whether a specific user watched a specific product.
    bool product_watched_by_user(int user_id, int product_id) const;
};

#endif