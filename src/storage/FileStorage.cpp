#include "FileStorage.h"
#include <fstream>
#include <sstream>
#include <iostream>

using namespace std;

// Constructor
FileStorage::FileStorage(const string& path) : file_path(path) { }

// Loads userProduct data from a file.
map<int, set<int>> FileStorage::load_data() {
    map<int, set<int>> data;

    // Open input stream for reading
    ifstream file(file_path);

    // Check if file exist
    if (!file.is_open()) {
        return data;
    }

    string line;

    // Read file line by line
    while(getline(file, line)) {
        if (line.empty()) {
            continue;
        }

        int user_id, product_id;
        stringstream stringStream(line);

        // Extract userId and all his productIds
        if (stringStream >> user_id) {
            while(stringStream >> product_id) {
                data[user_id].insert(product_id);
            }
        }
    }

    file.close();
    return data;
}

// Save userProduct data to a file.
void FileStorage::save_data(const map<int, set<int>>& user_products) {

    // Open ouyput stream for writing
    ofstream file(file_path, ios::app);

    // Check if file exist
    if (!file.is_open()) {
        return;
    }

    // Write to the file each userId and his productIds
    for (const auto& [user_id, products] : user_products) {
        file << user_id;

        // Write the products that belong to userId
        for (int product_id : products) {
            file << " " << product_id;
        }

        // Create a new line for each user
        file << "\n";
    }

    file.close();
}
