#include "ProductRepository.h"

ProductRepository::ProductRepository(IStorage& s) : storage(s) {}

namespace {
    // Define a global empty set to return as a safe reference.
    const std::set<string> GLOBAL_EMPTY_SET;
}

// Helper function to perform a safe lookup in a map of sets.
static const set<string>& lookup(const map<string, set<string>>& index, const string& id) {
    auto it = index.find(id);

    // Check if the key exists in the map
    if (it != index.end()) {
        return it->second;
    }

    return GLOBAL_EMPTY_SET;
}

// Checks if a specific user exists in the system
bool ProductRepository::user_exists(const string& user_id) const {
    return user_products.find(user_id) != user_products.end();
}

// Retrieves all users who have interacted with a specific product.
const set<string>& ProductRepository::get_users_by_product(const string& product_id) const {
    return lookup(product_to_users, product_id);
}

// Returns a reference to the set of product IDs for a given user.
const set<string>& ProductRepository::get_products_by_user(const string& user_id) const {
    return lookup(user_products, user_id);
}

// Loads data from storage and synchronizes both indexes.
void ProductRepository::load() {
    user_products = storage.load_data();
    product_to_users.clear();

    // Rebuild the Reverse Index (Product -> Users) for the entire dataset
    for (const auto& [u_id, products] : user_products) {
        for (const string& p_id : products) {
            product_to_users[p_id].insert(u_id);
        }
    }
}

// Receive a set of product IDs and store them under the correct user.
void ProductRepository::add_products(const string& user_id, const set<string>& product_ids) {
    for (const string& p_id : product_ids) {

        // Update the Forward Index (User -> Products)
        user_products[user_id].insert(p_id);

        // Update the Reverse Index (Product -> Users)
        product_to_users[p_id].insert(user_id);
    }

    // Save the storage on the disk to prevent lose of information
    storage.save_data(user_products);
}

// Allows access to the stored data
const map<string, set<string>>& ProductRepository::get_all_data() const {
    return user_products;
}

// Delete watched products to a specific user and saves the updated data.
void ProductRepository::delete_products(const string& user_id, const set<string>& product_ids) {
    auto it = user_products.find(user_id);

    // Check if the products were watched by user
    if (it != user_products.end()) {

        // Delete the given products from the given user
        for (const string& p_id : product_ids) {
            // remove from forward index
            it->second.erase(p_id);

            // remove from reverse index
            product_to_users[p_id].erase(user_id);
        }
    }

    // Save the storage on the disk to prevent lose of information
    storage.save_data(user_products);
}

// Checks if a specific user has watched a specific product.
bool ProductRepository::product_watched_by_user(const string& user_id, const string& product_id) const {
    auto it = user_products.find(user_id);

    // If user exists, check their specific set of products
    if (it != user_products.end()) {

        // Search for product_id within the user's set
        return it->second.count(product_id) > 0;
    }

    // User does not exist in the system
    return false;
}
