#include <gtest/gtest.h>
#include "../src/io/ConsoleOutputWriter.h"

#include <sstream>
#include <iostream>
#include <string>

using namespace std;

// Tests that ConsoleOutputWriter writes a line to cout.
TEST(ConsoleOutputWriterTest, WriteLinePrintsLineToConsole) {
    ConsoleOutputWriter output_writer;

    stringstream buffer;
    streambuf* old_cout = cout.rdbuf(buffer.rdbuf());

    output_writer.write_line("hello");

    cout.rdbuf(old_cout);

    EXPECT_EQ(buffer.str(), "hello\n");
}