#include <gtest/gtest.h>
#include "../src/core/CommandParser.h"
#include "../src/interfaces/IOutputWriter.h"
#include "../src/interfaces/IRecommender.h"
#include "../src/core/ProductRepository.h"
#include "../src/interfaces/IStorage.h"
#include <map>
#include <set>

#include <string>
#include <vector>

using namespace std;

// Fake storage - avoids using real files in parser tests
class FakeStorage : public IStorage {
public:
    map<int, set<int>> load_data() override {
        return {};
    }

    void save_data(const map<int, set<int>>& user_products) override {
        // Do nothing
    }
};


// Fake output writer - stores output instead of printing
class FakeOutputWriter : public IOutputWriter {
public:
    vector<string> lines;

    void write_line(const string& line) override {
        lines.push_back(line);
    }
};


// Fake recommender - minimal implementation just to satisfy interface
class FakeRecommender : public IRecommender {
public:
    vector<int> recommend(
        int user_id,
        int product_id,
        const map<int, set<int>>& user_products
    ) override {
        return {};
    }
};


// Test that valid "help" command returns a command object
TEST(CommandParserTest, ParseHelpReturnsCommand) {
    FakeStorage storage;
    ProductRepository repository(storage);
    FakeRecommender recommender;
    FakeOutputWriter output_writer;

    CommandParser parser(repository, recommender, output_writer, storage);

    auto command = parser.parse("help");

    // Expect a valid command (not nullptr)
    ASSERT_NE(command, nullptr);
}


// Test that "help" with extra arguments is invalid
TEST(CommandParserTest, ParseHelpWithExtraArgumentsReturnsNullptr) {
    FakeStorage storage;
    ProductRepository repository(storage);
    FakeRecommender recommender;
    FakeOutputWriter output_writer;

    CommandParser parser(repository, recommender, output_writer, storage);

    auto command = parser.parse("help 1");

    // Expect nullptr because help should not have arguments
    ASSERT_EQ(command, nullptr);
}


// Test that valid "add" command returns a command object
TEST(CommandParserTest, ParseValidAddReturnsCommand) {
    FakeStorage storage;
    ProductRepository repository(storage);
    FakeRecommender recommender;
    FakeOutputWriter output_writer;

    CommandParser parser(repository, recommender, output_writer, storage);

    auto command = parser.parse("add 1 100 101 102");

    // Expect a valid AddCommand
    ASSERT_NE(command, nullptr);
}


// Test that "add" without product IDs is invalid
TEST(CommandParserTest, ParseAddWithoutProductsReturnsNullptr) {
    FakeStorage storage;
    ProductRepository repository(storage);
    FakeRecommender recommender;
    FakeOutputWriter output_writer;

    CommandParser parser(repository, recommender, output_writer, storage);

    auto command = parser.parse("add 1");

    // Expect nullptr because at least one product is required
    ASSERT_EQ(command, nullptr);
}


// Test that valid "recommend" command returns a command object
TEST(CommandParserTest, ParseValidRecommendReturnsCommand) {
    FakeStorage storage;
    ProductRepository repository(storage);
    FakeRecommender recommender;
    FakeOutputWriter output_writer;

    CommandParser parser(repository, recommender, output_writer, storage);

    auto command = parser.parse("recommend 1 104");

    // Expect a valid RecommendCommand
    ASSERT_NE(command, nullptr);
}


// Test that "recommend" with too many arguments is invalid
TEST(CommandParserTest, ParseRecommendWithExtraArgumentReturnsNullptr) {
    FakeStorage storage;
    ProductRepository repository(storage);
    FakeRecommender recommender;
    FakeOutputWriter output_writer;

    CommandParser parser(repository, recommender, output_writer, storage);

    auto command = parser.parse("recommend 1 104 105");

    // Expect nullptr because recommend takes exactly 2 arguments
    ASSERT_EQ(command, nullptr);
}


// Test that unknown command returns nullptr
TEST(CommandParserTest, ParseUnknownCommandReturnsNullptr) {
    FakeStorage storage;
    ProductRepository repository(storage);
    FakeRecommender recommender;
    FakeOutputWriter output_writer;

    CommandParser parser(repository, recommender, output_writer, storage);

    auto command = parser.parse("foo");

    // Expect nullptr for unknown command
    ASSERT_EQ(command, nullptr);
}


// Test that input with tab character is invalid
TEST(CommandParserTest, ParseCommandWithTabReturnsNullptr) {
    FakeStorage storage;
    ProductRepository repository(storage);
    FakeRecommender recommender;
    FakeOutputWriter output_writer;

    CommandParser parser(repository, recommender, output_writer, storage);

    auto command = parser.parse("add\t1 100");

    // Expect nullptr because tabs are not allowed (only spaces)
    ASSERT_EQ(command, nullptr);
}