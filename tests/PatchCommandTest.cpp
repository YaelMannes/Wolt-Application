#include <gtest/gtest.h>
#include "../src/commands/PatchCommand.h"
#include "../src/interfaces/IProductRepository.h"
#include "../src/interfaces/IStorage.h"
#include "../src/interfaces/IOutputWriter.h"
#include <memory>

using namespace std;

// Fake repository
class PatchFakeRepo : public IProductRepository {
public:
    bool add_called = false;
    bool exists_result = true;
    map<string, set<string>> data;
    virtual ~PatchFakeRepo() = default;

    void add_products(const string& user_id, const set<string>& product_ids) override {
        add_called = true;
        data[user_id] = product_ids;
    }

    bool user_exists(const string& user_id) const override {
        return exists_result;
    }

    const map<string, set<string>>& get_all_data() const override {
        return data;
    }

    bool product_watched_by_user(const string&, const string&) const override {
        return false;
    }
    
    void delete_products(const string&, const set<string>&) override {}

};

// Fake storage
class PatchFakeStorage : public IStorage {
public:
    bool save_called = false;
    virtual ~PatchFakeStorage() = default;
    
    void save_data(const map<string, set<string>>&) override {
        save_called = true;
    }

    map<string, set<string>> load_data() override {
        return {};
    }
};

//Fake writer
class PatchFakeWriter : public IOutputWriter {
public:
    string message;
    virtual ~PatchFakeWriter() = default;
    
    void write_line(const string& msg) override {
        message = msg;
    }
};

// Test 1 - useer already exist
TEST(PatchCommandTest, PatchValidUpdateTest) {

    // Setup test environment
    PatchFakeRepo repo;
    PatchFakeStorage storage;
    PatchFakeWriter writer;

    repo.exists_result = true;
    set<string> products = {"p101", "p102"};

    // Execute command
    PatchCommand command(repo, "u1", products, storage, writer);
    command.execute();

    // Verify outcomes
    EXPECT_TRUE(repo.add_called);
    EXPECT_TRUE(storage.save_called);
    EXPECT_EQ(writer.message, "204 No Content");
}

// Test 2 - user does not exist
TEST(PatchCommandTest, PatchFailsIfUserDoesNotExist) {

    // Setup test environment
    PatchFakeRepo repo;
    PatchFakeStorage storage;
    PatchFakeWriter writer;

    repo.exists_result = false;

    // Execute command
    PatchCommand command(repo, "u1", {"p101"}, storage, writer);
    command.execute();

    // Verify outcomes
    EXPECT_FALSE(repo.add_called);
    EXPECT_EQ(writer.message, "404 Not Found");
}
