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
    map<int, set<int>> data; 
    virtual ~GetFakeRepo() = default;

    bool user_exists(int user_id) const override {
        return user_exist; 
    }

    const map<int, set<int>>& get_all_data() const override {
        return data; 
    }
    
    bool product_watched_by_user(int, int) const override {
        return false;
    }

    void add_products(int, const set<int>&) override {}
    void delete_products(int, const set<int>&) override {}
    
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

// Test 1 - Valid get returns recommendations
TEST(GetCommandTest, ValidGetReturnsRecommendations) {
    
    // Setup test environment
    GetFakeRepo repo;
    RecommendationEngine recommendationEngine;
    GetFakeWriter writer;

    int target_user = 1;
    int other_user = 2;
    int target_product = 101;
    
    repo.user_exist = true;
    
    // Target user watch  the target product
    repo.data[target_user] = {target_product}; 
    
    // Other user watch the target product
    repo.data[other_user] = {target_product, 102, 103, 104}; 

    // Execute command
    GetCommand command(repo, recommendationEngine, writer, target_user, target_product);
    command.execute();

    // Verify outcomes
    ASSERT_GE(writer.messages.size(), 2);
    EXPECT_EQ(writer.messages[0], "200 Ok\n");
    EXPECT_EQ(writer.messages[1], "102 103 104");
}

// Test 2 - User not found, return '404 Not Found'
TEST(GetCommandTest, UserNotFound404) {
    
    // Setup test environment
    GetFakeRepo repo;
    RecommendationEngine recommendationEngine;
    GetFakeWriter writer;

    repo.user_exist = false;

    // Execute command
    GetCommand command(repo, recommendationEngine, writer, 1, 101);
    command.execute();

    // Verify outcomes
    ASSERT_FALSE(writer.messages.empty());
    EXPECT_EQ(writer.messages[0], "404 Not Found");
}

// Test 3 - Product not found, return '404 Not Found'
TEST(GetCommandTest, ProductNotFound404) {
    
    // Setup test environment
    GetFakeRepo repo;
    RecommendationEngine recommendationEngine;
    GetFakeWriter writer;

    repo.user_exist = true;
    repo.data[1] = {100};

    // Execute command
    GetCommand command(repo, recommendationEngine, writer, 1, 101);
    command.execute();

    // Verify outcomes
    ASSERT_FALSE(writer.messages.empty());
    EXPECT_EQ(writer.messages[0], "404 Not Found");
}


