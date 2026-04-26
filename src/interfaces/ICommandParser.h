#ifndef ICOMMAND_PARSER_H
#define ICOMMAND_PARSER_H

#include <memory>
#include <string>
#include "ICommand.h"

using namespace std;

class ICommandParser {
public:
    virtual ~ICommandParser() = default;

    // Converts an input line into a command object.
    // Returns nullptr if the command is invalid.
    virtual unique_ptr<ICommand> parse(const string& input) = 0;
};

#endif