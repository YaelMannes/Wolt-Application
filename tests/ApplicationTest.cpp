#include <gtest/gtest.h>
#include "../src/core/Application.h"
#include "../src/interfaces/IInputReader.h"
#include "../src/interfaces/ICommandParser.h"
#include "../src/interfaces/ICommand.h"
#include "../src/interfaces/IStorage.h"

#include <string>
#include <memory>
#include <map>
#include <set>
#include <stdexcept>

using namespace std;

// Exception used only to stop the infinite application loop during the test.
class StopApplicationException : public exception {
};


// Fake storage - lets us verify that repository.load() was called.
class FakeStorage : public IStorage {
public:
    bool load_called = false;

    map<int, set<int>> load_data() override {
        load_called = true;
        return {};
    }

    void save_data(const map<int, set<int>>& user_products) override {
        // Do nothing
    }
};


// Fake input reader - returns one fixed input line.
class FakeInputReader : public IInputReader {
public:
    string read_line() override {
        return "help";
    }
};


// Fake command - marks that execute was called, then stops the loop.
class FakeCommand : public ICommand {
private:
    bool& execute_called;

public:
    // Stores reference to external flag.
    FakeCommand(bool& execute_called) : execute_called(execute_called) {
    }

    // Marks execution and stops the infinite loop.
    void execute() override {
        execute_called = true;
        throw StopApplicationException();
    }
};


// Fake parser - verifies input and returns a fake command.
class FakeCommandParser : public ICommandParser {
public:
    bool parse_called = false;
    bool& execute_called;

    // Stores reference to command execution flag.
    FakeCommandParser(bool& execute_called) : execute_called(execute_called) {
    }

    // Parses input and returns a fake command.
    unique_ptr<ICommand> parse(const string& input) override {
        parse_called = true;
        EXPECT_EQ(input, "help");

        return make_unique<FakeCommand>(execute_called);
    }
};


// Test that Application loads data, reads input, parses it, and executes command.
TEST(ApplicationTest, RunLoadsReadsParsesAndExecutesCommand) {
    FakeStorage storage;
    ProductRepository repository(storage);

    FakeInputReader input_reader;

    bool execute_called = false;
    FakeCommandParser command_parser(execute_called);

    Application app(input_reader, command_parser, repository);

    EXPECT_THROW(app.run(), StopApplicationException);

    EXPECT_TRUE(storage.load_called);
    EXPECT_TRUE(command_parser.parse_called);
    EXPECT_TRUE(execute_called);
}