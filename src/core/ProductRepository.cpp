#include "ProductRepository.h"

using namespace std;

// Initialize storage dependency
ProductRepository::ProductRepository(IStorage& storage)
    : storage(storage) {}

void ProductRepository::load() {
    // Load saved data
    user_products = storage.load_data();
}

void ProductRepository::add_products(int user_id, const set<int>& product_ids) {
    // Add products to user
    for (int product_id : product_ids) {
        user_products[user_id].insert(product_id);
    }

    storage.save_data(user_products);
}

const map<int, set<int>>& ProductRepository::get_all_data() const {
    // Return current data
    return user_products;
}

bool ProductRepository::user_exists(int user_id) const {
    // Check if user exists
    return user_products.find(user_id) != user_products.end();
}

bool ProductRepository::product_watched_by_user(int user_id, int product_id) const {
    // Check if product exists for user
    auto user = user_products.find(user_id);

    if (user == user_products.end()) {
        return false;
    }

    return user->second.count(product_id) > 0;
}