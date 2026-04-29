#include "ProductRepository.h"

// Constructor - מקבל את ה-Storage ומאתחל את ה-Reference
ProductRepository::ProductRepository(IStorage& s) : storage(s) {}

// Receive a set of product IDs and store them under the correct user.
void ProductRepository::add_products(int user_id, const set<int>& product_ids) {
    for (int p_id : product_ids) {
        user_products[user_id].insert(p_id);
    }
}

// Allows access to the stored data
const map<int, set<int>>& ProductRepository::get_all_data() const {
    return user_products;
}

