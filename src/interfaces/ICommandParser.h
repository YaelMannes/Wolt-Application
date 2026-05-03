#ifndef ICOMMAND_PARSER_H
#define ICOMMAND_PARSER_H

#include <memory>
#include <string>
#include "ICommand.h"

using namespace std;

class ICommandParser {
public:
    virtual ~ICommandParser() = default;

    /**
     * Turns the input string into a command.
     * @return a command, or nullptr if the input is not valid
     */
    virtual unique_ptr<ICommand> parse(const string& input) = 0;
};

#endif