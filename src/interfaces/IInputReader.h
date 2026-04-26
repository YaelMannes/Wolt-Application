#ifndef IINPUT_READER_H
#define IINPUT_READER_H

#include <string>

using namespace std;

class IInputReader {
public:
    virtual ~IInputReader() = default;

    // Reads one full command line from the input source.
    virtual string read_line() = 0;
};

#endif