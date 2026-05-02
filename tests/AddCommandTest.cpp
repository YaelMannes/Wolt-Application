#include <gtest/gtest.h>
#include "../src/commands/AddCommand.h"
#include "../src/interfaces/IProductRepository.h"
#include "../src/interfaces/IStorage.h"

using namespace std;

// Fake repository for testing
class FakeProductRepository : public IProductRepository {
public:
    bool add_called = false;
    int received_user_id = 0;
    set<int> received_products;

    void add_products(int user_id, const set<int>& product_ids) override {
        add_called = true;
        received_user_id = user_id;
        received_products = product_ids;
    }

    const map<int, set<int>>& get_all_data() const override {
        static map<int, set<int>> data;
        return data;
    }
};

// Fake storage for testing
class FakeStorage : public IStorage {
public:
    bool save_called = false;
    
    map<int, set<int>> load_data() override { return {}; }
    
    void save_data(const map<int, set<int>>& data) override {
        save_called = true;
    }
};

TEST(AddCommandTest, ExecuteCallsAddProducts) {
    FakeProductRepository repository;
    FakeStorage storage;
    set<int> products = {100, 101};

    AddCommand command(repository, 1, products, storage);

    command.execute();

    EXPECT_TRUE(repository.add_called);
    EXPECT_EQ(1, repository.received_user_id);
    EXPECT_EQ(products, repository.received_products);
    EXPECT_TRUE(storage.save_called);
}