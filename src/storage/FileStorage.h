#ifndef FILE_STORAGE_H
#define FILE_STORAGE_H

#include <string>
#include "../interfaces/IStorage.h"

using namespace std;

class FileStorage : public IStorage {
private:
    string file_path;

public:
    /** Constructor - Creates file storage that reads and writes to the given file path.
     * @param file_path The path to the storage file.
     */
    explicit FileStorage(const string& file_path);

    /** Loads userProduct data from a file.
    * @return A map that the key is userId and the value is a set of productIds.
    */
    map<string, set<string>> load_data() override;

     /** Save userProduct data to a file.
     * @param user_products The map of users to be persisted.
     */ 
    void save_data(const map<string, set<string>>& user_products) override;
};

#endif