#include <gtest/gtest.h>
#include "../src/core/ProductRepository.h"
#include "../src/interfaces/IStorage.h"
#include <map>
#include <set>
#include <string>

// Mock Storage: Simulates the database without needing a real file.
class MockStorage : public IStorage {
public:
    std::map<std::string, std::set<std::string>> data;

    void save_data(const std::map<std::string, std::set<std::string>>& d) override { data = d; }
    std::map<std::string, std::set<std::string>> load_data() override { return data; }
};

TEST(ProductRepositoryTest, AddUserAndProduct) {
    MockStorage storage;
    ProductRepository repo(storage);

    // Basic: user gets their products stored
    repo.add_products("u1", {"p5", "p6", "p7"});
    auto all_data = repo.get_all_data();
    EXPECT_EQ(all_data.at("u1").size(), 3);
    EXPECT_TRUE(all_data.at("u1").count("p5"));

    // Duplicates: same product added multiple times → only stored once
    repo.add_products("u2", {"p10", "p10", "p10"});
    all_data = repo.get_all_data();
    EXPECT_EQ(all_data.at("u2").size(), 1);

    // Multiple users don't interfere with each other
    repo.add_products("u3", {"p1", "p2"});
    repo.add_products("u4", {"p3", "p4"});
    all_data = repo.get_all_data();
    EXPECT_EQ(all_data.at("u3").size(), 2);
    EXPECT_EQ(all_data.at("u4").size(), 2);

}

TEST(ProductRepositoryTest, AddToExistingAndNewUsers) {
    MockStorage storage;
    ProductRepository repo(storage);

    // New User: Adding products to a user that doesn't exist yet
    repo.add_products("u10", {"p101", "p102"});
    EXPECT_EQ(repo.get_all_data().at("u10").size(), 2);

    // Existing User: Adding more products to user u10
    repo.add_products("u10", {"p103"});
    auto user_products = repo.get_all_data().at("u10");
    EXPECT_EQ(user_products.size(), 3); // Should now have p101, p102, p103
    EXPECT_TRUE(user_products.count("p103"));

    // Consistency Check: Adding a product that the user already has
    size_t initial_reverse_size = repo.get_users_by_product("p101").size();
    repo.add_products("u10", {"p101"}); // p101 already exists for user u10

    EXPECT_EQ(repo.get_all_data().at("u10").size(), 3); // Still 3 products
    EXPECT_EQ(repo.get_users_by_product("p101").size(), initial_reverse_size);

    // Edge Case: Adding empty product set should not crash and should not add products
    repo.add_products("u20", {});
    EXPECT_TRUE(repo.get_products_by_user("u20").empty());
}

TEST(ProductRepositoryTest, DataRetrievalTest) {
    MockStorage storage;
    ProductRepository repo(storage);

    repo.add_products("u1", {"p10", "p20", "p30"});

    // Test: Retrieve products for an existing user
    const auto& watched = repo.get_products_by_user("u1");
    EXPECT_EQ(watched.size(), 3);
    EXPECT_TRUE(watched.count("p20"));

    // Test: Specific product check (product_watched_by_user)
    EXPECT_TRUE(repo.product_watched_by_user("u1", "p10"));  // Found
    EXPECT_FALSE(repo.product_watched_by_user("u1", "p99")); // Not in user history
    EXPECT_FALSE(repo.product_watched_by_user("u999", "p10"));    // User doesn't exist

    // Edge Case: Non-existent user should return an empty set safely
    const auto& empty_result = repo.get_products_by_user("u999");
    EXPECT_TRUE(empty_result.empty());
}

TEST(ProductRepositoryTest, GetUsersByProductTest) {
    MockStorage storage;
    ProductRepository repo(storage);

    // Add data: User u1 and User u2 both watched product p100
    repo.add_products("u1", {"p100", "p200"});
    repo.add_products("u2", {"p100", "p300"});

    // Multiple Users: Retrieve all users who watched the same product
    const auto& users = repo.get_users_by_product("p100");
    EXPECT_EQ(users.size(), 2); // Should contain User u1 and User u2
    EXPECT_TRUE(users.count("u1"));
    EXPECT_TRUE(users.count("u2"));

    // Single User: Retrieve users for a product watched by only one person
    const auto& users_200 = repo.get_users_by_product("p200");
    EXPECT_EQ(users_200.size(), 1);
    EXPECT_TRUE(users_200.count("u1"));

    // Edge Case: Non-existent product should return an empty set safely
    EXPECT_TRUE(repo.get_users_by_product("p999").empty());

    // Add same relation again and ensure no duplication in reverse index
    size_t before = repo.get_users_by_product("p100").size();
    repo.add_products("u1", {"p100"});
    EXPECT_EQ(repo.get_users_by_product("p100").size(), before);
}

TEST(ProductRepositoryTest, DoubleLoadConsistency) {
    MockStorage storage;
    // Initial Load: User u1 watched product p100.
    storage.save_data({{"u1", {"p100"}}});
    ProductRepository repo(storage);
    repo.load();

    // Update storage with different data
    storage.save_data({{"u1", {"p200"}}});
    repo.load();

    // Verify Consistency: Old data (Product p100) must be purged from the Reverse Index.
    EXPECT_TRUE(repo.get_users_by_product("p100").empty());
    EXPECT_EQ(repo.get_users_by_product("p200").size(), 1);

    // Verify Consistency: Old data must be purged from the Forward Index as well.
    EXPECT_FALSE(repo.product_watched_by_user("u1", "p100"));
    EXPECT_TRUE(repo.product_watched_by_user("u1", "p200"));
}

TEST(ProductRepositoryTest, LoadEmptyStorage) {
    MockStorage storage;
    ProductRepository repo(storage);
    // Testing initialization behavior when no data exists in storage.
    repo.load();

    EXPECT_TRUE(repo.get_all_data().empty());
    EXPECT_TRUE(repo.get_users_by_product("u1").empty());
}

TEST(ProductRepositoryTest, UserExistsTest) {
    MockStorage storage;
    ProductRepository repo(storage);

    // Verify the user existence helper correctly tracks current repository state.
    EXPECT_FALSE(repo.user_exists("u1"));
    repo.add_products("u1", {"p10"});
    EXPECT_TRUE(repo.user_exists("u1"));
    EXPECT_FALSE(repo.user_exists("u999"));
}

TEST(ProductRepositoryTest, ReverseIndexAfterLoad) {
    MockStorage storage;
    storage.save_data({
        {"u1", {"p100"}},
        {"u2", {"p100"}}
    });

    ProductRepository repo(storage);
    repo.load();
    // Verification: After a load, the reverse index (product -> users) must be correctly rebuilt.
    const auto& users = repo.get_users_by_product("p100");
    EXPECT_EQ(users.size(), 2);
    EXPECT_TRUE(users.count("u1"));
    EXPECT_TRUE(users.count("u2"));
}

TEST(ProductRepositoryTest, PersistenceTest) {
    MockStorage storage;
    ProductRepository repo(storage);
    // Save initial data to storage through the repo.
    repo.add_products("u1", {"p10", "p20"});

    // Persistence Check: Create a new instance and verify it can load the previous state.
    ProductRepository repo2(storage);
    repo2.load();

    EXPECT_TRUE(repo2.product_watched_by_user("u1", "p10"));
    EXPECT_TRUE(repo2.product_watched_by_user("u1", "p20"));
}

