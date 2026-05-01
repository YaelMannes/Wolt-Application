#include <gtest/gtest.h>
#include "../src/io/ConsoleInputReader.h"

#include <sstream>
#include <iostream>
#include <string>

using namespace std;

// Tests that ConsoleInputReader reads a line from cin
TEST(ConsoleInputReaderTest, ReadLineReturnsInputFromConsole) {
    ConsoleInputReader input_reader;

    // Fake input stream (simulates user typing "hello world")
    stringstream buffer;
    buffer << "hello world\n";

    // Replace cin buffer with our fake input
    streambuf* old_cin = cin.rdbuf(buffer.rdbuf());

    // Call the function
    string result = input_reader.read_line();

    // Restore original cin
    cin.rdbuf(old_cin);

    // Verify the result
    EXPECT_EQ(result, "hello world");
}