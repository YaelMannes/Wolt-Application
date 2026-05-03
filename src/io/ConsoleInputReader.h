#ifndef CONSOLE_INPUT_READER_H
#define CONSOLE_INPUT_READER_H

#include "../interfaces/IInputReader.h"
#include <string>

using namespace std;

// Reads input from the console (cin)
class ConsoleInputReader : public IInputReader {
public:
        /**
     * Reads one line from the console.
     * @return the line that was read
     */
    string read_line() override;
};

#endif