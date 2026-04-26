#ifndef ISTORAGE_H
#define ISTORAGE_H

#include <map>
#include <set>

using namespace std;

class IStorage {
public:
    virtual ~IStorage() = default;

    // Loads all users and their watched products from storage.
    virtual map<int, set<int>> load_data() = 0;

    // Saves all users and their watched products to storage.
    virtual void save_data(const map<int, set<int>>& user_products) = 0;
};

#endif