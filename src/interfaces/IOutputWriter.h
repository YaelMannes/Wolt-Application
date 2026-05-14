#ifndef IOUTPUT_WRITER_H
#define IOUTPUT_WRITER_H

#include <string>

using namespace std;

class IOutputWriter {
public:
    virtual ~IOutputWriter() = default;

    /**
     * Writes one line to the output.
     */
    virtual void write_line(const string& line) = 0;
};

#endif
