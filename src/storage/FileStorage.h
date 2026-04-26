#ifndef FILE_STORAGE_H
#define FILE_STORAGE_H

#include <string>
#include "../interfaces/IStorage.h"

using namespace std;

class FileStorage : public IStorage {
private:
    string file_path;

public:
    // Creates file storage that reads and writes to the given file path.
    explicit FileStorage(const string& file_path);

    // Loads user-product data from a file.
    map<int, set<int>> load_data() override;

    // Saves user-product data to a file.
    void save_data(const map<int, set<int>>& user_products) override;
};

#endif