#include <gtest/gtest.h>
#include "../src/commands/DeleteCommand.h"
#include "../src/core/ProductRepository.h"
#include "../src/interfaces/IStorage.h"
#include "../src/interfaces/IOutputWriter.h"
#include <memory>
#include <set>
#include <map>
#include <vector>
#include <string>

using namespace std;

// Fake Storage
class DeleteFakeStorage : public IStorage {
public:
    bool save_called = false;
    virtual ~DeleteFakeStorage() = default;

    void save_data(const map<int, set<int>>& data) override {
        save_called = true;
    }
    
    map<int, set<int>> load_data() override { 
        return {}; 
    }
};

// Fake Repository
class DeleteFakeRepo : public ProductRepository {
public:
    bool user_exist = true;
    bool delete_called = false;
    int deleted_user_id = -1;
    set<int> deleted_product_ids;
    map<int, set<int>> data;

    explicit DeleteFakeRepo(IStorage& storage) : ProductRepository(storage) {}

    virtual ~DeleteFakeRepo() = default;

    bool user_exists(int user_id) const override { 
        return user_exist; 
    }

    const map<int, set<int>>& get_all_data() const override { 
        return data; 
    }

    void delete_products(int user_id, const set<int>& product_ids) override {
        delete_called = true;
        deleted_user_id = user_id;
        deleted_product_ids = product_ids;
        
        // Delete from data
        for (int product_id : product_ids) {
            data[user_id].erase(product_id);
        }
    }
};

// Fake Writer
class DeleteFakeWriter : public IOutputWriter {
public:
    vector<string> messages;
    virtual ~DeleteFakeWriter() = default;

    void write_line(const string& msg) override { 
        messages.push_back(msg); 
    }
};

// Test 1 = Valid delete removes products, return '204 No Content'
TEST(DeleteCommandTest, ValidDeleteRemovesProducts204) {

    // Setup test environment
    DeleteFakeStorage storage;
    DeleteFakeRepo repo(storage);
    DeleteFakeWriter writer;

    int target_user = 1;
    set<int> products_to_delete = {101, 102};

    repo.user_exist = true;
    repo.data[target_user] = {101, 102, 103}; 

    // Execute command
    DeleteCommand command(repo, writer, storage, target_user, products_to_delete);
    command.execute();

    // Verify outcomes
    ASSERT_FALSE(writer.messages.empty());
    EXPECT_EQ(writer.messages[0], "204 No Content");
    EXPECT_TRUE(repo.delete_called);
    EXPECT_EQ(repo.deleted_user_id, target_user);
    EXPECT_EQ(repo.deleted_product_ids, products_to_delete);
    EXPECT_TRUE(storage.save_called);
}

// Test 2 - User not found, return '404 Not Found'
TEST(DeleteCommandTest, UserNotFound404) {

    // Setup test environment
    DeleteFakeStorage storage;
    DeleteFakeRepo repo(storage);
    DeleteFakeWriter writer;

    repo.user_exist = false;

    // Execute command
    DeleteCommand command(repo, writer, storage, 1, {101});
    command.execute();

    // Verify outcomes
    ASSERT_FALSE(writer.messages.empty());
    EXPECT_EQ(writer.messages[0], "404 Not Found");
    EXPECT_FALSE(repo.delete_called);
    EXPECT_FALSE(storage.save_called);
}

// Test 3 - Product not belong to user, return '404 Not Found'
TEST(DeleteCommandTest, ProductNotBelongToUser404) {

    // Setup test environment
    DeleteFakeStorage storage;
    DeleteFakeRepo repo(storage);
    DeleteFakeWriter writer;

    int target_user = 1;
    repo.user_exist = true;
    
    repo.data[target_user] = {101}; 

    // Execute command
    DeleteCommand command(repo, writer, storage, target_user, {101, 102});
    command.execute();

    // Verify outcomes
    ASSERT_FALSE(writer.messages.empty());
    EXPECT_EQ(writer.messages[0], "404 Not Found");
    EXPECT_FALSE(repo.delete_called);
    EXPECT_FALSE(storage.save_called);
}
