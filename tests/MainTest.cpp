#include <gtest/gtest.h>
#include "../src/core/RecommendationEngine.h"
#include <map>
#include <set>
#include <string>
#include <chrono>

#include "../src/core/ProductRepository.h"
#include "../src/storage/FileStorage.h"

class MockStorage : public IStorage {
public:
    std::map<std::string, std::set<std::string>> data;
    void save_data(const std::map<std::string, std::set<std::string>>& d) override { data = d; }
    std::map<std::string, std::set<std::string>> load_data() override { return data; }
};

// REPOSITORY STRESS & STABILITY TESTS

TEST(ProductRepositoryStress, LargeScaleData) {
    MockStorage storage;
    ProductRepository repo(storage);
    
    // Injecting 1000 users, each with 50 unique products
    for (int u = 1; u <= 1000; ++u) {
        std::set<std::string> products;
        for (int p = 1; p <= 50; ++p) {
            // Create overlapping product sets between users
            products.insert("p" + std::to_string(p + (u % 10)));
        }
        repo.add_products(std::to_string(u), products);
    }
    
    // Performance measurement: Ensure query response time is within acceptable limits
    auto start = std::chrono::high_resolution_clock::now();
    auto result = repo.get_users_by_product("p25");
    auto end = std::chrono::high_resolution_clock::now();
    
    EXPECT_FALSE(result.empty());
    auto duration = std::chrono::duration_cast<std::chrono::milliseconds>(end - start).count();

    // Threshold: Retrieval must complete in under 100ms
    EXPECT_LT(duration, 100);
}

TEST(ProductRepositoryStress, SuperPopularProduct) {
    MockStorage storage;
    ProductRepository repo(storage);
    std::string popular_product = "p999";

    // Simulate 1000 users watching the exact same product
    for (int u = 1; u <= 1000; ++u) {
        repo.add_products(std::to_string(u), {popular_product});
    }

    EXPECT_EQ(repo.get_users_by_product(popular_product).size(), 1000);

    // Ensure index re-loading does not crash or lose data integrity
    repo.load();
    EXPECT_EQ(repo.get_users_by_product(popular_product).size(), 1000);
}

TEST(ProductRepositoryStability, InvalidAndExtremeIDs) {
    MockStorage storage;
    ProductRepository repo(storage);

    // Testing boundary values and custom string IDs
    repo.add_products("u2147483647", {"p100"});
    repo.add_products("u-5", {"p-10"});
    
    EXPECT_TRUE(repo.user_exists("u2147483647"));
    EXPECT_TRUE(repo.product_watched_by_user("u-5", "p-10"));
}

TEST(ProductRepositoryStability, RepeatedLoadStress) {
    MockStorage storage;
    ProductRepository repo(storage);
    storage.save_data({{"u1", {"p1", "p2", "p3"}}});

    // Execute load 1000 times to check for stability and resource management
    for (int i = 0; i < 1000; ++i) {
        repo.load();
    }
    
    EXPECT_EQ(repo.get_products_by_user("u1").size(), 3);
}

//RECOMMENDATION ENGINE LOGIC TESTS

TEST(MainTest, VerifyAppendixOutput) {
    RecommendationEngine engine;
    
    // Initialize standard dataset from project documentation
    std::map<std::string, std::set<std::string>> data;
    data["u1"] = {"p100", "p101", "p102", "p103"};
    data["u2"] = {"p101", "p102", "p104", "p105", "p106"};
    data["u3"] = {"p100", "p104", "p105", "p107", "p108"};
    data["u4"] = {"p101", "p105", "p106", "p107", "p109", "p110"};
    data["u5"] = {"p100", "p102", "p103", "p105", "p108", "p111"};
    data["u6"] = {"p100", "p103", "p104", "p110", "p111", "p112", "p113"};
    data["u7"] = {"p102", "p105", "p106", "p107", "p108", "p109", "p110"};
    data["u8"] = {"p101", "p104", "p105", "p106", "p109", "p111", "p114"};
    data["u9"] = {"p100", "p103", "p105", "p107", "p112", "p113", "p115"};
    data["u10"] = {"p100", "p102", "p105", "p106", "p107", "p109", "p110", "p116"};

    // Calculate recommendations for User 1 who watched Product 104
    std::vector<std::string> result = engine.recommend("u1", "p104", data);

    // Expected prioritized list according to the algorithm
    std::vector<std::string> expected = {"p105", "p106", "p111", "p110", "p112", "p113", "p107", "p108", "p109", "p114"};

    // Verify
    ASSERT_EQ(result.size(), expected.size());
    for (size_t i = 0; i < expected.size(); ++i) {
        EXPECT_EQ(result[i], expected[i]);
    }
}

