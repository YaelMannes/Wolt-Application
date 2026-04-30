#ifndef CONSOLE_INPUT_READER_H
#define CONSOLE_INPUT_READER_H

#include "../interfaces/IInputReader.h"
#include <string>

using namespace std;

// Reads input from the console (cin)
class ConsoleInputReader : public IInputReader {
public:
    string read_line() override;
};

#endif