#include <gtest/gtest.h>
#include "../src/commands/AddCommand.h"
#include "../src/core/ProductRepository.h"
#include "../src/interfaces/IStorage.h"

using namespace std;

// Fake storage that does nothing (used for testing only)
class FakeStorage : public IStorage {
public:
    map<int, set<int>> data;

    map<int, set<int>> load_data() override {
        return data;
    }

    void save_data(const map<int, set<int>>& user_products) override {
        data = user_products;
    }
};

// Test that verifies AddCommand adds products correctly
TEST(AddCommandTest, ExecuteAddsProductsToUser) {
    FakeStorage storage;
    ProductRepository repo(storage);

    repo.load();

    set<int> products = {100, 101};

    AddCommand command(repo, 1, products);

    command.execute();

    const auto& data = repo.get_all_data();

    EXPECT_TRUE(data.at(1).count(100));
    EXPECT_TRUE(data.at(1).count(101));
}