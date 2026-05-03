#ifndef IINPUT_READER_H
#define IINPUT_READER_H

#include <string>

using namespace std;

class IInputReader {
public:
    virtual ~IInputReader() = default;

    /**
     * Reads one line from the input.
     * @return the line that was read
     */
    virtual string read_line() = 0;
};

#endif