// Ensures products are sorted by Id in ascending order
TEST(MainTest, VerifySorting) {
    RecommendationEngine engine;
    
    // Initialize data
    std::map<std::string, std::set<std::string>> data;
    data["u1"] = {"p500"};
    data["u2"] = {"p500", "p020"};
    data["u3"] = {"p500", "p010"};

   // Execute the recommendation algorithm
    std::vector<std::string> result = engine.recommend("u1", "p500", data);
    
    //Verify
    ASSERT_GE(result.size(), 2);
    EXPECT_EQ(result[0], "p010");
    EXPECT_EQ(result[1], "p020");
}


// Ensures recommendations are empty if the target user has no history.
TEST(MainTest, TargetUserWithNoProducts) {
    RecommendationEngine engine;
    
    // Initialize data
    std::map<std::string, std::set<std::string>> data;
    data["u1"] = {};
    data["u2"] = {"p100", "p200"};
    
    // Return an empty vector
    std::vector<std::string> result = engine.recommend("u1", "p100", data);
    
    // Verify
    EXPECT_TRUE(result.empty());
}

// Checks behavior when no other products exist beyond the target product.
TEST(MainTest, NoAdditionalProductsToRecommend) {
    RecommendationEngine engine;
    
    // Initialize data
    std::map<std::string, std::set<std::string>> data;
    data["u1"] = {"p100"};
    data["u2"] = {"p100"};
    data["u3"] = {"p100"};
    
    // Return an empty vector
    std::vector<std::string> result = engine.recommend("u1", "p100", data);
    
    // Verify
    EXPECT_TRUE(result.empty());
}

// All other users only watched products that the target user has already seen
TEST(MainTest, RecommendationsWatchedTarget) {
    RecommendationEngine engine;
    
    // Initialize data
    std::map<std::string, std::set<std::string>> data;
    data["u1"] = {"p100", "p101", "p102"};
    data["u2"] = {"p100", "p101"};
    data["u3"] = {"p100", "p102"};
    
    // Return an empty vector
    std::vector<std::string> result = engine.recommend("u1", "p100", data);
    
    // Verify
    EXPECT_TRUE(result.empty());
}

// Very high products and Users
TEST(MainTest, LargeNumericIDs) {
    RecommendationEngine engine;
    
    // Initialize data
    std::map<std::string, std::set<std::string>> data;
    std::string huge_user = "u2147483647";
    std::string huge_prod = "p999999999";
    
    data["u1"] = {"p100"};
    data[huge_user] = {"p100", huge_prod};
    
    // Return an empty vector
    std::vector<std::string> result = engine.recommend("u1", "p100", data);
    
    // Verify
    ASSERT_FALSE(result.empty());
    EXPECT_EQ(result[0], huge_prod);
}

// Verifies behavior when a product is requested that does not exist in the database.
TEST(MainTest, ProductDoesNotExistInDatabase) {
    RecommendationEngine engine;
    
    // Initialize data
    std::map<std::string, std::set<std::string>> data;
    data["u1"] = {"p100", "p200"};
    data["u2"] = {"p100", "p300"};
    
    // Searching for recommendations
    std::vector<std::string> result = engine.recommend("u1", "p999", data);
    
    // Verify
    EXPECT_TRUE(result.empty());
}

// Data contains only one user
TEST(MainTest, SingleUserInDatabase) {
    RecommendationEngine engine;
    
    // Initialize data
    std::map<std::string, std::set<std::string>> data;
    data["u1"] = {"p100", "p200", "p300"};
    
    // No other users to compare
    std::vector<std::string> result = engine.recommend("u1", "p100", data);
    
    // Verify
    EXPECT_TRUE(result.empty());
}