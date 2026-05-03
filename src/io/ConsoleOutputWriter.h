#ifndef CONSOLE_OUTPUT_WRITER_H
#define CONSOLE_OUTPUT_WRITER_H

#include "../interfaces/IOutputWriter.h"
#include <string>

using namespace std;

// Writes output to the console (cout)
class ConsoleOutputWriter : public IOutputWriter {
public:
    /**
     * Writes one line to the console.
     */
    void write_line(const string& line) override;
};

#endif