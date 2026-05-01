#include "ConsoleOutputWriter.h"
#include <iostream>

using namespace std;

// Prints a line to the console
void ConsoleOutputWriter::write_line(const string& line) {
    cout << line << endl;
}