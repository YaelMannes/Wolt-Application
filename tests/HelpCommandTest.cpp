#include <gtest/gtest.h>
#include "../src/commands/HelpCommand.h"
#include "../src/interfaces/IOutputWriter.h"

using namespace std;

// A fake implementation of IOutputWriter used only for testing.
// Instead of printing to the console, it stores the output in a string.
class HelpFakeOutputWriter : public IOutputWriter {
public:
    string output;

    HelpFakeOutputWriter() : output("") {}

    //This method simulates writing a line by appending it to 'output'.
    void write_line(const string& line) override {
        output += line + "\n";
    }
};

// Test that verifies HelpCommand prints exactly the required output.
TEST(HelpCommandTest, ExecutePrintsAllCommands) {
    HelpFakeOutputWriter writer;

    //Create the command with the fake writer
    HelpCommand command(writer);

    //Execute the command
    command.execute();

    //Expected output must match the assignment requirements exactly
    string expected =
        "DELETE, arguments: [userid] [productid1] [productid2] ...\n"
        "GET, arguments: [userid] [productid]\n"
        "PATCH, arguments: [userid] [productid1] [productid2] ...\n"
        "POST, arguments: [userid] [productid1] [productid2] ...\n"
        "HELP\n";

    // Compare actual output with expected output
    EXPECT_EQ(expected, writer.output);
}
