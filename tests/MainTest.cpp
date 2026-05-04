#include <gtest/gtest.h>
#include "../src/core/RecommendationEngine.h"
#include <map>
#include <set>

#include "../src/core/ProductRepository.h"  // כדי שיכיר את ProductRepository
#include "../src/storage/FileStorage.h"

class MockStorage : public IStorage {
public:
    std::map<int, std::set<int>> data;
    void save_data(const std::map<int, std::set<int>>& d) override { data = d; }
    std::map<int, std::set<int>> load_data() override { return data; }
};

// REPOSITORY STRESS & STABILITY TESTS

TEST(ProductRepositoryStress, LargeScaleData) {
    MockStorage storage;
    ProductRepository repo(storage);
    
    // Injecting 1000 users, each with 50 unique products
    for (int u = 1; u <= 1000; ++u) {
        std::set<int> products;
        for (int p = 1; p <= 50; ++p) {
            // Create overlapping product sets between users
            products.insert(p + (u % 10));
        }
        repo.add_products(u, products);
    }
    
    // Performance measurement: Ensure query response time is within acceptable limits
    auto start = std::chrono::high_resolution_clock::now();
    auto result = repo.get_users_by_product(25);
    auto end = std::chrono::high_resolution_clock::now();
    
    EXPECT_FALSE(result.empty());
    auto duration = std::chrono::duration_cast<std::chrono::milliseconds>(end - start).count();

    // Threshold: Retrieval must complete in under 100ms
    EXPECT_LT(duration, 100);
}

TEST(ProductRepositoryStress, SuperPopularProduct) {
    MockStorage storage;
    ProductRepository repo(storage);
    int popular_product = 999;

    // Simulate 1000 users watching the exact same product
    for (int u = 1; u <= 1000; ++u) {
        repo.add_products(u, {popular_product});
    }

    EXPECT_EQ(repo.get_users_by_product(popular_product).size(), 1000);

    // Ensure index re-loading does not crash or lose data integrity
    repo.load(); 
    EXPECT_EQ(repo.get_users_by_product(popular_product).size(), 1000);
}

TEST(ProductRepositoryStability, InvalidAndExtremeIDs) {
    MockStorage storage;
    ProductRepository repo(storage);

    // Testing boundary values (INT_MAX) and negative IDs
    repo.add_products(2147483647, {100});
    repo.add_products(-5, {-10});
    
    EXPECT_TRUE(repo.user_exists(2147483647));
    EXPECT_TRUE(repo.product_watched_by_user(-5, -10));
}

TEST(ProductRepositoryStability, RepeatedLoadStress) {
    MockStorage storage;
    ProductRepository repo(storage);
    storage.save_data({{1, {1, 2, 3}}});

    // Execute load 1000 times to check for stability and resource management
    for (int i = 0; i < 1000; ++i) {
        repo.load();
    }
    
    EXPECT_EQ(repo.get_products_by_user(1).size(), 3);
}

//RECOMMENDATION ENGINE LOGIC TESTS

TEST(MainTest, VerifyAppendixOutput) {
	RecommendationEngine engine;
	
	// Initialize standard dataset from project documentation
    std::map<int, std::set<int>> data;
	data[1] = {100, 101, 102, 103};
        data[2] = {101, 102, 104, 105, 106};
        data[3] = {100, 104, 105, 107, 108};
        data[4] = {101, 105, 106, 107, 109, 110};
        data[5] = {100, 102, 103, 105, 108, 111};
        data[6] = {100, 103, 104, 110, 111, 112, 113};
        data[7] = {102, 105, 106, 107, 108, 109, 110};
        data[8] = {101, 104, 105, 106, 109, 111, 114};
        data[9] = {100, 103, 105, 107, 112, 113, 115};
        data[10] = {100, 102, 105, 106, 107, 109, 110, 116};

    // Calculate recommendations for User 1 who watched Product 104
    std::vector<int> result = engine.recommend(1, 104, data);

    // Expected prioritized list according to the algorithm
    std::vector<int> expected = {105, 106, 111, 110, 112, 113, 107, 108, 109, 114};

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
	std::map<int, std::set<int>> data;
    data[1] = {500};
    data[2] = {500, 20};
    data[3] = {500, 10};

   // Execute the recommendation algorithm
    std::vector<int> result = engine.recommend(1, 500, data);
    
    //Verify
    ASSERT_GE(result.size(), 2);
    EXPECT_EQ(result[0], 10);
    EXPECT_EQ(result[1], 20);
}


// Ensures recommendations are empty if the target user has no history.
TEST(MainTest, TargetUserWithNoProducts) {
    RecommendationEngine engine;
	
	// Initialize data
	std::map<int, std::set<int>> data;
    data[1] = {};
    data[2] = {100, 200};
    
    // Return an empty vector
    std::vector<int> result = engine.recommend(1, 100, data);
	
	// Verify
    EXPECT_TRUE(result.empty());
}

// Checks behavior when no other products exist beyond the target product.
TEST(MainTest, NoAdditionalProductsToRecommend) {
    RecommendationEngine engine;
	
	// Initialize data
	std::map<int, std::set<int>> data;
    data[1] = {100};
    data[2] = {100};
    data[3] = {100};
    
    // Return an empty vector
    std::vector<int> result = engine.recommend(1, 100, data);
	
	// Verify
    EXPECT_TRUE(result.empty());
}

// All other users only watched products that the target user has already seen
TEST(MainTest, RecommendationsWatchedTarget) {
    RecommendationEngine engine;
	
	// Initialize data
	std::map<int, std::set<int>> data;
    data[1] = {100, 101, 102};
    data[2] = {100, 101};
    data[3] = {100, 102};
    
	// Return an empty vector
    std::vector<int> result = engine.recommend(1, 100, data);
    
	// Verify
	EXPECT_TRUE(result.empty());
}

// Very high products and Users
TEST(MainTest, LargeNumericIDs) {
    RecommendationEngine engine;
	
	// Initialize data
	std::map<int, std::set<int>> data;
    int huge_user = 2147483647;
    int huge_prod = 999999999;
    
    data[1] = {100};
    data[huge_user] = {100, huge_prod};
    
	// Return an empty vector
    std::vector<int> result = engine.recommend(1, 100, data);
    
	// Verify
    ASSERT_FALSE(result.empty());
    EXPECT_EQ(result[0], huge_prod);
}

// Verifies behavior when a product is requested that does not exist in the database.
TEST(MainTest, ProductDoesNotExistInDatabase) {
    RecommendationEngine engine;
	
	// Initialize data
	std::map<int, std::set<int>> data;
    data[1] = {100, 200};
    data[2] = {100, 300};
    
    // Searching for recommendations
    std::vector<int> result = engine.recommend(1, 999, data);
	
	// Verify
    EXPECT_TRUE(result.empty());
}

// Data contains only one user
TEST(MainTest, SingleUserInDatabase) {
    RecommendationEngine engine;
	
	// Initialize data
	std::map<int, std::set<int>> data;
    data[1] = {100, 200, 300};
    
    // No other users to compare
    std::vector<int> result = engine.recommend(1, 100, data);
    
	// Verify
	EXPECT_TRUE(result.empty());
}