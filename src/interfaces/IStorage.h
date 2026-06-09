#ifndef ISTORAGE_H
#define ISTORAGE_H

#include <map>
#include <set>
#include <string>

class IStorage {
public:
    virtual ~IStorage() = default;

    /** Loads all users and their watched products from storage.
    * @return A map that the key is userId and the value is a set of productIds.
    */
    virtual std::map<std::string, std::set<std::string>> load_data() = 0;

    /** Saves all users and their watched products to storage.
     * @param user_products The map of users to be persisted.
     */ 
    virtual void save_data(const std::map<std::string, std::set<std::string>>& user_products) = 0;
};

#endif
