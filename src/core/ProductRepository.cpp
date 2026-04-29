#include "ProductRepository.h"

ProductRepository::ProductRepository(IStorage& s) : storage(s) {}

// Receive a set of product IDs and store them under the correct user.
void ProductRepository::add_products(int user_id, const set<int>& product_ids) {
    for (int p_id : product_ids) {
        user_products[user_id].insert(p_id);
    }
}

// Returns a reference to the set of product IDs for a given user.
const set<int>& ProductRepository::get_products_by_user(int user_id) const {
    // We define a static empty set to return as a safe reference.
    // This prevents returning a reference to a temporary object, which would cause a crash.
    static const set<int> empty_set;

    auto it = user_products.find(user_id);
     // User found, return their specific set
    if (it != user_products.end()) {
        return it->second;
    }
     // User not found, return the safe empty set
    return empty_set;
}

// Allows access to the stored data
const map<int, set<int>>& ProductRepository::get_all_data() const {
    return user_products;
}

// Checks if a specific user has watched a specific product.
bool ProductRepository::product_watched_by_user(int user_id, int product_id) const {
    auto it = user_products.find(user_id);
    if (it != user_products.end()) {
        // Search for product_id within the user's set
        return it->second.count(product_id) > 0;
    }
     // User does not exist in the system
    return false;
}