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
    map<int, set<int>> data = {{1, {101, 102}}, {2, {103}}};

    // Save data in storage
    storage.save_data(data);

    // Load data from storage
    map<int, set<int>> loadedData = storage.load_data();

    // Verify data
    EXPECT_EQ(loadedData.size(), 2);
    EXPECT_EQ(loadedData[1], data[1]);
    EXPECT_EQ(loadedData[2], data[2]);
}

// 2. Verify that data exist when new storage object is created.
TEST(FileStorageTest, DataExistAfterRestart) {
    string test_path = "data/data_test.txt";
    CleanFile(test_path);

    FileStorage storage(test_path);

    // Initialize data
    map<int, set<int>> data = {{1, {101, 102}}};

    // Save data
    FileStorage storage1(test_path);
    storage1.save_data(data);

    // Create new instance and load data from storage
    FileStorage storage2(test_path);
    auto loadedData = storage2.load_data();
    
    // Verify data
    EXPECT_EQ(loadedData[1].count(101), 1);
    EXPECT_EQ(loadedData[1].size(), 2);
}
