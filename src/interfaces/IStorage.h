#ifndef ISTORAGE_H
#define ISTORAGE_H

#include <map>
#include <set>

class IStorage {
public:
    virtual ~IStorage() = default;

    // Loads all users and their watched products from storage.
    virtual std::map<int, std::set<int>> load_data() = 0;

    // Saves all users and their watched products to storage.
    virtual void save_data(const std::map<int, std::set<int>>& user_products) = 0;
};



#endif