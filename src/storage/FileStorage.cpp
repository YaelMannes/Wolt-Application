#include "FileStorage.h"
#include <fstream>
#include <sstream>
#include <iostream>

using namespace std;

// Constructor
FileStorage::FileStorage(const string& path) : file_path(path) { }

// Loads userProduct data from a file.
map<string, set<string>> FileStorage::load_data() {
    map<string, set<string>> data;

    // Open input stream for reading
    ifstream file(file_path);

    // Check if file exists
    if (!file.is_open()) {
        return data;
    }

    string line;

    // Read file line by line
    while (getline(file, line)) {
        if (line.empty()) {
            continue;
        }

        string user_id;
        string product_id;
        stringstream stringStream(line);

        // Extract userId and all its productIds
        if (stringStream >> user_id) {
            while (stringStream >> product_id) {
                data[user_id].insert(product_id);
            }
        }
    }

    file.close();
    return data;
}

// Save userProduct data to a file.
void FileStorage::save_data(const map<string, set<string>>& user_products) {

    // Open output stream for writing
    ofstream file(file_path);

    // Check if file exists
    if (!file.is_open()) {
        return;
    }

    // Write to the file each userId and its productIds
    for (const auto& [user_id, products] : user_products) {
        file << user_id;

        // Write the products that belong to userId
        for (const string& product_id : products) {
            file << " " << product_id;
        }

        // Create a new line for each user
        file << "\n";
    }

    file.close();
}
