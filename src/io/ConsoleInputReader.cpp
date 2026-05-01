#include "ConsoleInputReader.h"
#include <iostream>

using namespace std;

// Reads a full line from the console
string ConsoleInputReader::read_line() {
    string input;
    getline(cin, input);
    return input;
}