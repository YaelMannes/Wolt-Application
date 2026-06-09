#include <gtest/gtest.h>
#include "../src/core/CommandParser.h"
#include "../src/interfaces/IOutputWriter.h"
#include "../src/interfaces/IRecommender.h"
#include "../src/core/ProductRepository.h"
#include "../src/interfaces/IStorage.h"
#include "../src/commands/BadRequestCommand.h"
#include <map>
#include <set>

#include <string>
#include <vector>

using namespace std;

// Fake storage - avoids using real files in parser tests
class FakeStorage : public IStorage {
public:
    map<string, set<string>> load_data() override {
        return {};
    }

    void save_data(const map<string, set<string>>& user_products) override {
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
    vector<string> recommend(
        const string& user_id,
        const string& product_id,
        const map<string, set<string>>& user_products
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

    auto command = parser.parse("HELP");

    // Expect a valid command (not nullptr)
    ASSERT_NE(command, nullptr);
}


// Test that "help" with extra arguments is invalid
TEST(CommandParserTest, ParseHelpWithExtraArgumentsReturnBadRequest) {
    FakeStorage storage;
    ProductRepository repository(storage);
    FakeRecommender recommender;
    FakeOutputWriter output_writer;

    CommandParser parser(repository, recommender, output_writer, storage);

    auto command = parser.parse("help 1");

    // Expect badRequest because help should not have arguments
    ASSERT_NE(command, nullptr);
    EXPECT_NE(dynamic_cast<BadRequestCommand*>(command.get()), nullptr);
}


// Test that valid "add" command returns a command object
TEST(CommandParserTest, ParseValidAddReturnsCommand) {
    FakeStorage storage;
    ProductRepository repository(storage);
    FakeRecommender recommender;
    FakeOutputWriter output_writer;

    CommandParser parser(repository, recommender, output_writer, storage);

    auto command = parser.parse("POST, ARGUMENTS: 1 100 101 102");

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

    auto command = parser.parse("POST, ARGUMENTS: 1");

    // Expect badRequest because at least one product is required
    ASSERT_NE(command, nullptr);
    EXPECT_NE(dynamic_cast<BadRequestCommand*>(command.get()), nullptr);
}


// Test that valid "recommend" command returns a command object
TEST(CommandParserTest, ParseValidRecommendReturnsCommand) {
    FakeStorage storage;
    ProductRepository repository(storage);
    FakeRecommender recommender;
    FakeOutputWriter output_writer;

    CommandParser parser(repository, recommender, output_writer, storage);

    auto command = parser.parse("GET, ARGUMENTS: 1 104");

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

    auto command = parser.parse("GET, ARGUMENTS: 1 104 105");

    // Expect badRequest because recommend takes exactly 2 arguments
    ASSERT_NE(command, nullptr);
    EXPECT_NE(dynamic_cast<BadRequestCommand*>(command.get()), nullptr);
}


// Test that unknown command returns nullptr
TEST(CommandParserTest, ParseUnknownCommandReturnsNullptr) {
    FakeStorage storage;
    ProductRepository repository(storage);
    FakeRecommender recommender;
    FakeOutputWriter output_writer;

    CommandParser parser(repository, recommender, output_writer, storage);

    auto command = parser.parse("FOO, ARGUMENTS: 1 2");

    // Expect badRequest for unknown command
    ASSERT_NE(command, nullptr);
    EXPECT_NE(dynamic_cast<BadRequestCommand*>(command.get()), nullptr);
}


// Test that input with tab character is invalid
TEST(CommandParserTest, ParseCommandWithTabReturnsNullptr) {
    FakeStorage storage;
    ProductRepository repository(storage);
    FakeRecommender recommender;
    FakeOutputWriter output_writer;

    CommandParser parser(repository, recommender, output_writer, storage);

    auto command = parser.parse("add\t1 100");

    // Expect badRequest because tabs are not allowed (only spaces)
    ASSERT_NE(command, nullptr);
    EXPECT_NE(dynamic_cast<BadRequestCommand*>(command.get()), nullptr);
}
