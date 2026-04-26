#ifndef HELP_COMMAND_H
#define HELP_COMMAND_H

#include "../interfaces/ICommand.h"
#include "../interfaces/IOutputWriter.h"

using namespace std;

class HelpCommand : public ICommand {
private:
    IOutputWriter& output_writer;

public:
    // Creates a help command that writes to the given output writer.
    explicit HelpCommand(IOutputWriter& output_writer);

    // Prints the list of supported commands exactly as required.
    void execute() override;
};

#endif