#include <gtest/gtest.h>
#include "../src/commands/GetCommand.h"
#include "../src/core/ProductRepository.h"
#include "../src/core/RecommendationEngine.h"
#include "../src/interfaces/IOutputWriter.h"
#include <memory>
#include <vector>
#include <map>
#include <set>
#include <string>

using namespace std;

// Fake repository
class GetFakeRepo : public IProductRepository {
public:
    bool user_exist = true;
    map<string, set<string>> data;
    virtual ~GetFakeRepo() = default;

    bool user_exists(const string& user_id) const override {
        return user_exist;
    }

    const map<string, set<string>>& get_all_data() const override {
        return data;
    }
    
    bool product_watched_by_user(const string&, const string&) const override {
        return false;
    }

    void add_products(const string&, const set<string>&) override {}
    void delete_products(const string&, const set<string>&) override {}
    
};

// Fake writer
class GetFakeWriter : public IOutputWriter {
public:
    vector<string> messages;
    virtual ~GetFakeWriter() = default;

    void write_line(const string& msg) override {
        messages.push_back(msg);
    }
};

// Fake storage
class GetFakeStorage : public IStorage {
public:
    virtual ~GetFakeStorage() = default;
    map<string, set<string>> load_data() override { return {}; }
    void save_data(const map<string, set<string>>&) override {}
};

// Test 1 - Valid get returns recommendations
TEST(GetCommandTest, ValidGetReturnsRecommendations) {
    
    // Setup test environment
    GetFakeRepo repo;
    RecommendationEngine recommendationEngine;
    GetFakeWriter writer;
    GetFakeStorage storage;

    string target_user = "u1";
    string other_user = "u2";
    string target_product = "p101";
    
    repo.user_exist = true;
    
    // Target user watch the target product
    repo.data[target_user] = {target_product}; 
    
    // Other user watch the target product
    repo.data[other_user] = {target_product, "p102", "p103", "p104"}; 

    // Execute command
    GetCommand command(repo, recommendationEngine, writer, storage, target_user, target_product);
    command.execute();

    // Verify outcomes
    ASSERT_GE(writer.messages.size(), 2);
    EXPECT_EQ(writer.messages[0], "200 Ok\n");
    EXPECT_EQ(writer.messages[1], "p102 p103 p104");
}

/*
// Test 2 - User not found, return '404 Not Found'
TEST(GetCommandTest, UserNotFound404) {
    
    // Setup test environment
    GetFakeRepo repo;
    RecommendationEngine recommendationEngine;
    GetFakeWriter writer;
    GetFakeStorage storage;

    repo.user_exist = false;

    // Execute command
    GetCommand command(repo, recommendationEngine, writer, storage, "u1", "p101");
    command.execute();

    // Verify outcomes
    ASSERT_FALSE(writer.messages.empty());
    EXPECT_EQ(writer.messages[0], "404 Not Found");
}
*/