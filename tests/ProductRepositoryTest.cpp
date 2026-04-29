#include <gtest/gtest.h>
#include "../src/core/ProductRepository.h"
#include "../src/interfaces/IStorage.h"
#include <map>
#include <set>

// Mock Storage: Simulates the database without needing a real file.
class MockStorage : public IStorage {
public:
    std::map<int, std::set<int>> data;

    void save_data(const std::map<int, std::set<int>>& d) override { data = d; }
    std::map<int, std::set<int>> load_data() override { return data; }
};

TEST(ProductRepositoryTest, AddUserAndProduct) {
    MockStorage storage;
    ProductRepository repo(storage);


    // 1. Basic: user gets their products stored
    repo.add_products(1, {5, 6, 7});
    auto all_data = repo.get_all_data();
    EXPECT_EQ(all_data.at(1).size(), 3);
    EXPECT_TRUE(all_data.at(1).count(5));

    // 2. Duplicates: same product added multiple times → only stored once
    repo.add_products(2, {10, 10, 10});
    all_data = repo.get_all_data();
    EXPECT_EQ(all_data.at(2).size(), 1);

    // 3. Multiple users don't interfere with each other
    repo.add_products(3, {1, 2});
    repo.add_products(4, {3, 4});
    all_data = repo.get_all_data();
    EXPECT_EQ(all_data.at(3).size(), 2);
    EXPECT_EQ(all_data.at(4).size(), 2);

}
