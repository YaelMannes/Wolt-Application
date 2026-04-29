#include <gtest/gtest.h>
#include "../src/commands/AddCommand.h"
#include "../src/interfaces/IProductRepository.h"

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
};

TEST(AddCommandTest, ExecuteCallsAddProducts) {
    FakeProductRepository repository;
    set<int> products = {100, 101};

    AddCommand command(repository, 1, products);

    command.execute();

    EXPECT_TRUE(repository.add_called);
    EXPECT_EQ(1, repository.received_user_id);
    EXPECT_EQ(products, repository.received_products);
}