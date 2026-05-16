#include <gtest/gtest.h>
#include "../src/commands/PostCommand.h"
#include "../src/interfaces/IProductRepository.h"
#include "../src/interfaces/IStorage.h"
#include "../src/interfaces/IOutputWriter.h"
#include <memory>

using namespace std;

// Fake repository
class PostFakeRepo : public IProductRepository {
public:
    bool add_called = false;
    bool user_exist = false;
    map<int, set<int>> data;
    virtual ~PostFakeRepo() = default;

    void add_products(int user_id, const set<int>& product_ids) override {
        add_called = true;
        data[user_id] = product_ids;
    }

    bool user_exists(int user_id) const override { 
        return user_exist; 
    }

    const map<int, set<int>>& get_all_data() const override {
        return data;
    }

    bool product_watched_by_user(int, int) const override {
        return false;
    }

    void delete_products(int, const set<int>&) override {}

};

// Fake storage
class PostFakeStorage : public IStorage {
public:
    bool save_called = false;
    virtual ~PostFakeStorage() = default;

    void save_data(const map<int, set<int>>&) override { 
        save_called = true;
    }

    map<int, set<int>> load_data() override { 
        return {}; 
    }
};

//Fake writer
class PostFakeWriter : public IOutputWriter {
public:
    string messages;
    virtual ~PostFakeWriter() = default;
    
    void write_line(const string& msg) override { 
        messages = msg;
    }
};

// Test 1 - create new user
TEST(PostCommandTest, ValidCreationTest) {

    // Setup test environment
    PostFakeRepo repo;
    PostFakeStorage storage;
    PostFakeWriter writer;

    repo.user_exist = false;
    set<int> products = {101, 102};

    // Execute command
    PostCommand command(repo, 1, products, storage, writer);
    command.execute();

    // Verify outcomes
    EXPECT_TRUE(repo.add_called);
    EXPECT_TRUE(storage.save_called);
    EXPECT_EQ(writer.messages, "201 Created");
}

// Test 2 - user already exist
TEST(PostCommandTest, UserExistTest) {

    // Setup test environment
    PostFakeRepo repo;
    PostFakeStorage storage;
    PostFakeWriter writer;

    repo.user_exist = true;

    // Execute command
    PostCommand command(repo, 1, {101}, storage, writer);
    command.execute();

    // Verify outcomes
    EXPECT_FALSE(repo.add_called);
    EXPECT_EQ(writer.messages, "404 Not Found");
}
