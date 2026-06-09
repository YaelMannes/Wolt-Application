#include <gtest/gtest.h>
#include <filesystem>
#include <fstream>
#include "../src/storage/FileStorage.h"

using namespace std;

// Helper to clean test files
void CleanFile(const string& path) {
    if (filesystem::exists(path)) {
        filesystem::remove(path);
    }
}

// 1. Verify that data remains after write and read.
TEST(FileStorageTest, SaveAndLoad) {
    string test_path = "data/data_test.txt";
    CleanFile(test_path);

    FileStorage storage(test_path);

    // Initialize data
    map<string, set<string>> data = {{"u1", {"p101", "p102"}}, {"u2", {"p103"}}};

    // Save data in storage
    storage.save_data(data);

    // Load data from storage
    map<string, set<string>> loadedData = storage.load_data();

    // Verify data
    EXPECT_EQ(loadedData.size(), 2);
    EXPECT_EQ(loadedData["u1"], data["u1"]);
    EXPECT_EQ(loadedData["u2"], data["u2"]);
}

// 2. Verify that data exist when new storage object is created.
TEST(FileStorageTest, DataExistAfterRestart) {
    string test_path = "data/data_test.txt";
    CleanFile(test_path);

    FileStorage storage(test_path);

    // Initialize data
    map<string, set<string>> data = {{"u1", {"p101", "p102"}}};

    // Save data
    FileStorage storage1(test_path);
    storage1.save_data(data);

    // Create new instance and load data from storage
    FileStorage storage2(test_path);
    auto loadedData = storage2.load_data();
    
    // Verify data
    EXPECT_EQ(loadedData["u1"].count("p101"), 1);
    EXPECT_EQ(loadedData["u1"].size(), 2);
}
