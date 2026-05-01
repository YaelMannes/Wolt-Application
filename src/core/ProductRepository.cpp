#include "ProductRepository.h"

ProductRepository::ProductRepository(IStorage& s) : storage(s) {}

// Helper function to perform a safe lookup in a map of sets.
static const set<int>& lookup(const map<int, set<int>>& index, int id) {
    // We define a static empty set to return as a safe reference.
    static const set<int> empty_set;
    auto it = index.find(id);
    // Check if the key exists in the map
    if (it != index.end()) {
        return it->second;
    }
    return empty_set;
}

// Checks if a specific user exists in the system
bool ProductRepository::user_exists(int user_id) const {
    return user_products.find(user_id) != user_products.end();
}

// Retrieves all users who have interacted with a specific product.
const set<int>& ProductRepository::get_users_by_product(int product_id) const {
    return lookup(product_to_users, product_id);
}

// Returns a reference to the set of product IDs for a given user.
const set<int>& ProductRepository::get_products_by_user(int user_id) const {
    return lookup(user_products, user_id);
}

// Loads data from storage and synchronizes both indexes.
void ProductRepository::load() {
    user_products = storage.load_data();
    product_to_users.clear();
    // Rebuild the Reverse Index (Product -> Users) for the entire dataset
    for (const auto& [u_id, products] : user_products) {
        for (int p_id : products) {
            product_to_users[p_id].insert(u_id);
        }
    }
}

// Receive a set of product IDs and store them under the correct user.
void ProductRepository::add_products(int user_id, const set<int>& product_ids) {
    for (int p_id : product_ids) {
        // Update the Forward Index (User -> Products)
        user_products[user_id].insert(p_id);
        // Update the Reverse Index (Product -> Users)
        product_to_users[p_id].insert(user_id);
    }
    // Save the storage on the disk to prevent lose of information
    storage.save_data(user_products);
}

// Allows access to the stored data
const map<int, set<int>>& ProductRepository::get_all_data() const {
    return user_products;
}

// Checks if a specific user has watched a specific product.
bool ProductRepository::product_watched_by_user(int user_id, int product_id) const {
    auto it = user_products.find(user_id);
    // If user exists, check their specific set of products
    if (it != user_products.end()) {
        // Search for product_id within the user's set
        return it->second.count(product_id) > 0;
    }
     // User does not exist in the system
    return false;
}